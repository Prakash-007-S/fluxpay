import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Animated, Alert } from 'react-native';
import NfcManager, { NfcTech } from 'react-native-nfc-manager';
import { theme } from '../../theme';
import { Header } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { NFCStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type NFCTapScreenNavigationProp = NativeStackNavigationProp<NFCStackParamList, 'Tap'>;

interface Props {
  navigation: NFCTapScreenNavigationProp;
}

export const NFCTapScreen: React.FC<Props> = ({ navigation }) => {
  const [hasNfc, setHasNfc] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [statusMessage, setStatusMessage] = useState('Checking NFC capability...');
  
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    checkNfc();
    return () => {
      if (typeof NfcManager !== 'undefined') {
        NfcManager.cancelTechnologyRequest().catch(() => 0);
      }
    };
  }, []);

  useEffect(() => {
    let animation: Animated.CompositeAnimation | null = null;
    if (isScanning) {
      animation = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.5,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          })
        ])
      );
      animation.start();
    } else {
      pulseAnim.setValue(1);
    }
    return () => animation?.stop();
  }, [isScanning]);

  const checkNfc = async () => {
    try {
      // Check Web NFC first (using internal window check for browser compatibility)
      const isWebNfcSupported = 'NDEFReader' in window;
      
      // Check Native NFC
      let isNativeSupported = false;
      if (NfcManager && typeof NfcManager.isSupported === 'function') {
        try {
          isNativeSupported = await NfcManager.isSupported();
        } catch (e) {
          isNativeSupported = false;
        }
      }

      if (isWebNfcSupported || isNativeSupported) {
        setHasNfc(true);
        setStatusMessage('Ready to Scan');
        setIsScanning(true);
        if (isNativeSupported) {
          await NfcManager.start();
          startNativeNfcScan();
        } else {
          startWebNfcScan();
        }
      } else {
        // Automatically switch to Demo Mode if NFC is not supported
        handleStartDemoMode();
      }
    } catch (ex) {
      console.warn('NFC Error checking support', ex);
      handleStartDemoMode();
    }
  };

  const handleStartDemoMode = () => {
    setHasNfc(false);
    setIsDemoMode(true);
    setIsScanning(true);
    setStatusMessage('Searching for nearby FluxPay users...');
    
    // Auto-navigate to simulated device detection after a short pulse
    setTimeout(() => {
      navigation.navigate('NearbyDevice');
    }, 2500);
  };

  const startWebNfcScan = async () => {
    try {
      // @ts-ignore - Web NFC is still experimental in some environments
      const ndef = new NDEFReader();
      await ndef.scan();
      ndef.addEventListener("reading", ({ message, serialNumber }: any) => {
        console.log(`> Serial Number: ${serialNumber}`);
        // Handle message payload here
        handleNdefRead({ name: 'Sanjay G', userId: 'FXP10293', country: 'India', currency: 'INR', walletId: 'wallet_39283' });
      });
    } catch (error) {
      console.error("Web NFC Error:", error);
      handleStartDemoMode();
    }
  };

  const startNativeNfcScan = async () => {
    try {
      await NfcManager.requestTechnology(NfcTech.Ndef);
      const tag = await NfcManager.getTag();
      if (tag) {
        handleNdefRead({ 
          name: 'Sanjay G', 
          userId: 'FXP10293', 
          country: 'India', 
          currency: 'INR', 
          walletId: 'wallet_39283' 
        });
      }
    } catch (ex) {
      console.warn('Native NFC Scan Error', ex);
      handleStartDemoMode();
    }
  };

  const handleNdefRead = (data: any) => {
    setIsScanning(false);
    if (typeof NfcManager !== 'undefined') {
      NfcManager.cancelTechnologyRequest().catch(() => 0);
    }
    navigation.navigate('NearbyDevice');
    setTimeout(() => {
      navigation.navigate('PaymentConfirmation', { nfcData: data });
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header title={isDemoMode ? "NFC Pay (Demo)" : "Tap to Pay"} showBack />
      
      <View style={styles.content}>
        
        <Text style={styles.instructionTitle}>{statusMessage}</Text>
        <Text style={styles.instructionDesc}>
          {isDemoMode 
            ? "Looking for nearby FluxPay devices for instant transfer..."
            : "Hold your phone near another device or compatible reader to transfer payment."}
        </Text>

        <View style={styles.animationContainer}>
          <Animated.View 
            style={[
              styles.pulseCircle, 
              { transform: [{ scale: pulseAnim }], opacity: pulseAnim.interpolate({ inputRange: [1, 1.5], outputRange: [0.5, 0] }) }
            ]} 
          />
          <View style={styles.iconCircle}>
            <Ionicons name={isDemoMode ? "bluetooth" : "radio"} size={64} color={theme.colors.primary} />
          </View>
        </View>

        {isDemoMode && (
          <View style={styles.demoBadge}>
            <Text style={styles.demoBadgeText}>DEMO MODE ACTIVE</Text>
          </View>
        )}

        <TouchableOpacity 
          style={styles.cancelButton} 
          onPress={() => {
            if (typeof NfcManager !== 'undefined') {
              NfcManager.cancelTechnologyRequest().catch(() => 0);
            }
            navigation.getParent()?.goBack();
          }}
        >
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>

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
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
  },
  errorText: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
  },
  simulateButton: {
    padding: theme.spacing.m,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.m,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  simulateText: {
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  instructionTitle: {
    fontSize: theme.typography.sizes.h2,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.s,
  },
  instructionDesc: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
    textAlign: 'center',
    marginBottom: 60,
  },
  animationContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 60,
    height: 200,
  },
  pulseCircle: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.colors.primary,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.medium,
  },
  cancelButton: {
    padding: theme.spacing.m,
  },
  cancelText: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.error,
    fontWeight: '600',
  },
  demoBadge: {
    backgroundColor: theme.colors.warning + '20',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.colors.warning,
    marginTop: 20,
  },
  demoBadgeText: {
    color: theme.colors.warning,
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
