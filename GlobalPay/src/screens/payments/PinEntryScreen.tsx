import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Animated, Platform, Vibration, ScrollView } from 'react-native';
import { theme } from '../../theme';
import { Header } from '../../components';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PaymentsStackParamList, WalletStackParamList, QRStackParamList, NFCStackParamList } from '../../navigation/types';

interface PinEntryParams {
  onSuccess?: () => void;
  nextScreen?: string;
  amount?: string;
  receiverName?: string;
  currency?: string;
  title?: string;
}

type Props = NativeStackScreenProps<any, 'PinEntry'>;

export const PinEntryScreen: React.FC<Props> = ({ route, navigation }) => {
  const params = (route.params as PinEntryParams) || {};
  const { onSuccess, amount, receiverName, currency, title, nextScreen } = params;
  const [pin, setPin] = useState<string>('');
  const [error, setError] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const shakeAnimation = useState(new Animated.Value(0))[0];
  const successScale = useState(new Animated.Value(0))[0];
  const successOpacity = useState(new Animated.Value(0))[0];

  const CORRECT_PIN = '123456'; 

  const handlePress = (val: string) => {
    if (pin.length < 6) {
      setPin(pin + val);
      setError(false);
    }
  };

  const handleBackspace = () => {
    setPin(pin.slice(0, -1));
    setError(false);
  };

  const handleConfirm = () => {
    if (pin.length === 6) {
      verifyPin(pin);
    }
  };

  const verifyPin = (submittedPin: string) => {
    if (submittedPin === CORRECT_PIN) {
      setIsSuccess(true);
      
      // Trigger success animation
      Animated.parallel([
        Animated.spring(successScale, {
          toValue: 1,
          friction: 4,
          tension: 40,
          useNativeDriver: true,
        }),
        Animated.timing(successOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      // Proceed after delay to show animation
      setTimeout(() => {
        if (onSuccess) {
          onSuccess();
        }
        
        if (nextScreen) {
          navigation.replace(nextScreen as any);
        }
      }, 1500);
    } else {
      setError(true);
      if (Platform.OS !== 'web') Vibration.vibrate([0, 100, 50, 100]);
      
      Animated.sequence([
        Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnimation, { toValue: -10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnimation, { toValue: 10, duration: 50, useNativeDriver: true }),
        Animated.timing(shakeAnimation, { toValue: 0, duration: 50, useNativeDriver: true }),
      ]).start();
    }
  };

  const renderDot = (index: number) => {
    const isActive = pin.length > index;
    return (
      <View 
        key={index} 
        style={[
          styles.dot, 
          isActive && styles.dotActive,
          error && styles.dotError
        ]} 
      />
    );
  };

  const KeypadButton = ({ val }: { val: string }) => (
    <TouchableOpacity 
      style={styles.key} 
      onPress={() => handlePress(val)}
      activeOpacity={0.7}
    >
      <Text style={styles.keyText}>{val}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header title={title || "Secure Authorization"} showBack />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          {amount && receiverName && (
            <View style={styles.paymentSummary}>
              <Text style={styles.summaryLabel}>Transferring to {receiverName}</Text>
              <Text style={styles.summaryAmount}>{currency} {amount}</Text>
            </View>
          )}

          <Text style={styles.instruction}>Enter your 6-digit Security PIN</Text>
          
          <Animated.View style={[styles.dotsContainer, { transform: [{ translateX: shakeAnimation }] }]}>
            {[0, 1, 2, 3, 4, 5].map(renderDot)}
          </Animated.View>

          {error ? (
            <Text style={styles.errorText}>Invalid PIN. Please try again.</Text>
          ) : (
            <View style={{ height: 30 }} />
          )}

          <View style={styles.keypad}>
            <View style={styles.keypadRow}>
              <KeypadButton val="1" />
              <KeypadButton val="2" />
              <KeypadButton val="3" />
            </View>
            <View style={styles.keypadRow}>
              <KeypadButton val="4" />
              <KeypadButton val="5" />
              <KeypadButton val="6" />
            </View>
            <View style={styles.keypadRow}>
              <KeypadButton val="7" />
              <KeypadButton val="8" />
              <KeypadButton val="9" />
            </View>
            <View style={styles.keypadRow}>
              <View style={styles.keyInvisible} />
              <KeypadButton val="0" />
              <TouchableOpacity style={styles.key} onPress={handleBackspace}>
                <Ionicons name="backspace-outline" size={28} color={theme.colors.text} />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity 
            style={[styles.proceedBtn, pin.length < 6 && styles.proceedBtnDisabled]} 
            onPress={handleConfirm}
            disabled={pin.length < 6}
          >
            <Text style={styles.proceedBtnText}>Authorize & Proceed</Text>
            <Ionicons name="arrow-forward" size={20} color="#fff" style={{ marginLeft: 8 }} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.forgotPass}>
            <Text style={styles.forgotPassText}>Forgot PIN?</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {isSuccess && (
        <Animated.View style={[styles.successOverlay, { opacity: successOpacity }]}>
          <Animated.View style={[styles.successCircle, { transform: [{ scale: successScale }] }]}>
            <Ionicons name="checkmark-circle" size={100} color={theme.colors.success} />
            <Text style={styles.successText}>Authorization Successful</Text>
          </Animated.View>
        </Animated.View>
      )}
      
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.02)']}
        style={styles.backgroundGradient}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  content: {
    alignItems: 'center',
    paddingTop: 15,
    width: '100%',
  },
  paymentSummary: {
    alignItems: 'center',
    marginBottom: 15,
  },
  summaryLabel: {
    fontSize: 12,
    color: theme.colors.textLight,
    marginBottom: 4,
  },
  summaryAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  instruction: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 10,
  },
  dotsContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: theme.colors.border,
    marginHorizontal: 8,
  },
  dotActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  dotError: {
    borderColor: theme.colors.error,
    backgroundColor: theme.colors.error,
  },
  errorText: {
    color: theme.colors.error,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 20,
  },
  keypad: {
    width: '100%',
    paddingHorizontal: 50,
    marginTop: 10,
    marginBottom: 15,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  key: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: theme.shadows.soft,
      android: { elevation: 2 },
      web: { boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }
    } as any),
  },
  keyInvisible: {
    width: 54,
    height: 54,
  },
  keyText: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.text,
  },
  forgotPass: {
    marginBottom: 15,
  },
  forgotPassText: {
    color: theme.colors.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  proceedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    width: '75%',
    marginBottom: 15,
    ...Platform.select({
      ios: theme.shadows.medium,
      android: { elevation: 4 },
      web: { boxShadow: '0 8px 16px rgba(99, 102, 241, 0.3)' }
    } as any),
  },
  proceedBtnDisabled: {
    backgroundColor: theme.colors.border,
    boxShadow: 'none',
  },
  proceedBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  successOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  successCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  successText: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  backgroundGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 300,
    zIndex: -1,
  }
});
