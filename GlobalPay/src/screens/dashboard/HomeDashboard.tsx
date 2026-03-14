import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  TextInput,
  Animated,
  Platform,
  Image,
  FlatList
} from 'react-native';
import { theme } from '../../theme';
import { Card } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DashboardStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';

type HomeScreenNavigationProp = NativeStackNavigationProp<DashboardStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

const { width } = Dimensions.get('window');

const BANNERS = [
  { id: '1', image: require('../../../assets/banner1.png'), title: 'Global Transfer', subtitle: 'Send money with 0% fee this week' },
  { id: '2', image: require('../../../assets/banner2.png'), title: 'Cashback Rewards', subtitle: 'Get 5% back on every transaction' },
  { id: '3', image: require('../../../assets/banner3.png'), title: 'Refer & Earn', subtitle: 'Invite friends and win $50 each' },
];

// TRANSACTIONS moved to AuthContext

// Animated Button Component
const ScaleButton = ({ children, onPress, style }: any) => {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.95,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  };

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={style}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        {children}
      </Animated.View>
    </TouchableOpacity>
  );
};

export const HomeDashboard: React.FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { user, balance, transactions } = useAuth();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scrollX = useRef(new Animated.Value(0)).current;
  const [displayBalance, setDisplayBalance] = useState(0);
  const [isBalanceVisible, setIsBalanceVisible] = useState(false);
  const [containerWidth, setContainerWidth] = useState(width);
  const targetBalance = balance;

  useEffect(() => {
    // Page Fade In
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: Platform.OS !== 'web',
    }).start();

    // Balance Number Animation using requestAnimationFrame for smoothness
    let startTime = Date.now();
    const duration = 1000;

    const animateBalance = () => {
      const now = Date.now();
      const progress = Math.min((now - startTime) / duration, 1);
      setDisplayBalance(targetBalance * progress);

      if (progress < 1) {
        requestAnimationFrame(animateBalance);
      }
    };

    requestAnimationFrame(animateBalance);
  }, []);

  const renderBanner = ({ item }: { item: typeof BANNERS[0] }) => (
    <View style={[styles.bannerItem, { width: containerWidth }]}>
      <Card style={styles.bannerCard}>
        <Image source={item.image} style={styles.bannerImage} resizeMode="cover" />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.bannerGradient}
        >
          <Text style={styles.bannerTitle}>{item.title}</Text>
          <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
        </LinearGradient>
      </Card>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color={theme.colors.textLight} style={styles.searchIcon} />
            <TextInput
              placeholder="Search your balance, activity..."
              style={styles.searchInput}
              placeholderTextColor={theme.colors.textLight}
            />
          </View>
          <TouchableOpacity
            style={styles.profileButton}
            onPress={() => navigation.navigate('ProfileQR')}
          >
            <View style={styles.profileInner}>
              <Ionicons name="person" size={20} color={theme.colors.primary} />
            </View>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[styles.scrollInner, { paddingBottom: insets.bottom + 100 }]}
        >

          {/* Banner Carousel */}
          <View
            style={styles.carouselContainer}
            onLayout={(e) => setContainerWidth(e.nativeEvent.layout.width)}
          >
            <FlatList
              data={BANNERS}
              renderItem={renderBanner}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              snapToInterval={containerWidth}
              decelerationRate="fast"
              onScroll={Animated.event(
                [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                { useNativeDriver: false }
              )}
              keyExtractor={(item) => item.id}
            />
            <View style={styles.pagination}>
              {BANNERS.map((_, i) => {
                const opacity = scrollX.interpolate({
                  inputRange: [(i - 1) * containerWidth, i * containerWidth, (i + 1) * containerWidth],
                  outputRange: [0.3, 1, 0.3],
                  extrapolate: 'clamp',
                });
                return <Animated.View key={i} style={[styles.dot, { opacity }]} />;
              })}
            </View>
          </View>

          {/* Premium Balance Card */}
          <View style={styles.section}>
            <LinearGradient
              colors={[theme.colors.primary, '#6366F1']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.balanceCard}
            >
              <View style={styles.balanceHeader}>
                <Text style={styles.balanceLabel}>Available Balance</Text>
                <TouchableOpacity onPress={() => setIsBalanceVisible(!isBalanceVisible)}>
                  <Ionicons name={isBalanceVisible ? "eye-outline" : "eye-off-outline"} size={20} color="rgba(255,255,255,0.7)" />
                </TouchableOpacity>
              </View>
              <View style={styles.balanceMain}>
                <Text style={styles.currencySymbol}>₹</Text>
                <Text style={styles.balanceText}>
                  {isBalanceVisible ? displayBalance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '••••••'}
                </Text>
              </View>
              <View style={styles.balanceFooter}>
                <View style={styles.balanceStatus}>
                  <View style={styles.statusDot} />
                  <Text style={styles.statusText}>Active Account</Text>
                </View>
                <View style={styles.walletBadge}>
                  <Ionicons name="wallet-outline" size={12} color="#fff" style={{ marginRight: 4 }} />
                  <Text style={styles.walletBadgeText}>Primary</Text>
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Main Actions - 3 Column Grid */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Main Actions</Text>
            <View style={styles.grid}>
              {[
                { id: 'qr', title: 'Scanner', icon: 'qr-code', color: '#6366F1' },
                { id: 'pay', title: 'Send', icon: 'send', color: '#10B981' },
                { id: 'bank', title: 'Bank', icon: 'business', color: '#3B82F6' },
                { id: 'mobile', title: 'Mobile', icon: 'phone-portrait', color: '#F59E0B' },
                { id: 'nfc', title: 'NFC Pay', icon: 'radio', color: '#EC4899' },
                { id: 'recharge', title: 'Recharge', icon: 'flash', color: '#F97316' },
                { id: 'more', title: 'More', icon: 'grid', color: '#6B7280' },
              ].map((item) => (
                <View key={item.id} style={styles.gridItem}>
                  <ScaleButton
                    style={styles.actionButton}
                    onPress={() => {
                      const nav = navigation.getParent();
                      switch (item.id) {
                        case 'qr': nav?.navigate('QR'); break;
                        case 'pay': nav?.navigate('Payments', { screen: 'SendMoney' }); break;
                        case 'bank': navigation.navigate('BankTransfer'); break;
                        case 'mobile': navigation.navigate('MobileTransfer'); break;
                        case 'nfc': nav?.navigate('NFC'); break;
                        case 'recharge': navigation.navigate('Recharge'); break;
                        case 'more': navigation.navigate('RechargeServices'); break;
                      }
                    }}
                  >
                    <View style={[styles.actionIcon, { backgroundColor: `${item.color}15` }]}>
                      <Ionicons name={item.icon as any} size={26} color={item.color} />
                    </View>
                    <Text style={styles.actionLabel} numberOfLines={1}>{item.title}</Text>
                  </ScaleButton>
                </View>
              ))}
            </View>
          </View>

          {/* Recent Activity */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Activity</Text>
              <TouchableOpacity onPress={() => navigation.getParent()?.navigate('Transactions')}>
                <Text style={styles.seeAll}>See All</Text>
              </TouchableOpacity>
            </View>

            {transactions.slice(0, 4).map((tx: any, index: number) => (
              <View key={tx.id}>
                <TouchableOpacity style={styles.txRow} activeOpacity={0.7} onPress={() => navigation.getParent()?.navigate('Transactions')}>
                  <View style={styles.txIconContainer}>
                    <Ionicons name={(tx.icon as any) || (tx.type === 'income' ? 'arrow-down' : 'arrow-up')} size={20} color={theme.colors.primary} />
                  </View>
                  <View style={styles.txInfo}>
                    <Text style={styles.txName}>{tx.name}</Text>
                    <Text style={styles.txDate}>{tx.date}</Text>
                  </View>
                  <Text style={[styles.txAmount, { color: tx.type === 'income' ? '#10B981' : '#1F2937' }]}>
                    {tx.amount}
                  </Text>
                </TouchableOpacity>
                {index < 3 && index < transactions.length - 1 && <View style={styles.divider} />}
              </View>
            ))}
            {transactions.length === 0 && (
              <Text style={{ textAlign: 'center', color: theme.colors.textLight, marginTop: 20 }}>No recent activity</Text>
            )}
          </View>
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    height: 44,
    paddingHorizontal: 12,
    marginRight: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
      web: {
        boxShadow: '0px 2px 4px rgba(0,0,0,0.05)'
      }
    } as any)
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1F2937',
  },
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInner: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.soft,
  },
  scrollInner: {
    paddingBottom: 100,
  },
  balanceCard: {
    borderRadius: 24,
    padding: 24,
    ...theme.shadows.medium,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  balanceMain: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 20,
  },
  currencySymbol: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginRight: 6,
  },
  balanceText: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
  },
  balanceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 16,
  },
  balanceStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#10B981',
    marginRight: 8,
  },
  statusText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    fontWeight: '600',
  },
  walletBadge: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  walletBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  carouselContainer: {
    marginBottom: 20,
  },
  bannerItem: {
    paddingHorizontal: 16,
  },
  bannerCard: {
    height: 150,
    borderRadius: 20,
    padding: 0,
    overflow: 'hidden',
    ...theme.shadows.medium,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  bannerGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '65%',
    paddingHorizontal: 20,
    paddingBottom: 16,
    justifyContent: 'flex-end',
  },
  bannerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
    ...Platform.select({
      ios: {
        textShadowColor: 'rgba(0,0,0,0.4)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
      },
      android: {
        textShadowColor: 'rgba(0,0,0,0.4)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
      },
      web: { textShadow: '0px 1px 3px rgba(0,0,0,0.4)' }
    } as any)
  },
  bannerSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    lineHeight: 16,
    ...Platform.select({
      ios: {
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
      },
      android: {
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
      },
      web: { textShadow: '0px 1px 2px rgba(0,0,0,0.3)' }
    } as any)
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 4,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: theme.colors.primary,
    marginHorizontal: 4,
  },
  quickActionsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  quickActionBtn: {
    flex: 1,
  },
  quickActionInner: {
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.soft,
  },
  quickActionText: {
    color: '#fff',
    fontWeight: '700',
    marginLeft: 8,
    fontSize: 15,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  seeAll: {
    color: theme.colors.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  gridItem: {
    width: '33.33%',
    padding: 8,
  },
  actionButton: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.soft,
  },
  actionIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4B5563',
  },
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  txIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  txInfo: {
    flex: 1,
  },
  txName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  txDate: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  txAmount: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginLeft: 60,
  },
});
