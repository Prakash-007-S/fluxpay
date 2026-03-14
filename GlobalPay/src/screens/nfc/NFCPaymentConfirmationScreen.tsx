import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TextInput } from 'react-native';
import { theme } from '../../theme';
import { Header, Button, Card } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { NFCStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';

type NFCPaymentConfirmationScreenNavigationProp = NativeStackNavigationProp<NFCStackParamList, 'PaymentConfirmation'>;
type NFCPaymentConfirmationScreenRouteProp = RouteProp<NFCStackParamList, 'PaymentConfirmation'>;

interface Props {
  navigation: NFCPaymentConfirmationScreenNavigationProp;
  route: NFCPaymentConfirmationScreenRouteProp;
}

export const NFCPaymentConfirmationScreen: React.FC<Props> = ({ navigation, route }) => {
  const { nfcData } = route.params;
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { balance, updateBalance, addTransaction } = useAuth();

  // Simulated exchange rates
  const RATES: Record<string, number> = { 'INR': 83.12, 'AED': 3.67, 'USD': 1.0, 'EUR': 0.92 };
  const SYMBOLS: Record<string, string> = { 'INR': '₹', 'AED': 'د.إ', 'USD': '$', 'EUR': '€' };

  const targetCurrency = nfcData.currency || 'INR';
  const exchangeRate = RATES[targetCurrency] || 1.0;
  const convertedAmount = amount ? (parseFloat(amount) * exchangeRate).toFixed(2) : '0.00';

  const handleConfirm = () => {
    const amountNum = parseFloat(amount);
    if (!amountNum || amountNum > balance) return;

    // Navigate to PIN entry screen for authorization
    navigation.navigate('PinEntry', {
      amount: amount,
      receiverName: nfcData.name,
      currency: 'USD',
      onSuccess: () => {
        setIsLoading(true);
        // Simulate processing after PIN success
        setTimeout(() => {
          const mockTxId = 'FXP' + Math.random().toString(36).substr(2, 9).toUpperCase();
          
          // Update Global State
          updateBalance(-amountNum);
          addTransaction({
            id: mockTxId,
            name: nfcData.name,
            amount: `-₹${(amountNum * 83.12).toFixed(2)}`, // Converting to INR for display if needed
            date: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            icon: 'radio',
            type: 'expense',
            convertedAmount: `${SYMBOLS[targetCurrency]}${convertedAmount}`,
            toCurrency: targetCurrency
          });

          setIsLoading(false);
          
          // Navigate to success
          navigation.getParent()?.navigate('Payments', {
            screen: 'PaymentSuccess',
            params: {
              transactionId: mockTxId,
              amount: amount,
              receiverName: nfcData.name,
              toCurrency: targetCurrency
            }
          });
        }, 1500);
      }
    });
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Header title="Transfer Details" showBack />
      
      <ScrollView contentContainerStyle={styles.content}>
        
        <View style={styles.receiverSection}>
          <View style={styles.avatarLarge}>
            <Text style={styles.avatarText}>{nfcData.name.charAt(0)}</Text>
          </View>
          <Text style={styles.receiverName}>{nfcData.name}</Text>
          <View style={styles.countryBadge}>
            <Text style={styles.countryText}>{nfcData.country} • {nfcData.walletId}</Text>
          </View>
        </View>

        <View style={styles.amountBox}>
          <Text style={styles.label}>Amount to Send (USD)</Text>
          <View style={styles.inputWrapper}>
            <Text style={styles.currencyIcon}>$</Text>
            <TextInput
              style={styles.amountInput}
              value={amount}
              onChangeText={setAmount}
              keyboardType="decimal-pad"
              placeholder="0.00"
              placeholderTextColor={theme.colors.border}
              autoFocus
            />
          </View>
          {balance < (parseFloat(amount) || 0) && (
            <Text style={styles.errorText}>Insufficient balance (Available: ${balance.toFixed(2)})</Text>
          )}
        </View>

        <Card style={styles.conversionCard}>
          <View style={styles.conversionRow}>
            <Text style={styles.conversionLabel}>Exchange Rate</Text>
            <Text style={styles.conversionValue}>1 USD = {exchangeRate} {targetCurrency}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.conversionRow}>
            <Text style={styles.conversionLabel}>Recipient Gets</Text>
            <Text style={styles.recipientGets}>
              {SYMBOLS[targetCurrency]}{convertedAmount} {targetCurrency}
            </Text>
          </View>
        </Card>

        <View style={styles.balanceInfo}>
          <Ionicons name="wallet-outline" size={16} color={theme.colors.textLight} />
          <Text style={styles.balanceText}>Your Balance: ${balance.toFixed(2)}</Text>
        </View>

      </ScrollView>

      <View style={styles.footer}>
        <Button 
          title={isLoading ? "Processing..." : `Send $${parseFloat(amount || '0').toFixed(2)}`}
          onPress={handleConfirm}
          isLoading={isLoading}
          disabled={!amount || parseFloat(amount) <= 0 || parseFloat(amount) > balance}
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
    padding: theme.spacing.m,
  },
  receiverSection: {
    alignItems: 'center',
    marginVertical: 24,
  },
  avatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    ...theme.shadows.medium,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  receiverName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 6,
  },
  countryBadge: {
    backgroundColor: theme.colors.card,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  countryText: {
    fontSize: 12,
    color: theme.colors.textLight,
  },
  amountBox: {
    backgroundColor: theme.colors.card,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
    ...theme.shadows.soft,
  },
  label: {
    fontSize: 14,
    color: theme.colors.textLight,
    marginBottom: 12,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencyIcon: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginRight: 4,
  },
  amountInput: {
    fontSize: 48,
    fontWeight: 'bold',
    color: theme.colors.text,
    minWidth: 120,
    textAlign: 'center',
  },
  errorText: {
    color: theme.colors.error,
    fontSize: 12,
    marginTop: 12,
  },
  conversionCard: {
    padding: 16,
    marginBottom: 20,
  },
  conversionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  conversionLabel: {
    fontSize: 14,
    color: theme.colors.textLight,
  },
  conversionValue: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: 12,
  },
  recipientGets: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.success,
  },
  balanceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  balanceText: {
    fontSize: 13,
    color: theme.colors.textLight,
    marginLeft: 6,
  },
  footer: {
    padding: theme.spacing.l,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
});
