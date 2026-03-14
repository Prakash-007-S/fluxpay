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
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme';
import { Header, Card, Button } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DashboardStackParamList } from '../../navigation/types';

type BankTransferScreenNavigationProp = NativeStackNavigationProp<DashboardStackParamList, 'BankTransfer'>;

interface Props {
  navigation: BankTransferScreenNavigationProp;
}

const COUNTRIES = [
  { id: 'us', name: 'United States', code: 'USD', flag: '🇺🇸' },
  { id: 'in', name: 'India', code: 'INR', flag: '🇮🇳' },
  { id: 'gb', name: 'United Kingdom', code: 'GBP', flag: '🇬🇧' },
  { id: 'ae', name: 'UAE', code: 'AED', flag: '🇦🇪' },
  { id: 'ru', name: 'Russia', code: 'RUB', flag: '🇷🇺' },
  { id: 'eu', name: 'Europe', code: 'EUR', flag: '🇪🇺' },
  { id: 'jp', name: 'Japan', code: 'JPY', flag: '🇯🇵' },
];

const EXCHANGE_RATES: Record<string, Record<string, number>> = {
  USD: { INR: 83.12, GBP: 0.79, AED: 3.67, RUB: 91.25, EUR: 0.92, JPY: 149.50, USD: 1 },
  INR: { USD: 0.012, GBP: 0.0095, AED: 0.044, RUB: 1.10, EUR: 0.011, JPY: 1.80, INR: 1 },
  GBP: { USD: 1.27, INR: 105.0, AED: 4.64, RUB: 115.6, EUR: 1.16, JPY: 189.0, GBP: 1 },
  AED: { USD: 0.27, INR: 22.64, GBP: 0.22, RUB: 24.86, EUR: 0.25, JPY: 40.7, AED: 1 },
  RUB: { USD: 0.011, INR: 0.91, GBP: 0.0087, AED: 0.040, EUR: 0.010, JPY: 1.64, RUB: 1 },
  EUR: { USD: 1.09, INR: 90.5, GBP: 0.86, AED: 3.99, RUB: 99.3, JPY: 162.5, EUR: 1 },
  JPY: { USD: 0.0067, INR: 0.56, GBP: 0.0053, AED: 0.025, RUB: 0.61, EUR: 0.0062, JPY: 1 },
};

