import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView 
} from 'react-native';
import { theme } from '../../theme';
import { Button, Input, Header } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AuthStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type LoginBankDetailsScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'LoginBankDetails'>;
type LoginBankDetailsScreenRouteProp = RouteProp<AuthStackParamList, 'LoginBankDetails'>;

interface Props {
  navigation: LoginBankDetailsScreenNavigationProp;
  route: LoginBankDetailsScreenRouteProp;
}

export const LoginBankDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { phone } = route.params;
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [swiftCode, setSwiftCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = () => {
    setIsLoading(true);
    // Simulate processing
    setTimeout(() => {
      setIsLoading(false);
      navigation.navigate('OTP', { phone });
    }, 800);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Header transparent showBack />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.headerContainer}>
          <Text style={styles.stepTitle}>Step 3 of 3</Text>
          <Text style={styles.title}>Bank Details</Text>
          <Text style={styles.subtitle}>
            Enter your primary bank details to link with your FluxPay account.
          </Text>
        </View>

        <View style={styles.formContainer}>
          <Input
            label="Bank Name"
            placeholder="e.g. State Bank of India"
            value={bankName}
            onChangeText={setBankName}
            leftIcon={<Ionicons name="business-outline" size={20} color={theme.colors.textLight} />}
          />

          <Input
            label="Account Number"
            placeholder="XXXX XXXX XXXX"
            keyboardType="numeric"
            value={accountNumber}
            onChangeText={setAccountNumber}
            leftIcon={<Ionicons name="card-outline" size={20} color={theme.colors.textLight} />}
          />

          <Input
            label="SWIFT / IFSC Code"
            placeholder="SBIN0001234"
            autoCapitalize="characters"
            value={swiftCode}
            onChangeText={setSwiftCode}
            leftIcon={<Ionicons name="code-working-outline" size={20} color={theme.colors.textLight} />}
          />

          <View style={styles.infoBox}>
            <Ionicons name="shield-checkmark-outline" size={18} color={theme.colors.primary} />
            <Text style={styles.infoText}>
              Your sensitive data is encrypted. We only use this for secure transfers.
            </Text>
          </View>

          <Button 
            title="Complete & Verify" 
            onPress={handleNext} 
            isLoading={isLoading}
            disabled={!bankName || !accountNumber || !swiftCode}
            style={styles.submitButton}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: theme.spacing.l,
  },
  headerContainer: {
    marginBottom: theme.spacing.xl,
    marginTop: theme.spacing.s,
  },
  stepTitle: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: theme.colors.textLight,
    lineHeight: 22,
  },
  formContainer: {
    flex: 1,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: theme.colors.card,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: theme.colors.textLight,
    marginLeft: 12,
    lineHeight: 18,
  },
  submitButton: {
    marginTop: theme.spacing.m,
  },
});
