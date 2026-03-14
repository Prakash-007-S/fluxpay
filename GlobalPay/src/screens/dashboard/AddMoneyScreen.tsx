import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { theme } from '../../theme';
import { Header, Button, Card } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DashboardStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type AddMoneyScreenNavigationProp = NativeStackNavigationProp<DashboardStackParamList, 'AddMoney'>;

interface Props {
  navigation: AddMoneyScreenNavigationProp;
}

const PRESET_AMOUNTS = ['50', '100', '200', '500'];

export const AddMoneyScreen: React.FC<Props> = ({ navigation }) => {
  const [amount, setAmount] = useState('100');
  const [isLoading, setIsLoading] = useState(false);

  const handleAddMoney = () => {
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
      <Header title="Add Money" showBack />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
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

        <Text style={styles.sectionTitle}>From</Text>
        <Card style={styles.sourceCard}>
          <View style={styles.sourceIcon}>
            <Ionicons name="card" size={24} color={theme.colors.card} />
          </View>
          <View style={styles.sourceDetails}>
            <Text style={styles.sourceName}>Chase Sapphire</Text>
            <Text style={styles.sourceNumber}>•••• 4582</Text>
          </View>
          <Ionicons name="chevron-down" size={24} color={theme.colors.textLight} />
        </Card>

        <View style={styles.feeContainer}>
          <Text style={styles.feeText}>Processing Fee</Text>
          <Text style={styles.feeAmount}>$0.00</Text>
        </View>

      </ScrollView>

      <View style={styles.footer}>
        <Button 
          title={`Add $${amount || '0.00'}`}
          onPress={handleAddMoney}
          isLoading={isLoading}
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
  scrollContent: {
    padding: theme.spacing.m,
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: theme.spacing.xl * 2,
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
  sourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.m,
    marginBottom: theme.spacing.xl,
  },
  sourceIcon: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#0A3D91',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.m,
  },
  sourceDetails: {
    flex: 1,
  },
  sourceName: {
    fontSize: theme.typography.sizes.body,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  sourceNumber: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.textLight,
  },
  feeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.m,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  feeText: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
  },
  feeAmount: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.text,
    fontWeight: '500',
  },
  footer: {
    padding: theme.spacing.l,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
});
