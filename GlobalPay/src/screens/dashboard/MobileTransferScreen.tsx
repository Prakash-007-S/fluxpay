import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme';
import { Header, Card, Button } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DashboardStackParamList } from '../../navigation/types';

type MobileTransferScreenNavigationProp = NativeStackNavigationProp<DashboardStackParamList, 'MobileTransfer'>;

interface Props {
  navigation: MobileTransferScreenNavigationProp;
}

// Simulated FluxPay user database
const MOCK_USERS: Record<string, { name: string; avatar: string; country: string; currency: string }> = {
  '+14155550101': { name: 'Emma Watson', avatar: 'E', country: 'United States', currency: 'USD' },
  '+447911123456': { name: 'James Bond', avatar: 'J', country: 'United Kingdom', currency: 'GBP' },
  '+919876543210': { name: 'Aarav Sharma', avatar: 'A', country: 'India', currency: 'INR' },
  '+971501234567': { name: 'Fatima Al-Hassan', avatar: 'F', country: 'UAE', currency: 'AED' },
  '+79161234567': { name: 'Dmitry Ivanov', avatar: 'D', country: 'Russia', currency: 'RUB' },
};

const EXCHANGE_RATES: Record<string, number> = {
  USD: 1,
  INR: 83.12,
  GBP: 0.79,
  AED: 3.67,
  RUB: 91.25,
};

type Step = 'phone' | 'profile' | 'amount' | 'confirm';