export const BankTransferScreen: React.FC<Props> = ({ navigation }) => {
  const [holderName, setHolderName] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [swiftCode, setSwiftCode] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [amount, setAmount] = useState('');
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const successAnim = useRef(new Animated.Value(0)).current;
  const checkAnim = useRef(new Animated.Value(0)).current;

  const senderCurrency = 'USD';
  const receiverCurrency = selectedCountry.code;
  const rate = EXCHANGE_RATES[senderCurrency]?.[receiverCurrency] ?? 1;
  const convertedAmount = amount ? (parseFloat(amount) * rate).toFixed(2) : '0.00';
  const fee = amount ? (parseFloat(amount) * 0.015).toFixed(2) : '0.00';

  const isFormValid = holderName && bankName && accountNumber && swiftCode && amount && parseFloat(amount) > 0;

  const handleConfirm = () => {
    setShowPreview(false);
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
          <Text style={styles.successTitle}>Transfer Initiated!</Text>
          <Text style={styles.successSubtitle}>
            ${amount} → {receiverCurrency} {convertedAmount}
          </Text>
          <Text style={styles.successDetail}>To: {holderName} at {bankName}</Text>
        </Animated.View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header showBack title="Bank Transfer" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Account Holder */}
          <Card style={styles.inputCard}>
            <View style={styles.inputRow}>
              <Ionicons name="person-outline" size={20} color={theme.colors.primary} />
              <Text style={styles.inputLabel}>Account Holder Name</Text>
            </View>
            <TextInput
              style={styles.textInput}
              placeholder="e.g. John Doe"
              placeholderTextColor={theme.colors.textLight}
              value={holderName}
              onChangeText={setHolderName}
            />
          </Card>

          {/* Bank Name */}
          <Card style={styles.inputCard}>
            <View style={styles.inputRow}>
              <Ionicons name="business-outline" size={20} color={theme.colors.primary} />
              <Text style={styles.inputLabel}>Bank Name</Text>
            </View>
            <TextInput
              style={styles.textInput}
              placeholder="e.g. State Bank of India"
              placeholderTextColor={theme.colors.textLight}
              value={bankName}
              onChangeText={setBankName}
            />
          </Card>

          {/* Account Number */}
          <Card style={styles.inputCard}>
            <View style={styles.inputRow}>
              <Ionicons name="card-outline" size={20} color={theme.colors.primary} />
              <Text style={styles.inputLabel}>Account Number</Text>
            </View>
            <TextInput
              style={styles.textInput}
              placeholder="Enter account number"
              placeholderTextColor={theme.colors.textLight}
              keyboardType="numeric"
              value={accountNumber}
              onChangeText={setAccountNumber}
            />
          </Card>

          {/* SWIFT / IFSC */}
          <Card style={styles.inputCard}>
            <View style={styles.inputRow}>
              <Ionicons name="code-outline" size={20} color={theme.colors.primary} />
              <Text style={styles.inputLabel}>SWIFT / IFSC Code</Text>
            </View>
            <TextInput
              style={styles.textInput}
              placeholder="e.g. SBININBB104"
              placeholderTextColor={theme.colors.textLight}
              autoCapitalize="characters"
              value={swiftCode}
              onChangeText={setSwiftCode}
            />
          </Card>

          {/* Country */}
          <TouchableOpacity onPress={() => setShowCountryPicker(true)}>
            <Card style={styles.inputCard}>
              <View style={styles.inputRow}>
                <Ionicons name="globe-outline" size={20} color={theme.colors.primary} />
                <Text style={styles.inputLabel}>Country</Text>
              </View>
              <View style={styles.countrySelector}>
                <Text style={styles.flag}>{selectedCountry.flag}</Text>
                <Text style={styles.countryName}>{selectedCountry.name}</Text>
                <Text style={styles.currencyBadge}>{selectedCountry.code}</Text>
                <Ionicons name="chevron-down" size={16} color={theme.colors.textLight} />
              </View>
            </Card>
          </TouchableOpacity>

          {/* Amount */}
          <Card style={styles.inputCard}>
            <View style={styles.inputRow}>
              <Ionicons name="cash-outline" size={20} color={theme.colors.primary} />
              <Text style={styles.inputLabel}>Transfer Amount (USD)</Text>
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
              />
            </View>
            {amount && senderCurrency !== receiverCurrency && (
              <View style={styles.conversionHint}>
                <Ionicons name="swap-horizontal" size={14} color={theme.colors.success} />
                <Text style={styles.conversionText}>
                  ≈ {receiverCurrency} {convertedAmount} (1 {senderCurrency} = {rate} {receiverCurrency})
                </Text>
              </View>
            )}
          </Card>
        </ScrollView>

        <View style={styles.footer}>
          <Button
            title="Preview Transfer"
            onPress={() => setShowPreview(true)}
            disabled={!isFormValid}
          />
        </View>
      </KeyboardAvoidingView>

      {/* Country Picker Modal */}
      <Modal visible={showCountryPicker} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Country</Text>
              <TouchableOpacity onPress={() => setShowCountryPicker(false)}>
                <Ionicons name="close" size={24} color={theme.colors.text} />
              </TouchableOpacity>
            </View>
            {COUNTRIES.map((c) => (
              <TouchableOpacity
                key={c.id}
                style={[
                  styles.countryOption,
                  selectedCountry.id === c.id && styles.countryOptionActive,
                ]}
                onPress={() => {
                  setSelectedCountry(c);
                  setShowCountryPicker(false);
                }}
              >
                <Text style={styles.flag}>{c.flag}</Text>
                <Text style={styles.countryOptionName}>{c.name}</Text>
                <Text style={styles.countryOptionCode}>{c.code}</Text>
                {selectedCountry.id === c.id && (
                  <Ionicons name="checkmark-circle" size={20} color={theme.colors.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>

      {/* Transfer Preview Modal */}
      <Modal visible={showPreview} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.previewContent}>
            <Text style={styles.previewTitle}>Transfer Preview</Text>

            <View style={styles.previewRow}>
              <Text style={styles.previewLabel}>Recipient</Text>
              <Text style={styles.previewValue}>{holderName}</Text>
            </View>
            <View style={styles.previewRow}>
              <Text style={styles.previewLabel}>Bank</Text>
              <Text style={styles.previewValue}>{bankName}</Text>
            </View>
            <View style={styles.previewRow}>
              <Text style={styles.previewLabel}>Account</Text>
              <Text style={styles.previewValue}>****{accountNumber.slice(-4)}</Text>
            </View>
            <View style={styles.previewRow}>
              <Text style={styles.previewLabel}>SWIFT/IFSC</Text>
              <Text style={styles.previewValue}>{swiftCode}</Text>
            </View>

            <View style={styles.previewDivider} />

            <View style={styles.previewRow}>
              <Text style={styles.previewLabel}>Amount</Text>
              <Text style={styles.previewValue}>${amount}</Text>
            </View>
            {senderCurrency !== receiverCurrency && (
              <View style={styles.previewRow}>
                <Text style={styles.previewLabel}>Converted</Text>
                <Text style={[styles.previewValue, { color: theme.colors.success }]}>
                  {receiverCurrency} {convertedAmount}
                </Text>
              </View>
            )}
            <View style={styles.previewRow}>
              <Text style={styles.previewLabel}>Fee (1.5%)</Text>
              <Text style={styles.previewValue}>${fee}</Text>
            </View>

            <View style={styles.previewDivider} />

            <View style={styles.previewRow}>
              <Text style={[styles.previewLabel, { fontWeight: '700' }]}>Total Debit</Text>
              <Text style={[styles.previewValue, { fontWeight: '700', fontSize: 18 }]}>
                ${(parseFloat(amount || '0') + parseFloat(fee)).toFixed(2)}
              </Text>
            </View>

            <View style={styles.previewButtons}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setShowPreview(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
                <Ionicons name="shield-checkmark" size={18} color="#fff" />
                <Text style={styles.confirmBtnText}>Confirm Transfer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  inputCard: {
    padding: theme.spacing.m,
    marginBottom: 12,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.textLight,
    marginLeft: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  textInput: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
    ...Platform.select({
      web: {
        outlineStyle: 'none',
        borderStyle: 'none',
      }
    } as any),
  },
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  flag: {
    fontSize: 24,
    marginRight: 8,
  },
  countryName: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
  },
  currencyBadge: {
    backgroundColor: theme.colors.primary + '15',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.primary,
    marginRight: 8,
    overflow: 'hidden',
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencySymbol: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginRight: 4,
  },
  amountInput: {
    flex: 1,
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.text,
    ...Platform.select({
      web: {
        outlineStyle: 'none',
        borderStyle: 'none',
      }
    } as any),
  },
  conversionHint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    backgroundColor: theme.colors.success + '10',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  conversionText: {
    fontSize: 12,
    color: theme.colors.success,
    fontWeight: '600',
    marginLeft: 6,
  },
  footer: {
    padding: theme.spacing.l,
    backgroundColor: theme.colors.background,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },

  // Modals
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
  },
  countryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  countryOptionActive: {
    backgroundColor: theme.colors.primary + '08',
    marginHorizontal: -24,
    paddingHorizontal: 24,
  },
  countryOptionName: {
    flex: 1,
    fontSize: 16,
    color: theme.colors.text,
    marginLeft: 12,
  },
  countryOptionCode: {
    fontSize: 14,
    color: theme.colors.textLight,
    fontWeight: '600',
    marginRight: 8,
  },

  // Preview
  previewContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
  },
  previewTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: 24,
  },
  previewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  previewLabel: {
    fontSize: 14,
    color: theme.colors.textLight,
  },
  previewValue: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
  },
  previewDivider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: 8,
  },
  previewButtons: {
    flexDirection: 'row',
    marginTop: 24,
    gap: 12,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
  },
  cancelBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.textLight,
  },
  confirmBtn: {
    flex: 2,
    flexDirection: 'row',
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  confirmBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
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
    color: theme.colors.textLight,
  },
});
