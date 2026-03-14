import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image, Share, Platform, Alert } from 'react-native';
import { theme } from '../../theme';
import { Header, Card } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SettingsStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';
import QRCode from 'react-native-qrcode-svg';
import { useAuth } from '../../context/AuthContext';

import * as ImagePicker from 'expo-image-picker';

type ProfileScreenNavigationProp = NativeStackNavigationProp<SettingsStackParamList, 'Profile'>;

interface Props {
  navigation: ProfileScreenNavigationProp;
}

export const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { user, updateBalance, addTransaction, updateProfileImage, logout } = useAuth();
  
  const handleEditPhoto = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions to make this work!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets[0].uri) {
      updateProfileImage(result.assets[0].uri);
    }
  };

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      if (window.confirm('Are you sure you want to log out?')) {
        logout();
      }
      return;
    }

    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Log Out', 
          style: 'destructive',
          onPress: () => logout() 
        },
      ]
    );
  };
  
  // Dynamic QR Payload
  const qrData = JSON.stringify({
    userId: user?.id || 'FXP10293',
    name: user?.name || 'Sanjay G',
    phone: user?.phone || '+919876543210',
    country: 'India',
    currency: 'INR',
    walletId: user?.id ? `wallet_${user.id.split('_')[1] || '839283'}` : 'wallet_839283'
  });

  const handleSimulateReceive = () => {
    const amount = 100;
    updateBalance(amount);
    addTransaction({
      id: 'SIM' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      name: 'Received from Alex',
      amount: `+$${amount.toFixed(2)}`,
      date: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      icon: 'person',
      type: 'income'
    });
    alert('Simulated: Received $100.00');
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `FluxPay: Pay ${user?.name || 'me'} using this QR code. Details: ${qrData}`,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleSave = () => {
    // In a real app, this would use expo-media-library or similar
    // For now, we'll show an alert or handle web download
    if (Platform.OS === 'web') {
      alert('QR Code download initiated in browser');
    } else {
      alert('QR Code saved to gallery');
    }
  };

  const settingsOptions = [
    { icon: 'person-outline', title: 'Personal Information', route: 'Profile' },
    { icon: 'shield-checkmark-outline', title: 'Security', route: 'Security' },
    { icon: 'notifications-outline', title: 'Notifications', route: 'Notifications' },
    { icon: 'card-outline', title: 'Linked Accounts', route: 'LinkedAccounts' },
    { icon: 'help-circle-outline', title: 'Help & Support', route: 'HelpSupport' },
    { icon: 'settings-outline', title: 'App Settings', route: 'AppSettings' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Profile" />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: user?.profileImage || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' }} 
              style={styles.avatar} 
            />
            <TouchableOpacity style={styles.editBadge} onPress={handleEditPhoto}>
              <Ionicons name="camera" size={16} color={theme.colors.card} />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>{user?.name || 'John Doe'}</Text>
          <Text style={styles.userPhone}>{user?.phone || '+1 234 567 890'}</Text>
          <Text style={styles.userCountry}>India</Text>
        </View>

        {/* QR Code Section */}
        <View style={styles.qrSection}>
          <Card style={styles.qrCard}>
            <View style={styles.qrContainer}>
              <QRCode
                value={qrData}
                size={220}
                color={theme.colors.text}
                backgroundColor="transparent"
                logo={require('../../../assets/icon.png')}
                logoSize={50}
                logoBackgroundColor="#fff"
                logoBorderRadius={10}
              />
            </View>
            <Text style={styles.qrHint}>Scan to initiate payment</Text>
          </Card>

          <View style={styles.qrActions}>
            <TouchableOpacity style={styles.qrActionBtn} onPress={handleShare}>
              <Ionicons name="share-outline" size={20} color={theme.colors.primary} />
              <Text style={styles.qrActionText}>Share QR</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.qrActionBtn} onPress={handleSave}>
              <Ionicons name="download-outline" size={20} color={theme.colors.primary} />
              <Text style={styles.qrActionText}>Save QR</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Card style={styles.settingsCard}>
          {settingsOptions.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={[
                styles.optionRow,
                index === settingsOptions.length - 1 && { borderBottomWidth: 0 }
              ]}
              onPress={() => navigation.navigate(item.route as any)}
            >
              <View style={styles.optionLeft}>
                <View style={styles.optionIconContainer}>
                  <Ionicons name={item.icon as any} size={22} color={theme.colors.primary} />
                </View>
                <Text style={styles.optionTitle}>{item.title}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.textLight} />
            </TouchableOpacity>
          ))}
        </Card>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={24} color={theme.colors.error} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>GlobalPay v1.0.0</Text>
        {/* Simulation Section for Testing */}
        <View style={styles.simulationSection}>
          <Text style={styles.simulationTitle}>Developer Simulation</Text>
          <TouchableOpacity style={styles.simulationButton} onPress={handleSimulateReceive}>
            <Ionicons name="cash" size={20} color={theme.colors.success} />
            <Text style={styles.simulationButtonText}>Simulate Receive $100.00</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: theme.spacing.m,
  },
  profileHeader: {
    alignItems: 'center',
    marginVertical: theme.spacing.xl,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: theme.spacing.m,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: theme.colors.primary,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: theme.colors.card,
  },
  userName: {
    fontSize: theme.typography.sizes.h2,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  userPhone: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
    marginTop: 4,
  },
  userCountry: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.textLight,
    marginTop: 2,
  },
  qrSection: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  qrCard: {
    width: 300,
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    ...theme.shadows.medium,
  },
  qrContainer: {
    padding: theme.spacing.s,
    backgroundColor: '#fff',
  },
  qrHint: {
    marginTop: 12,
    fontSize: 12,
    color: theme.colors.textLight,
    fontWeight: '500',
  },
  qrActions: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 16,
  },
  qrActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    ...theme.shadows.soft,
  },
  qrActionText: {
    marginLeft: 8,
    color: theme.colors.primary,
    fontWeight: '600',
    fontSize: 14,
  },
  saveButtonText: {
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  simulationSection: {
    paddingHorizontal: theme.spacing.xl,
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
  },
  simulationTitle: {
    fontSize: 14,
    color: theme.colors.textLight,
    marginBottom: 12,
    fontWeight: '600',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  simulationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.success + '10',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.success + '30',
    borderStyle: 'dashed',
  },
  simulationButtonText: {
    color: theme.colors.success,
    fontWeight: '700',
    marginLeft: 10,
  },
  settingsCard: {
    padding: theme.spacing.s,
    marginTop: theme.spacing.l,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.m,
    paddingHorizontal: theme.spacing.s,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border + '50',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: theme.colors.primary + '10',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.m,
  },
  optionTitle: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.text,
    fontWeight: '500',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.xl,
    padding: theme.spacing.m,
  },
  logoutText: {
    color: theme.colors.error,
    fontSize: theme.typography.sizes.body,
    fontWeight: 'bold',
    marginLeft: theme.spacing.s,
  },
  versionText: {
    textAlign: 'center',
    color: theme.colors.textLight,
    fontSize: theme.typography.sizes.small,
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
  },
});