export const MobileTransferScreen: React.FC<Props> = ({ navigation }) => {
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState<Step>('phone');
  const [isSearching, setIsSearching] = useState(false);
  const [foundUser, setFoundUser] = useState<typeof MOCK_USERS[string] | null>(null);
  const [amount, setAmount] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const successAnim = useRef(new Animated.Value(0)).current;
  const checkAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const senderCurrency = 'USD';
  const receiverRate = foundUser ? (EXCHANGE_RATES[foundUser.currency] || 1) : 1;
  const convertedAmount = amount ? (parseFloat(amount) * receiverRate).toFixed(2) : '0.00';

  const handleLookup = () => {
    setIsSearching(true);
    // Simulate network lookup
    setTimeout(() => {
      const user = MOCK_USERS[phone];
      setIsSearching(false);
      if (user) {
        setFoundUser(user);
        setStep('profile');
        Animated.spring(slideAnim, { toValue: 1, useNativeDriver: true, friction: 6 }).start();
      } else {
        // Show a "not found" state — still let user see something
        setFoundUser(null);
        setStep('profile');
      }
    }, 1200);
  };

  const handleConfirmTransfer = () => {
    setShowSuccess(true);
    Animated.sequence([
      Animated.timing(successAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.spring(checkAnim, { toValue: 1, useNativeDriver: true, friction: 4 }),
      Animated.delay(2000),
    ]).start(() => {
      setShowSuccess(false);
      successAnim.setValue(0);
      checkAnim.setValue(0);
      navigation.goBack();
    });
  };

  if (showSuccess) {
    return (
      <SafeAreaView style={styles.container}>
        <Animated.View style={[styles.successContainer, { opacity: successAnim }]}>
          <Animated.View style={[styles.successCircle, { transform: [{ scale: checkAnim }] }]}>
            <Ionicons name="checkmark" size={48} color="#fff" />
          </Animated.View>
          <Text style={styles.successTitle}>Payment Sent!</Text>
          <Text style={styles.successSubtitle}>
            ${amount} sent to {foundUser?.name}
          </Text>
          {senderCurrency !== foundUser?.currency && (
            <Text style={styles.successDetail}>
              They'll receive {foundUser?.currency} {convertedAmount}
            </Text>
          )}
        </Animated.View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header showBack title="Send via Phone" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Step 1: Phone Number Input */}
          <Card style={styles.phoneCard}>
            <View style={styles.inputLabelRow}>
              <View style={styles.stepBadge}>
                <Text style={styles.stepBadgeText}>1</Text>
              </View>
              <Text style={styles.stepTitle}>Enter Phone Number</Text>
            </View>
            <View style={styles.phoneRow}>
              <TextInput
                style={styles.phoneInput}
                placeholder="+1 (555) 000-0101"
                placeholderTextColor={theme.colors.textLight}
                keyboardType="phone-pad"
                value={phone}
                onChangeText={(t) => {
                  setPhone(t);
                  if (step !== 'phone') {
                    setStep('phone');
                    setFoundUser(null);
                    slideAnim.setValue(0);
                  }
                }}
              />
              {phone.length >= 8 && step === 'phone' && (
                <TouchableOpacity style={styles.lookupBtn} onPress={handleLookup}>
                  {isSearching ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Ionicons name="search" size={20} color="#fff" />
                  )}
                </TouchableOpacity>
              )}
            </View>
            <Text style={styles.hintText}>
              Try: +14155550101, +919876543210, or +447911123456
            </Text>
          </Card>

          {/* Step 2: User Profile */}
          {step !== 'phone' && (
            <Animated.View
              style={{
                opacity: slideAnim,
                transform: [{ translateY: slideAnim.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }],
              }}
            >
              {foundUser ? (
                <Card style={styles.profileCard}>
                  <View style={styles.inputLabelRow}>
                    <View style={[styles.stepBadge, { backgroundColor: theme.colors.success }]}>
                      <Ionicons name="checkmark" size={14} color="#fff" />
                    </View>
                    <Text style={styles.stepTitle}>FluxPay User Found</Text>
                  </View>
                  <View style={styles.profileRow}>
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>{foundUser.avatar}</Text>
                    </View>
                    <View style={styles.profileInfo}>
                      <Text style={styles.profileName}>{foundUser.name}</Text>
                      <Text style={styles.profileCountry}>{foundUser.country}</Text>
                      <View style={styles.currencyTag}>
                        <Text style={styles.currencyTagText}>{foundUser.currency}</Text>
                      </View>
                    </View>
                  </View>

                  {step === 'profile' && (
                    <TouchableOpacity
                      style={styles.continueBtn}
                      onPress={() => setStep('amount')}
                    >
                      <Text style={styles.continueBtnText}>Send Money</Text>
                      <Ionicons name="arrow-forward" size={18} color="#fff" />
                    </TouchableOpacity>
                  )}
                </Card>
              ) : (
                <Card style={styles.profileCard}>
                  <View style={styles.notFoundContainer}>
                    <Ionicons name="person-remove-outline" size={48} color={theme.colors.textLight} />
                    <Text style={styles.notFoundTitle}>No FluxPay account found</Text>
                    <Text style={styles.notFoundSubtitle}>
                      This phone number is not linked to any FluxPay account. Invite them to join!
                    </Text>
                  </View>
                </Card>
              )}
            </Animated.View>
          )}

          {/* Step 3: Amount Entry */}
          {(step === 'amount' || step === 'confirm') && foundUser && (
            <Card style={styles.amountCard}>
              <View style={styles.inputLabelRow}>
                <View style={styles.stepBadge}>
                  <Text style={styles.stepBadgeText}>2</Text>
                </View>
                <Text style={styles.stepTitle}>Enter Amount</Text>
              </View>
              <View style={styles.amountRow}>
                <Text style={styles.currencySymbol}>$</Text>
                <TextInput
                  style={styles.amountInput}
                  placeholder="0.00"
                  placeholderTextColor={theme.colors.border}
                  keyboardType="decimal-pad"
                  value={amount}
                  onChangeText={setAmount}
                  autoFocus
                />
              </View>
              {amount && senderCurrency !== foundUser.currency && (
                <View style={styles.conversionBox}>
                  <Ionicons name="swap-horizontal" size={16} color={theme.colors.primary} />
                  <Text style={styles.conversionText}>
                    {foundUser.name} will receive {foundUser.currency} {convertedAmount}
                  </Text>
                </View>
              )}
            </Card>
          )}
        </ScrollView>

        {/* Footer: Confirm */}
        {step === 'amount' && foundUser && amount && parseFloat(amount) > 0 && (
          <View style={styles.footer}>
            <Button
              title={`Send $${amount} to ${foundUser.name}`}
              onPress={handleConfirmTransfer}
            />
          </View>
        )}
      </KeyboardAvoidingView>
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
    paddingBottom: 120,
  },
  phoneCard: {
    padding: 20,
    marginBottom: 16,
  },
  inputLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  stepBadgeText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  phoneInput: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.text,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  lookupBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  hintText: {
    fontSize: 11,
    color: theme.colors.textLight,
    marginTop: 10,
    fontStyle: 'italic',
  },

  // Profile
  profileCard: {
    padding: 20,
    marginBottom: 16,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '700',
    color: theme.colors.primary,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
  },
  profileCountry: {
    fontSize: 13,
    color: theme.colors.textLight,
    marginTop: 2,
  },
  currencyTag: {
    marginTop: 6,
    backgroundColor: theme.colors.success + '15',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  currencyTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: theme.colors.success,
  },
  continueBtn: {
    flexDirection: 'row',
    backgroundColor: theme.colors.primary,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    gap: 8,
  },
  continueBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  notFoundContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  notFoundTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
    marginTop: 12,
  },
  notFoundSubtitle: {
    fontSize: 13,
    color: theme.colors.textLight,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 18,
  },

  // Amount
  amountCard: {
    padding: 20,
    marginBottom: 16,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencySymbol: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginRight: 4,
  },
  amountInput: {
    flex: 1,
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  conversionBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    backgroundColor: theme.colors.primary + '08',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  conversionText: {
    fontSize: 13,
    color: theme.colors.primary,
    fontWeight: '600',
    marginLeft: 8,
  },
  footer: {
    padding: theme.spacing.l,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },

  // Success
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
    marginBottom: 4,
  },
  successDetail: {
    fontSize: 14,
    color: theme.colors.success,
    fontWeight: '600',
  },
});
