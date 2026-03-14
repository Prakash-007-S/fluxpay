import React, { useRef } from 'react';
import { View, Text, StyleSheet, Platform, Animated, TouchableOpacity, Dimensions } from 'react-native';
import { createBottomTabNavigator, BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { MainTabParamList } from './types';
import { theme } from '../theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Import Stack Navigators
import { DashboardNavigator } from './DashboardNavigator';
import { PaymentsNavigator } from './PaymentsNavigator';
import { QRNavigator } from './QRNavigator';
import { TransactionsNavigator } from './TransactionsNavigator';
import { SettingsNavigator } from './SettingsNavigator';
import { WalletNavigator } from './WalletNavigator';
import { NFCNavigator } from './NFCNavigator';

const Tab = createBottomTabNavigator<MainTabParamList>();

// Animated Tab Icon with scale animation
const TabIcon = ({ name, color, focused }: { name: string; color: string; focused: boolean }) => {
  const scale = useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    Animated.spring(scale, {
      toValue: focused ? 1.15 : 1,
      useNativeDriver: Platform.OS !== 'web',
      friction: 5,
    }).start();
  }, [focused]);

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Ionicons name={name as any} size={24} color={color} />
    </Animated.View>
  );
};

// Animated QR floating button with press scale
const QRButton = ({ onPress }: { onPress: () => void }) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, { toValue: 0.9, useNativeDriver: Platform.OS !== 'web', friction: 5 }).start();
  };
  const handlePressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: Platform.OS !== 'web', friction: 5 }).start();
  };

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={styles.qrTouchArea}
    >
      <Animated.View style={[styles.qrOuter, { transform: [{ scale }] }]}>
        <View style={styles.qrInner}>
          <Ionicons name="qr-code" size={28} color="#fff" />
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
};

// Custom Tab Bar
const CustomTabBar = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const insets = useSafeAreaInsets();
  const bottomPadding = Platform.OS === 'ios' ? insets.bottom : 12;

  // Only render visible tabs (Dashboard, Transactions, QR, Finance, Settings)
  // Hidden tabs (Payments, NFC) have tabBarButton: null so we filter them
  const visibleRoutes = state.routes.filter((route) => {
    const { options } = descriptors[route.key];
    // If tabBarButton is explicitly set to return null, don't show it
    if (options.tabBarButton && options.tabBarButton({ children: null } as any) === null) {
      return false;
    }
    return true;
  });

  const TAB_ICONS: Record<string, { active: string; inactive: string }> = {
    Dashboard: { active: 'home', inactive: 'home-outline' },
    Transactions: { active: 'swap-horizontal', inactive: 'swap-horizontal-outline' },
    QR: { active: 'qr-code', inactive: 'qr-code-outline' },
    Wallet: { active: 'wallet', inactive: 'wallet-outline' },
    Settings: { active: 'person', inactive: 'person-outline' },
  };

  const TAB_LABELS: Record<string, string> = {
    Dashboard: 'Home',
    Transactions: 'History',
    QR: '',
    Wallet: 'Wallet',
    Settings: 'Profile',
  };

  return (
    <View style={[styles.tabBarWrapper, { paddingBottom: bottomPadding }]}>
      {/* QR floating button — absolutely positioned above the bar */}
      <View pointerEvents="box-none" style={styles.qrFloatingWrapper}>
        <QRButton
          onPress={() => {
            navigation.navigate('QR');
          }}
        />
      </View>

      {/* Tab items row */}
      <View style={styles.tabBarRow}>
        {visibleRoutes.map((route) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === state.routes.indexOf(route);
          const isQR = route.name === 'QR';

          if (isQR) {
            return <View key={route.key} style={styles.tabItem} />;
          }

          const iconSet = TAB_ICONS[route.name];
          const label = TAB_LABELS[route.name] ?? route.name;
          const color = isFocused ? theme.colors.primary : theme.colors.textLight;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity
              key={route.key}
              activeOpacity={0.7}
              onPress={onPress}
              style={styles.tabItem}
            >
              <TabIcon
                name={isFocused ? iconSet.active : iconSet.inactive}
                color={color}
                focused={isFocused}
              />
              <Text style={[styles.tabLabel, { color }]} numberOfLines={1}>
                {label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export const MainNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Dashboard" component={DashboardNavigator} />
      <Tab.Screen name="Transactions" component={TransactionsNavigator} />
      <Tab.Screen
        name="QR"
        component={QRNavigator}
      />
      <Tab.Screen name="Wallet" component={WalletNavigator} />
      <Tab.Screen name="Settings" component={SettingsNavigator} />
      <Tab.Screen
        name="Payments"
        component={PaymentsNavigator}
        options={{
          tabBarButton: () => null,
        }}
      />
      <Tab.Screen
        name="NFC"
        component={NFCNavigator}
        options={{
          tabBarButton: () => null,
        }}
      />
    </Tab.Navigator>
  );
};

const TAB_BAR_HEIGHT = 64;
const QR_SIZE = 60;

const styles = StyleSheet.create({
  // ─── Tab Bar Container ───
  tabBarWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.06,
        shadowRadius: 12,
      },
      android: {
        elevation: 12,
      },
      web: {
        boxShadow: '0px -4px 12px rgba(0,0,0,0.06)'
      }
    }),
  } as any,

  tabBarRow: {
    flexDirection: 'row',
    height: TAB_BAR_HEIGHT,
    alignItems: 'center',
  },

  // ─── Individual Tab ───
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
    paddingBottom: 4,
  },

  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4,
  },

  // ─── QR Floating Button ───
  qrFloatingWrapper: {
    position: 'absolute',
    top: -(QR_SIZE / 2),
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },

  qrTouchArea: {
    width: QR_SIZE + 12,
    height: QR_SIZE + 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  qrOuter: {
    width: QR_SIZE,
    height: QR_SIZE,
    borderRadius: QR_SIZE / 2,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 12,
      },
      android: {
        elevation: 10,
      },
      web: {
        boxShadow: `0px 6px 12px ${theme.colors.primary}40`
      }
    }),
  } as any,

  qrInner: {
    width: QR_SIZE - 6,
    height: QR_SIZE - 6,
    borderRadius: (QR_SIZE - 6) / 2,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
