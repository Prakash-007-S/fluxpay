import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { theme } from '../../theme';
import { Header, Button, Card } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { PaymentsStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';

type PaymentConfirmationScreenNavigationProp = NativeStackNavigationProp<PaymentsStackParamList, 'PaymentConfirmation'>;
type PaymentConfirmationScreenRouteProp = RouteProp<PaymentsStackParamList, 'PaymentConfirmation'>;

interface Props {
  navigation: PaymentConfirmationScreenNavigationProp;
  route: PaymentConfirmationScreenRouteProp;
}

export const PaymentConfirmationScreen: React.FC<Props> = ({ navigation, route }) => {
  const { amount, receiver, convertedAmount, fromCurrency = 'USD', toCurrency = 'INR' } = route.params;
  const [isLoading, setIsLoading] = useState(false);
  const { updateBalance, addTransaction } = useAuth();

  const handleConfirm = () => {
    navigation.navigate('PinEntry', {
      amount,
      receiverName: receiver.name,
      currency: fromCurrency,
      onSuccess: () => {
        setIsLoading(true);
        // Simulate API delay
        setTimeout(() => {
          setIsLoading(false);
          const amountValue = parseFloat(amount);
          const mockTxId = 'TXN' + Math.random().toString(36).substr(2, 9).toUpperCase();
          
          // Update Global State
          updateBalance(-amountValue);
          addTransaction({
            id: mockTxId,
            name: receiver.name,
            amount: `-₹${amountValue.toFixed(2)}`,
            date: 'Today, ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            icon: 'send',
            type: 'expense',
            toCurrency: toCurrency
          });

          navigation.replace('PaymentSuccess', {
            transactionId: mockTxId,
            amount,
            receiverName: receiver.name,
            toCurrency
          });
        }, 1500);
      }
    });
  };

  const SYMBOLS: Record<string, string> = { 'USD': '$', 'INR': '₹', 'EUR': '€', 'GBP': '£' };

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Review Transfer" showBack />
      
      <ScrollView contentContainerStyle={styles.content}>
        
        <View style={styles.amountHeader}>
          <Text style={styles.amountLabel}>You are sending</Text>
          <Text style={styles.amountValue}>{SYMBOLS[fromCurrency]}{parseFloat(amount).toFixed(2)}</Text>
        </View>

        <Card style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Recipient</Text>
            <Text style={styles.detailValue}>{receiver.name}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Recipient gets</Text>
            <Text style={[styles.detailValue, { color: theme.colors.success, fontWeight: 'bold' }]}>
              {SYMBOLS[toCurrency]}{convertedAmount} {toCurrency}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>From</Text>
            <Text style={styles.detailValue}>FluxPay Balance</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Transfer Fee</Text>
            <Text style={[styles.detailValue, { color: theme.colors.success }]}>Free</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { fontWeight: 'bold' }]}>Estimated Delivery</Text>
            <Text style={[styles.detailValue, { color: theme.colors.primary }]}>Instantly</Text>
          </View>
        </Card>

        <View style={styles.securityNote}>
          <Ionicons name="shield-checkmark" size={16} color={theme.colors.success} />
          <Text style={styles.securityText}>Secured by FluxPay Encryption</Text>
        </View>

      </ScrollView>

      <View style={styles.footer}>
        <Button 
          title="Confirm & Send"
          onPress={handleConfirm}
          isLoading={isLoading}
        />
      </View>
    </SafeAreaView>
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
  amountHeader: {
    alignItems: 'center',
    marginVertical: theme.spacing.xl,
  },
  amountLabel: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.s,
  },
  amountValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  detailsCard: {
    padding: theme.spacing.l,
    marginVertical: theme.spacing.l,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.s,
  },
  detailLabel: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
  },
  detailValue: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.text,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: theme.spacing.s,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.xl,
  },
  securityText: {
    color: theme.colors.success,
    fontSize: theme.typography.sizes.small,
    marginLeft: theme.spacing.xs,
  },
  footer: {
    padding: theme.spacing.l,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
});
