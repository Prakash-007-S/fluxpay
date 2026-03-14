import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Share, Dimensions, Platform, ScrollView, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme';
import { useAuth } from '../../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { Card } from '../../components';
import QRCode from 'react-native-qrcode-svg';

const { width } = Dimensions.get('window');

export const ProfileQRCodeScreen: React.FC = () => {
  const { user } = useAuth();
  const navigation = useNavigation();

  // Build the QR payload that matches the scanner's expected format
  const qrPayload = JSON.stringify({
    user_id: user?.id || 'unknown',
    name: user?.name || 'FluxPay User',
    wallet_id: `WLT_${user?.id || '000'}`,
    currency: 'INR',
    upi_id: user?.upiId || '',
    email: user?.email || '',
  });

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Pay ${user?.name} on FluxPay using UPI ID: ${user?.upiId}`,
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header (Top navigation bar) */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={28} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My QR Code</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerBtn}>
            <Ionicons name="download-outline" size={24} color="#1F2937" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* User profile card (avatar + name) */}
        <View style={styles.userProfileCard}>
          <View style={styles.avatarContainer}>
            <Ionicons name="person" size={24} color={theme.colors.primary} />
          </View>
          <View>
            <Text style={styles.name}>{user?.name || 'FluxPay User'}</Text>
            <Text style={styles.upiId}>{user?.upiId || 'payment.fluxpay@bank'}</Text>
          </View>
        </View>

        {/* QR code card (centered, white background, properly sized) */}
        <View style={styles.qrCardContainer}>
          <View style={styles.qrCard}>
            <View style={styles.qrWrapper}>
              {Platform.OS === 'web' ? (
                <View style={styles.qrOutline}>
                  <Ionicons name="qr-code" size={180} color="#1F2937" />
                </View>
              ) : (
                <QRCode
                  value={qrPayload}
                  size={200}
                  backgroundColor="#fff"
                  color="#1F2937"
                  logo={require('../../../assets/icon.png')}
                  logoSize={40}
                  logoBackgroundColor="#fff"
                  logoBorderRadius={20}
                />
              )}
            </View>
          </View>
        </View>

        {/* Optional instructions text */}
        <Text style={styles.scanHint}>
          Scan this code with any UPI app to pay {user?.name} directly via FluxPay
        </Text>

        {/* Footer Actions */}
        <View style={styles.footerActions}>
          <TouchableOpacity 
            style={styles.actionBtnSecondary} 
            onPress={() => navigation.navigate('QR' as any)}
          >
            <Ionicons name="scan-outline" size={20} color="#1F2937" style={{ marginRight: 8 }} />
            <Text style={styles.actionBtnTextSecondary}>Open scanner</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtnPrimary} onPress={handleShare}>
            <Ionicons name="share-social-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.actionBtnTextPrimary}>Share QR code</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.poweredBy}>
          <Text style={styles.poweredText}>POWERED BY</Text>
          <Text style={styles.upiBrandText}>UPI</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC', // Light gray background to make white cards pop
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    flex: 1,
    textAlign: 'center',
    marginRight: 48, // Balances the back button
  },
  headerActions: {
    position: 'absolute',
    right: 20,
    flexDirection: 'row',
  },
  headerBtn: {
    marginLeft: 20,
  },
  backBtn: {
    zIndex: 10,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 10,
    alignItems: 'center',
  },
  userProfileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    marginBottom: 20,
    ...Platform.select({
      ios: theme.shadows.soft,
      android: theme.shadows.soft,
      web: { boxShadow: '0px 2px 8px rgba(0,0,0,0.05)' }
    }),
  },
  avatarContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  upiId: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  qrCardContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginVertical: 10,
  },
  qrCard: {
    width: Math.min(width * 0.8, 300),
    aspectRatio: 1,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: theme.shadows.medium,
      android: theme.shadows.medium,
      web: { boxShadow: '0px 8px 16px rgba(79, 70, 229, 0.15)' }
    } as any),
  },
  qrWrapper: {
    padding: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  qrOutline: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanHint: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 24,
    marginBottom: 40,
    paddingHorizontal: 30,
    lineHeight: 20,
  },
  footerActions: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  actionBtnSecondary: {
    flex: 1,
    flexDirection: 'row',
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    backgroundColor: '#fff',
  },
  actionBtnPrimary: {
    flex: 1,
    flexDirection: 'row',
    height: 52,
    borderRadius: 26,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
    ...Platform.select({
      ios: theme.shadows.soft,
      android: theme.shadows.soft,
      web: { boxShadow: '0px 2px 8px rgba(0,0,0,0.05)' }
    }),
  },
  actionBtnTextSecondary: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1F2937',
  },
  actionBtnTextPrimary: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  poweredBy: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  poweredText: {
    fontSize: 10,
    color: '#94A3B8',
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  upiBrandText: {
    fontSize: 20,
    fontWeight: '900',
    color: '#475569',
    marginTop: 4,
    letterSpacing: 2,
  },
});
