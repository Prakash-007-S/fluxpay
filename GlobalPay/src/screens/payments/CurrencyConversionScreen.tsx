import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { theme } from '../../theme';
import { Header, Button, Card } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { PaymentsStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type CurrencyConversionScreenNavigationProp = NativeStackNavigationProp<PaymentsStackParamList, 'CurrencyConversion'>;
type CurrencyConversionScreenRouteProp = RouteProp<PaymentsStackParamList, 'CurrencyConversion'>;

interface Props {
  navigation: CurrencyConversionScreenNavigationProp;
  route: CurrencyConversionScreenRouteProp;
}

// Mock rates
const RATES: Record<string, number> = {
  'USD': 1.0,
  'EUR': 0.92,
  'GBP': 0.79,
  'INR': 82.5,
  'JPY': 150.2,
};

export const CurrencyConversionScreen: React.FC<Props> = ({ navigation, route }) => {
  const { amount, fromCurrency, toCurrency: initialToCurrency } = route.params;
  const [toCurrency, setToCurrency] = useState(initialToCurrency || 'EUR');

  const numericAmount = parseFloat(amount || '0');
  const rate = RATES[toCurrency] / RATES[fromCurrency];
  const convertedAmount = (numericAmount * rate).toFixed(2);

  const availableCurrencies = Object.keys(RATES).filter(c => c !== fromCurrency);

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Currency Conversion" showBack />
      
      <View style={styles.content}>
        <Card style={styles.conversionCard}>
          <View style={styles.currencyRow}>
            <View>
              <Text style={styles.label}>You Send</Text>
              <Text style={styles.mainAmount}>{numericAmount.toFixed(2)}</Text>
            </View>
            <View style={styles.currencyBadge}>
              <Text style={styles.currencyText}>{fromCurrency}</Text>
            </View>
          </View>

          <View style={styles.dividerContainer}>
            <View style={styles.divider} />
            <View style={styles.rateIcon}>
              <Ionicons name="swap-vertical" size={20} color={theme.colors.card} />
            </View>
            <View style={styles.divider} />
          </View>

          <View style={styles.currencyRow}>
            <View>
              <Text style={styles.label}>Recipient Gets</Text>
              <Text style={styles.convertedAmount}>{convertedAmount}</Text>
            </View>
            <View style={[styles.currencyBadge, { backgroundColor: theme.colors.secondary + '20' }]}>
              <Text style={[styles.currencyText, { color: theme.colors.primary }]}>{toCurrency}</Text>
            </View>
          </View>
        </Card>

        <Text style={styles.rateText}>
          1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}
        </Text>
        <Text style={styles.feeText}>No conversion fees applied</Text>

        <Text style={styles.sectionTitle}>Select Destination Currency</Text>
        <View style={styles.currencyGrid}>
          {availableCurrencies.map(currency => (
            <TouchableOpacity 
              key={currency}
              style={[
                styles.currencyOption,
                toCurrency === currency && styles.currencyOptionActive
              ]}
              onPress={() => setToCurrency(currency)}
            >
              <Text style={[
                styles.currencyOptionText,
                toCurrency === currency && styles.currencyOptionTextActive
              ]}>{currency}</Text>
            </TouchableOpacity>
          ))}
        </View>

      </View>

      <View style={styles.footer}>
        <Button 
          title="Apply Conversion"
          onPress={() => {
            // Usually this would pass back the decided amount or update global state
            // For now just navigate back
            navigation.goBack();
          }}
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
    flex: 1,
    padding: theme.spacing.m,
  },
  conversionCard: {
    padding: theme.spacing.xl,
    marginTop: theme.spacing.m,
  },
  currencyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
    marginBottom: 4,
  },
  mainAmount: {
    fontSize: theme.typography.sizes.h2,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  convertedAmount: {
    fontSize: theme.typography.sizes.h2,
    fontWeight: 'bold',
    color: theme.colors.success,
  },
  currencyBadge: {
    backgroundColor: theme.colors.background,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.m,
    borderRadius: theme.borderRadius.round,
  },
  currencyText: {
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: theme.spacing.l,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.border,
  },
  rateIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: theme.spacing.m,
  },
  rateText: {
    textAlign: 'center',
    marginTop: theme.spacing.l,
    fontSize: theme.typography.sizes.body,
    fontWeight: '600',
    color: theme.colors.text,
  },
  feeText: {
    textAlign: 'center',
    marginTop: theme.spacing.xs,
    fontSize: theme.typography.sizes.small,
    color: theme.colors.success,
  },
  sectionTitle: {
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.m,
    fontSize: theme.typography.sizes.h3,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  currencyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.m,
  },
  currencyOption: {
    width: '30%',
    padding: theme.spacing.m,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.m,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  currencyOptionActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  currencyOptionText: {
    fontWeight: '600',
    color: theme.colors.text,
  },
  currencyOptionTextActive: {
    color: theme.colors.card,
  },
  footer: {
    padding: theme.spacing.l,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
});
