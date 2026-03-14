import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Animated,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme';
import { Header, Card, Button } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DashboardStackParamList } from '../../navigation/types';

type RechargeScreenNavigationProp = NativeStackNavigationProp<DashboardStackParamList, 'Recharge'>;

interface Props {
  navigation: RechargeScreenNavigationProp;
}

const OPERATORS = [
  { id: 'jio', name: 'Jio', icon: '📱', color: '#0A3CA1' },
  { id: 'airtel', name: 'Airtel', icon: '📡', color: '#E40000' },
  { id: 'vi', name: 'Vi', icon: '📶', color: '#6739B7' },
  { id: 'bsnl', name: 'BSNL', icon: '📞', color: '#1B8F45' },
];

const QUICK_AMOUNTS = [49, 99, 199, 299, 499, 599, 799, 999];

export const RechargeScreen: React.FC<Props> = ({ navigation }) => {
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedOperator, setSelectedOperator] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const successAnim = React.useRef(new Animated.Value(0)).current;

  const handleRecharge = () => {
    if (!phone || !amount || !selectedOperator) {
      Alert.alert('Missing Info', 'Please fill in phone number, operator, and amount.');
      return;
    }

    // Show success animation
    setShowSuccess(true);
    Animated.sequence([
      Animated.timing(successAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.delay(1500),
    ]).start(() => {
      setShowSuccess(false);
      successAnim.setValue(0);
      navigation.goBack();
    });
  };

  if (showSuccess) {
    return (
      <SafeAreaView style={styles.container}>
        <Animated.View style={[styles.successContainer, { opacity: successAnim, transform: [{ scale: successAnim }] }]}>
          <View style={styles.successCircle}>
            <Ionicons name="checkmark" size={48} color="#fff" />
          </View>
          <Text style={styles.successTitle}>Recharge Successful!</Text>
          <Text style={styles.successSubtitle}>₹{amount} recharged to {phone}</Text>
        </Animated.View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header showBack title="Mobile Recharge" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Phone Number Input */}
        <Card style={styles.inputCard}>
          <Text style={styles.label}>Mobile Number</Text>
          <View style={styles.phoneRow}>
            <Text style={styles.countryCode}>+91</Text>
            <TextInput
              style={styles.phoneInput}
              placeholder="Enter mobile number"
              placeholderTextColor={theme.colors.textLight}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
              maxLength={10}
            />
          </View>
        </Card>

        {/* Operator Selection */}
        <Text style={styles.sectionTitle}>Select Operator</Text>
        <View style={styles.operatorGrid}>
          {OPERATORS.map((op) => (
            <TouchableOpacity
              key={op.id}
              style={[
                styles.operatorCard,
                selectedOperator === op.id && { borderColor: op.color, borderWidth: 2 },
              ]}
              onPress={() => setSelectedOperator(op.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.operatorIcon}>{op.icon}</Text>
              <Text style={[styles.operatorName, selectedOperator === op.id && { color: op.color, fontWeight: '700' }]}>
                {op.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Amount Input */}
        <Card style={styles.inputCard}>
          <Text style={styles.label}>Recharge Amount</Text>
          <View style={styles.amountRow}>
            <Text style={styles.currency}>₹</Text>
            <TextInput
              style={styles.amountInput}
              placeholder="0"
              placeholderTextColor={theme.colors.border}
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
            />
          </View>
        </Card>

        {/* Quick Amounts */}
        <Text style={styles.sectionTitle}>Quick Select</Text>
        <View style={styles.quickGrid}>
          {QUICK_AMOUNTS.map((amt) => (
            <TouchableOpacity
              key={amt}
              style={[styles.quickChip, amount === String(amt) && styles.quickChipActive]}
              onPress={() => setAmount(String(amt))}
            >
              <Text style={[styles.quickChipText, amount === String(amt) && styles.quickChipTextActive]}>
                ₹{amt}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={`Recharge ₹${amount || '0'}`}
          onPress={handleRecharge}
          disabled={!phone || !amount || !selectedOperator}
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
    paddingBottom: 100,
  },
  inputCard: {
    padding: theme.spacing.l,
    marginBottom: theme.spacing.m,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.textLight,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: theme.spacing.s,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryCode: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginRight: theme.spacing.s,
    paddingRight: theme.spacing.s,
    borderRightWidth: 1,
    borderRightColor: theme.colors.border,
  },
  phoneInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '500',
    color: theme.colors.text,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: theme.spacing.m,
    marginTop: theme.spacing.s,
  },
  operatorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.m,
  },
  operatorCard: {
    width: '48%',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.m,
    padding: theme.spacing.m,
    alignItems: 'center',
    marginBottom: theme.spacing.s,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.soft,
  },
  operatorIcon: {
    fontSize: 28,
    marginBottom: theme.spacing.xs,
  },
  operatorName: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.text,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currency: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginRight: theme.spacing.xs,
  },
  amountInput: {
    flex: 1,
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  quickChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  quickChipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  quickChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
  },
  quickChipTextActive: {
    color: '#fff',
  },
  footer: {
    padding: theme.spacing.l,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  successCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 16,
    color: theme.colors.textLight,
  },
});
