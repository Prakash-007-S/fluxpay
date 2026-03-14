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
  Modal,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../theme';
import { Header, Card, Button } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DashboardStackParamList } from '../../navigation/types';

type RechargeServicesScreenNavigationProp = NativeStackNavigationProp<DashboardStackParamList, 'RechargeServices'>;

interface Props {
  navigation: RechargeServicesScreenNavigationProp;
}

type ServiceId = 'electricity' | 'mobile' | 'dth' | 'internet' | 'gas' | 'water';

interface ServiceType {
  id: ServiceId;
  title: string;
  icon: string;
  color: string;
  fields: { key: string; label: string; placeholder: string; keyboardType?: 'default' | 'numeric' | 'phone-pad' }[];
}

const SERVICES: ServiceType[] = [
  {
    id: 'electricity',
    title: 'Electricity',
    icon: 'flash',
    color: '#F59E0B',
    fields: [
      { key: 'consumerNo', label: 'Consumer Number', placeholder: 'Enter consumer number', keyboardType: 'numeric' },
      { key: 'board', label: 'Electricity Board', placeholder: 'e.g. BSES Rajdhani' },
      { key: 'amount', label: 'Amount', placeholder: '0.00', keyboardType: 'numeric' },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Recharge',
    icon: 'phone-portrait',
    color: '#6366F1',
    fields: [
      { key: 'number', label: 'Mobile Number', placeholder: '+91 XXXXX XXXXX', keyboardType: 'phone-pad' },
      { key: 'operator', label: 'Operator', placeholder: 'e.g. Jio, Airtel' },
      { key: 'amount', label: 'Recharge Amount', placeholder: '0.00', keyboardType: 'numeric' },
    ],
  },
  {
    id: 'dth',
    title: 'DTH Recharge',
    icon: 'tv',
    color: '#EC4899',
    fields: [
      { key: 'subscriberId', label: 'Subscriber ID', placeholder: 'Enter subscriber ID', keyboardType: 'numeric' },
      { key: 'operator', label: 'DTH Operator', placeholder: 'e.g. Tata Sky, Airtel DTH' },
      { key: 'amount', label: 'Recharge Amount', placeholder: '0.00', keyboardType: 'numeric' },
    ],
  },
  {
    id: 'internet',
    title: 'Internet Bill',
    icon: 'wifi',
    color: '#3B82F6',
    fields: [
      { key: 'accountNo', label: 'Account Number', placeholder: 'Enter account number' },
      { key: 'provider', label: 'Internet Provider', placeholder: 'e.g. ACT, Airtel Fiber' },
      { key: 'amount', label: 'Bill Amount', placeholder: '0.00', keyboardType: 'numeric' },
    ],
  },
  {
    id: 'gas',
    title: 'Gas Bill',
    icon: 'flame',
    color: '#EF4444',
    fields: [
      { key: 'consumerId', label: 'Consumer ID', placeholder: 'Enter consumer ID', keyboardType: 'numeric' },
      { key: 'provider', label: 'Gas Provider', placeholder: 'e.g. Indraprastha Gas' },
      { key: 'amount', label: 'Bill Amount', placeholder: '0.00', keyboardType: 'numeric' },
    ],
  },
  {
    id: 'water',
    title: 'Water Bill',
    icon: 'water',
    color: '#06B6D4',
    fields: [
      { key: 'connectionNo', label: 'Connection Number', placeholder: 'Enter connection number', keyboardType: 'numeric' },
      { key: 'board', label: 'Water Board', placeholder: 'e.g. Delhi Jal Board' },
      { key: 'amount', label: 'Bill Amount', placeholder: '0.00', keyboardType: 'numeric' },
    ],
  },
];

export const RechargeServicesScreen: React.FC<Props> = ({ navigation }) => {
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const successAnim = useRef(new Animated.Value(0)).current;
  const checkAnim = useRef(new Animated.Value(0)).current;

  const updateField = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const isFormFilled = () => {
    if (!selectedService) return false;
    return selectedService.fields.every((f) => formData[f.key]?.trim());
  };

  const handlePay = () => {
    setShowConfirm(false);
    setSelectedService(null);
    setShowSuccess(true);
    Animated.sequence([
      Animated.timing(successAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.spring(checkAnim, { toValue: 1, useNativeDriver: true, friction: 4 }),
      Animated.delay(2200),
    ]).start(() => {
      setShowSuccess(false);
      successAnim.setValue(0);
      checkAnim.setValue(0);
      setFormData({});
    });
  };

  if (showSuccess) {
    return (
      <SafeAreaView style={styles.container}>
        <Animated.View style={[styles.successContainer, { opacity: successAnim }]}>
          <Animated.View style={[styles.successCircle, { transform: [{ scale: checkAnim }] }]}>
            <Ionicons name="checkmark" size={48} color="#fff" />
          </Animated.View>
          <Text style={styles.successTitle}>Payment Successful!</Text>
          <Text style={styles.successSubtitle}>
            Your bill has been paid successfully.
          </Text>
        </Animated.View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Header showBack title="Recharge & Services" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Service Grid */}
        <Text style={styles.sectionTitle}>Choose a Service</Text>
        <View style={styles.grid}>
          {SERVICES.map((svc) => (
            <TouchableOpacity
              key={svc.id}
              style={[
                styles.serviceCard,
                selectedService?.id === svc.id && {
                  borderColor: svc.color,
                  borderWidth: 2,
                },
              ]}
              activeOpacity={0.7}
              onPress={() => {
                setSelectedService(svc);
                setFormData({});
              }}
            >
              <View style={[styles.serviceIcon, { backgroundColor: svc.color + '15' }]}>
                <Ionicons name={svc.icon as any} size={28} color={svc.color} />
              </View>
              <Text style={styles.serviceLabel}>{svc.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Service Form */}
        {selectedService && (
          <View style={styles.formSection}>
            <View style={styles.formHeader}>
              <View style={[styles.formHeaderIcon, { backgroundColor: selectedService.color + '15' }]}>
                <Ionicons name={selectedService.icon as any} size={20} color={selectedService.color} />
              </View>
              <Text style={styles.formHeaderTitle}>{selectedService.title}</Text>
            </View>

            {selectedService.fields.map((field) => (
              <Card key={field.key} style={styles.fieldCard}>
                <Text style={styles.fieldLabel}>{field.label}</Text>
                <TextInput
                  style={styles.fieldInput}
                  placeholder={field.placeholder}
                  placeholderTextColor={theme.colors.textLight}
                  keyboardType={field.keyboardType || 'default'}
                  value={formData[field.key] || ''}
                  onChangeText={(val) => updateField(field.key, val)}
                />
              </Card>
            ))}

            <Button
              title="Proceed to Pay"
              onPress={() => setShowConfirm(true)}
              disabled={!isFormFilled()}
            />
          </View>
        )}
      </ScrollView>

      {/* Confirmation Modal */}
      <Modal visible={showConfirm} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.confirmContent}>
            <Text style={styles.confirmTitle}>Confirm Payment</Text>

            {selectedService?.fields.map((field) => (
              <View key={field.key} style={styles.confirmRow}>
                <Text style={styles.confirmLabel}>{field.label}</Text>
                <Text style={styles.confirmValue}>{formData[field.key]}</Text>
              </View>
            ))}

            <View style={styles.confirmDivider} />
            <View style={styles.confirmRow}>
              <Text style={[styles.confirmLabel, { fontWeight: '700' }]}>Total</Text>
              <Text style={[styles.confirmValue, { fontWeight: '700', fontSize: 18, color: theme.colors.primary }]}>
                ₹{formData.amount || '0'}
              </Text>
            </View>

            <View style={styles.confirmButtons}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setShowConfirm(false)}
              >
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.payBtn} onPress={handlePay}>
                <Ionicons name="shield-checkmark" size={18} color="#fff" />
                <Text style={styles.payBtnText}>Pay Now</Text>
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
    paddingBottom: 100,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
    marginBottom: 24,
  },
  serviceCard: {
    width: '30%',
    margin: '1.66%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.soft,
  },
  serviceIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  serviceLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.colors.text,
    textAlign: 'center',
  },
  formSection: {
    marginTop: 8,
  },
  formHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  formHeaderIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  formHeaderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
  },
  fieldCard: {
    padding: 16,
    marginBottom: 10,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.textLight,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
    marginBottom: 8,
  },
  fieldInput: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.colors.text,
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  confirmContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
  },
  confirmTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: 20,
  },
  confirmRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  confirmLabel: {
    fontSize: 14,
    color: theme.colors.textLight,
  },
  confirmValue: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
  },
  confirmDivider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: 8,
  },
  confirmButtons: {
    flexDirection: 'row',
    marginTop: 20,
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
  payBtn: {
    flex: 2,
    flexDirection: 'row',
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  payBtnText: {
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
  },
});
