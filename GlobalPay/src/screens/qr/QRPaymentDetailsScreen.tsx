import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TextInput } from 'react-native';
import { theme } from '../../theme';
import { Header, Button, Card } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { QRStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';


type QRPaymentDetailsScreenNavigationProp = NativeStackNavigationProp<QRStackParamList, 'PaymentDetails'>;
type QRPaymentDetailsScreenRouteProp = RouteProp<QRStackParamList, 'PaymentDetails'>;

interface Props {
  navigation: QRPaymentDetailsScreenNavigationProp;
  route: QRPaymentDetailsScreenRouteProp;
}

export const QRPaymentDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { qrData } = route.params;
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  // Mock conversion logic: FluxPay balance is in RUB for this demo
  const fromCurrency = 'RUB';
  const toCurrency = qrData.currency || 'USD';
  const rate = toCurrency === 'RUB' ? 1 : 0.011; // 1 RUB = 0.011 USD approx
  const convertedAmount = amount ? (parseFloat(amount) * rate).toFixed(2) : '0.00';

  const fromSymbol = '₽';
  const toSymbol = toCurrency === 'USD' ? '$' : toCurrency === 'EUR' ? '€' : toCurrency;

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Header title="Scan & Pay" showBack />
      
      <ScrollView contentContainerStyle={styles.content}>
        
        <Card style={styles.merchantCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{qrData.name?.substring(0, 2).toUpperCase()}</Text>
          </View>
          <Text style={styles.merchantName}>{qrData.name}</Text>
          <View style={styles.detailsRow}>
             <Text style={styles.detailText}>{qrData.country}</Text>
             <Text style={styles.detailSeparator}> • </Text>
             <Text style={styles.detailText}>{toCurrency}</Text>
          </View>
          <Text style={styles.walletId}>Wallet: {qrData.walletId}</Text>
        </Card>

        <View style={styles.amountSection}>
          <Text style={styles.amountLabel}>Enter Amount (RUB)</Text>
          <View style={styles.amountContainer}>
            <Text style={styles.currencySymbol}>{fromSymbol}</Text>
            <TextInput
              style={styles.amountInput}
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholder="0.00"
              placeholderTextColor={theme.colors.border}
              autoFocus
            />
          </View>
          {amount ? (
            <View style={styles.previewContainer}>
              <Ionicons name="swap-vertical" size={16} color={theme.colors.primary} />
              <Text style={styles.previewText}>
                Recipient receives: {toSymbol}{convertedAmount} {toCurrency}
              </Text>
            </View>
          ) : null}
        </View>

        <TextInput
          style={styles.noteInput}
          placeholder="Add a payment note (optional)"
          placeholderTextColor={theme.colors.textLight}
          value={note}
          onChangeText={setNote}
        />

      </ScrollView>

      <View style={styles.footer}>
        <Button 
          title={`Review Transfer`}
          onPress={() => {
            navigation.getParent()?.navigate('Payments', {
              screen: 'PaymentConfirmation',
              params: {
                amount: amount || '0',
                convertedAmount,
                fromCurrency,
                toCurrency,
                receiver: {
                  id: qrData.userId,
                  name: qrData.name,
                  walletId: qrData.walletId,
                  currency: toCurrency,
                  country: qrData.country
                }
              }
            });
          }}
          disabled={!amount || parseFloat(amount) <= 0}
        />
      </View>
    </KeyboardAvoidingView>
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
  merchantCard: {
    alignItems: 'center',
    padding: theme.spacing.xl,
    marginTop: theme.spacing.m,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.m,
  },
  avatarText: {
    color: theme.colors.card,
    fontSize: theme.typography.sizes.h3,
    fontWeight: 'bold',
  },
  merchantName: {
    fontSize: theme.typography.sizes.h2,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  walletId: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing.s,
    marginBottom: theme.spacing.m,
  },
  detailText: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  detailSeparator: {
    color: theme.colors.border,
    fontSize: theme.typography.sizes.body,
  },
  amountSection: {
    marginVertical: theme.spacing.xl,
    padding: theme.spacing.l,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.l,
    ...theme.shadows.soft,
    alignItems: 'center',
  },
  amountLabel: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.textLight,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '700',
    marginBottom: theme.spacing.m,
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  currencySymbol: {
    fontSize: 40,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginRight: theme.spacing.xs,
  },
  amountInput: {
    fontSize: 56,
    fontWeight: 'bold',
    color: theme.colors.text,
    minWidth: 100,
    textAlign: 'center',
  },
  previewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.m,
  },
  previewText: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.primary,
    fontWeight: '500',
    marginLeft: theme.spacing.xs,
    textAlign: 'center',
  },
  noteInput: {
    backgroundColor: theme.colors.card,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    fontSize: theme.typography.sizes.body,
    color: theme.colors.text,
    ...theme.shadows.soft,
  },
  footer: {
    padding: theme.spacing.l,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
});
