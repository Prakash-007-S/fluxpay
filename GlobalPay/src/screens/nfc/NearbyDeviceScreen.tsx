import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ActivityIndicator, TouchableOpacity, FlatList, Animated } from 'react-native';
import { theme } from '../../theme';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { NFCStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';
import { Header } from '../../components';

type NearbyDeviceScreenNavigationProp = NativeStackNavigationProp<NFCStackParamList, 'NearbyDevice'>;

interface Props {
  navigation: NearbyDeviceScreenNavigationProp;
}

const SIMULATED_USERS = [
  { id: '1', name: 'Sanjay G', country: 'India', currency: 'INR', walletId: 'wallet_39283' },
];

export const NearbyDeviceScreen: React.FC<Props> = ({ navigation }) => {
  const [isSearching, setIsSearching] = useState(true);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const searchPulse = useState(new Animated.Value(1))[0];

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(searchPulse, {
          toValue: 1.2,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(searchPulse, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        })
      ])
    ).start();

    const timer = setTimeout(() => {
      setIsSearching(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleUserSelect = (user: any) => {
    setSelectedUser(user);
    setTimeout(() => {
      navigation.navigate('PaymentConfirmation', { nfcData: user });
    }, 800);
  };

  const renderUser = ({ item }: { item: typeof SIMULATED_USERS[0] }) => (
    <TouchableOpacity 
      style={[styles.userCard, selectedUser?.id === item.id && styles.selectedCard]}
      onPress={() => handleUserSelect(item)}
      activeOpacity={0.7}
    >
      <View style={styles.userIcon}>
        <Ionicons name="person" size={24} color={theme.colors.primary} />
      </View>
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.userCountry}>{item.country} • {item.currency}</Text>
      </View>
      <Ionicons 
        name={selectedUser?.id === item.id ? "checkmark-circle" : "chevron-forward"} 
        size={24} 
        color={selectedUser?.id === item.id ? theme.colors.success : theme.colors.textLight} 
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Nearby Devices" showBack />
      
      <View style={styles.content}>
        {isSearching ? (
          <View style={styles.searchingBox}>
            <Animated.View style={[styles.pulseCircle, { transform: [{ scale: searchPulse }] }]} />
            <Ionicons name="bluetooth" size={64} color={theme.colors.primary} />
            <Text style={styles.title}>Searching...</Text>
            <Text style={styles.subtitle}>Looking for active FluxPay devices</Text>
            <ActivityIndicator color={theme.colors.primary} style={{ marginTop: 24 }} />
          </View>
        ) : (
          <View style={styles.resultsBox}>
            <Text style={styles.sectionTitle}>Devices Found Near You</Text>
            <FlatList
              data={SIMULATED_USERS}
              renderItem={renderUser}
              keyExtractor={item => item.id}
              contentContainerStyle={styles.listContainer}
              showsVerticalScrollIndicator={false}
            />
          </View>
        )}
      </View>

      {selectedUser && (
        <View style={styles.connectingOverlay}>
          <ActivityIndicator color={theme.colors.card} />
          <Text style={styles.connectingText}>Connecting to {selectedUser.name}...</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    padding: theme.spacing.m,
  },
  searchingBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseCircle: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: theme.colors.primary + '15',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginTop: 24,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: theme.colors.textLight,
  },
  resultsBox: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.textLight,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 16,
    marginTop: 8,
  },
  listContainer: {
    paddingBottom: 20,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    ...theme.shadows.soft,
  },
  selectedCard: {
    borderColor: theme.colors.success,
    borderWidth: 1,
  },
  userIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primary + '10',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 2,
  },
  userCountry: {
    fontSize: 13,
    color: theme.colors.textLight,
  },
  connectingOverlay: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    backgroundColor: theme.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 20,
    ...theme.shadows.medium,
  },
  connectingText: {
    color: theme.colors.card,
    fontWeight: '700',
    marginLeft: 12,
  }
});
