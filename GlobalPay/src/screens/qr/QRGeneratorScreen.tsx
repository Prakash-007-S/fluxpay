import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Share } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { theme } from '../../theme';
import { Header, Card } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { QRStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type QRGeneratorScreenNavigationProp = NativeStackNavigationProp<QRStackParamList, 'Generator'>;

interface Props {
  navigation: QRGeneratorScreenNavigationProp;
}

export const QRGeneratorScreen: React.FC<Props> = ({ navigation }) => {
  // Mock User Data for their own QR Code
  const qrDataObj = {
    user_id: "98765",
    name: "John Doe",
    wallet_id: "WLT-JD-001",
    currency: "USD"
  };

  const qrString = JSON.stringify(qrDataObj);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Pay me on GlobalPay using my Wallet ID: ${qrDataObj.wallet_id}`,
      });
    } catch (error) {
      console.log('Error sharing', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="My QR Code" showBack />
      
      <View style={styles.content}>
        
        <Card style={styles.qrCard}>
          <View style={styles.userInfo}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>JD</Text>
            </View>
            <View>
              <Text style={styles.userName}>{qrDataObj.name}</Text>
              <Text style={styles.walletId}>{qrDataObj.wallet_id}</Text>
            </View>
          </View>
          
          <View style={styles.qrContainer}>
            <QRCode
              value={qrString}
              size={220}
              color={theme.colors.text}
              backgroundColor={theme.colors.card}
              logo={require('../../../assets/icon.png')} // requires an icon.png in assets or remove logo
              logoSize={40}
              logoBackgroundColor={theme.colors.card}
              logoBorderRadius={10}
            />
          </View>
          
          <Text style={styles.instruction}>
            Scan this code to pay {qrDataObj.name} directly via GlobalPay
          </Text>
        </Card>

        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
            <View style={styles.actionIconContainer}>
              <Ionicons name="share-outline" size={24} color={theme.colors.primary} />
            </View>
            <Text style={styles.actionText}>Share Code</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionIconContainer}>
              <Ionicons name="download-outline" size={24} color={theme.colors.primary} />
            </View>
            <Text style={styles.actionText}>Save Image</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.primary, // Using a colored background for the generator page
  },
  content: {
    flex: 1,
    padding: theme.spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrCard: {
    width: '100%',
    padding: theme.spacing.xl,
    alignItems: 'center',
    borderRadius: theme.borderRadius.xl,
    ...theme.shadows.medium,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: theme.spacing.xl,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.m,
  },
  avatarText: {
    color: theme.colors.card,
    fontSize: theme.typography.sizes.body,
    fontWeight: 'bold',
  },
  userName: {
    fontSize: theme.typography.sizes.h3,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  walletId: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.textLight,
  },
  qrContainer: {
    padding: theme.spacing.m,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.m,
    ...theme.shadows.soft,
    marginBottom: theme.spacing.xl,
  },
  instruction: {
    textAlign: 'center',
    color: theme.colors.textLight,
    fontSize: theme.typography.sizes.small,
    lineHeight: 20,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: theme.spacing.xl * 2,
    gap: theme.spacing.xl,
  },
  actionButton: {
    alignItems: 'center',
  },
  actionIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.s,
    ...theme.shadows.soft,
  },
  actionText: {
    color: theme.colors.card,
    fontWeight: '600',
    fontSize: theme.typography.sizes.body,
  },
});
