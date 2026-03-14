import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  TextInput, 
  TouchableOpacity,
  SafeAreaView
} from 'react-native';
import { theme } from '../../theme';
import { Header, Button, Card } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { PaymentsStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type EnterAmountScreenNavigationProp = NativeStackNavigationProp<PaymentsStackParamList, 'EnterAmount'>;
type EnterAmountScreenRouteProp = RouteProp<PaymentsStackParamList, 'EnterAmount'>;

interface Props {
  navigation: EnterAmountScreenNavigationProp;
  route: EnterAmountScreenRouteProp;
}

const RATES: Record<string, number> = {
  'RUB': 1.0,
  'INR': 0.91, // Mock: 1 RUB = 0.91 INR
  'USD': 0.011,
  'GBP': 0.0085,
  'EUR': 0.01,
};

const CURRENCY_SYMBOLS: Record<string, string> = {
  'RUB': '₽',
  'INR': '₹',
  'USD': '$',
  'GBP': '£',
  'EUR': '€',
};

export const EnterAmountScreen: React.FC<Props> = ({ navigation, route }) => {
  const { 
    name = 'Recipient', 
    phone, 
    senderCountry = 'Russia', 
    receiverCountry = 'India' 
  } = route.params || {};

  const fromCurrency = senderCountry === 'Russia' ? 'RUB' : 'USD';
  const toCurrency = receiverCountry === 'India' ? 'INR' : 'USD';
  
  const [amount, setAmount] = useState('');
  const [convertedAmount, setConvertedAmount] = useState('0.00');

  useEffect(() => {
    const numericAmount = parseFloat(amount || '0');
    const rate = RATES[toCurrency] / RATES[fromCurrency];
    setConvertedAmount((numericAmount * rate).toFixed(2));
  }, [amount, fromCurrency, toCurrency]);

  const handleNext = () => {
    navigation.navigate('PaymentConfirmation', {
      amount: amount || '0',
      receiver: { name: phone || name, id: 'cross-border' },
      convertedAmount,
      fromCurrency,
      toCurrency
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <Header title="Enter Amount" showBack />
        
        <View style={styles.content}>
          <View style={styles.routeBanner}>
            <Text style={styles.routeText}>{senderCountry}</Text>
            <Ionicons name="arrow-forward" size={14} color={theme.colors.textLight} style={{ marginHorizontal: 8 }} />
            <Text style={styles.routeText}>{receiverCountry}</Text>
          </View>

          <View style={styles.amountBox}>
            <View style={styles.inputContainer}>
              <Text style={styles.symbol}>{CURRENCY_SYMBOLS[fromCurrency]}</Text>
              <TextInput
                style={styles.amountInput}
                value={amount}
                onChangeText={setAmount}
                keyboardType="numeric"
                placeholder="0"
                placeholderTextColor={theme.colors.textLight + '40'}
                autoFocus
              />
              <Text style={styles.currencyCode}>{fromCurrency}</Text>
            </View>

            <View style={styles.conversionLine}>
              <Ionicons name="swap-vertical" size={20} color={theme.colors.primary} />
              <View style={styles.rateHighlight}>
                <Text style={styles.rateText}>1 {fromCurrency} = {(RATES[toCurrency] / RATES[fromCurrency]).toFixed(4)} {toCurrency}</Text>
              </View>
            </View>

            <View style={styles.resultContainer}>
              <Text style={styles.resultLabel}>Recipient gets</Text>
              <View style={styles.resultValueRow}>
                <Text style={styles.resultSymbol}>{CURRENCY_SYMBOLS[toCurrency]}</Text>
                <Text style={styles.resultAmount}>{convertedAmount}</Text>
                <Text style={styles.resultCode}>{toCurrency}</Text>
              </View>
            </View>
          </View>

          <Card style={styles.noteCard}>
            <View style={styles.recipientInfo}>
              <Ionicons name="person-circle-outline" size={24} color={theme.colors.primary} />
              <Text style={styles.recipientText}>Sending to {phone || name}</Text>
            </View>
          </Card>
        </View>

        <View style={styles.footer}>
          <Button 
            title="Review Transfer"
            onPress={handleNext}
            disabled={!amount || parseFloat(amount) <= 0}
          />
        </View>
      </KeyboardAvoidingView>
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
    padding: 20,
  },
  routeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: 'center',
    marginBottom: 32,
  },
  routeText: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.textLight,
    textTransform: 'uppercase',
  },
  amountBox: {
    alignItems: 'center',
    marginBottom: 40,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  symbol: {
    fontSize: 40,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginRight: 8,
  },
  amountInput: {
    fontSize: 56,
    fontWeight: 'bold',
    color: theme.colors.text,
    minWidth: 80,
    textAlign: 'center',
    ...Platform.select({
      web: {
        outlineStyle: 'none',
        borderStyle: 'none',
      }
    } as any),
  },
  currencyCode: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.textLight,
    marginLeft: 12,
    marginTop: 20,
  },
  conversionLine: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  rateHighlight: {
    backgroundColor: theme.colors.primary + '10',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginLeft: 8,
  },
  rateText: {
    fontSize: 12,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  resultContainer: {
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    width: '100%',
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  resultLabel: {
    fontSize: 14,
    color: theme.colors.textLight,
    marginBottom: 8,
    fontWeight: '600',
  },
  resultValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resultSymbol: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.success,
    marginRight: 6,
  },
  resultAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.success,
  },
  resultCode: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.success,
    marginLeft: 8,
    marginTop: 10,
  },
  noteCard: {
    padding: 16,
  },
  recipientInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recipientText: {
    fontSize: 14,
    color: theme.colors.text,
    marginLeft: 12,
    fontWeight: '600',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
});
