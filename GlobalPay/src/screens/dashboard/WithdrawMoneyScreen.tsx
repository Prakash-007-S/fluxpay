import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { theme } from '../../theme';
import { Header, Button, Card } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DashboardStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type WithdrawMoneyScreenNavigationProp = NativeStackNavigationProp<DashboardStackParamList, 'WithdrawMoney'>;

interface Props {
  navigation: WithdrawMoneyScreenNavigationProp;
}

const PRESET_AMOUNTS = ['100', '250', '500', '1000'];

export const WithdrawMoneyScreen: React.FC<Props> = ({ navigation }) => {
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const balance = 4250.00;

  const handleWithdraw = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigation.goBack();
    }, 1500);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Header title="Withdraw Funds" showBack />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <View style={styles.balanceInfo}>
          <Text style={styles.balanceText}>Available: ${balance.toFixed(2)}</Text>
        </View>

        <View style={styles.amountContainer}>
          <Text style={styles.currencySymbol}>$</Text>
          <TextInput
            style={styles.amountInput}
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            placeholder="0.00"
            placeholderTextColor={theme.colors.border}
          />
        </View>

        <View style={styles.presetsContainer}>
          {PRESET_AMOUNTS.map((preset) => (
            <TouchableOpacity 
              key={preset}
              style={[
                styles.presetButton,
                amount === preset && styles.presetButtonActive
              ]}
              onPress={() => setAmount(preset)}
            >
              <Text style={[
                styles.presetText,
                amount === preset && styles.presetTextActive
              ]}>
                ${preset}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>To</Text>
        <Card style={styles.destinationCard}>
          <View style={[styles.destinationIcon, { backgroundColor: '#FF9500' }]}>
            <Ionicons name="business" size={24} color={theme.colors.card} />
          </View>
          <View style={styles.destinationDetails}>
            <Text style={styles.destinationName}>Bank of America</Text>
            <Text style={styles.destinationNumber}>Checking •••• 9921</Text>
          </View>
          <Ionicons name="chevron-down" size={24} color={theme.colors.textLight} />
        </Card>

        <View style={styles.infoBox}>
          <Ionicons name="information-circle-outline" size={20} color={theme.colors.textLight} />
          <Text style={styles.infoText}>Withdrawals usually take 1-3 business days to appear in your bank account.</Text>
        </View>

      </ScrollView>

      <View style={styles.footer}>
        <Button 
          title={`Withdraw $${amount || '0.00'}`}
          onPress={handleWithdraw}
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
  scrollContent: {
    padding: theme.spacing.m,
  },
  balanceInfo: {
    alignItems: 'center',
    marginTop: theme.spacing.l,
  },
  balanceText: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
    backgroundColor: theme.colors.card,
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.round,
    overflow: 'hidden',
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: theme.spacing.xl * 1.5,
  },
  currencySymbol: {
    fontSize: 48,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginRight: theme.spacing.xs,
  },
  amountInput: {
    fontSize: 64,
    fontWeight: 'bold',
    color: theme.colors.text,
    minWidth: 100,
  },
  presetsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xl,
  },
  presetButton: {
    paddingVertical: theme.spacing.s,
    paddingHorizontal: theme.spacing.m,
    borderRadius: theme.borderRadius.round,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  presetButtonActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  presetText: {
    fontSize: theme.typography.sizes.body,
    fontWeight: '600',
    color: theme.colors.text,
  },
  presetTextActive: {
    color: theme.colors.card,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.s,
    fontWeight: '500',
  },
  destinationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.m,
    marginBottom: theme.spacing.m,
  },
  destinationIcon: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.m,
  },
  destinationDetails: {
    flex: 1,
  },
  destinationName: {
    fontSize: theme.typography.sizes.body,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  destinationNumber: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.textLight,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: theme.colors.card,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    alignItems: 'flex-start',
    marginTop: theme.spacing.m,
  },
  infoText: {
    flex: 1,
    fontSize: theme.typography.sizes.small,
    color: theme.colors.textLight,
    marginLeft: theme.spacing.s,
    lineHeight: 20,
  },
  footer: {
    padding: theme.spacing.l,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
});
