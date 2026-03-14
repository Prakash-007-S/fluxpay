import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView, 
  TouchableOpacity 
} from 'react-native';
import { theme } from '../../theme';
import { Button, Input, Header } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AuthStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type LoginPhoneScreenNavigationProp = NativeStackNavigationProp<AuthStackParamList, 'LoginPhone'>;
type LoginPhoneScreenRouteProp = RouteProp<AuthStackParamList, 'LoginPhone'>;

interface Props {
  navigation: LoginPhoneScreenNavigationProp;
  route: LoginPhoneScreenRouteProp;
}

export const LoginPhoneScreen: React.FC<Props> = ({ navigation, route }) => {
  const { email } = route.params;
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleContinue = () => {
    setIsLoading(true);
    // Simulate processing
    setTimeout(() => {
      setIsLoading(false);
      navigation.navigate('LoginBankDetails', { 
        email, 
        country: route.params.country,
        phone 
      });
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
          <Text style={styles.stepTitle}>Step 2 of 3</Text>
          <Text style={styles.title}>Secure Login</Text>
          <Text style={styles.subtitle}>
            Enter the phone number associated with{'\n'}
            <Text style={styles.emailText}>{email}</Text>
          </Text>
        </View>

        <View style={styles.formContainer}>
          <Input
            label="Phone Number"
            placeholder="+7 XXX XXX XX XX"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            leftIcon={<Ionicons name="call-outline" size={20} color={theme.colors.textLight} />}
            autoFocus
          />

          <View style={styles.infoBox}>
            <Ionicons name="shield-checkmark-outline" size={18} color={theme.colors.primary} />
            <Text style={styles.infoText}>
              We'll send a one-time verification code to this number to secure your account.
            </Text>
          </View>

          <Button 
            title="Continue" 
            onPress={handleContinue} 
            isLoading={isLoading}
            disabled={!phone}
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
  emailText: {
    color: theme.colors.text,
    fontWeight: '600',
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
