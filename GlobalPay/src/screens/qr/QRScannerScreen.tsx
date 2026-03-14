import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Animated } from 'react-native';
import { CameraView, Camera } from 'expo-camera';
import { theme } from '../../theme';
import { Header } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { QRStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type QRScannerScreenNavigationProp = NativeStackNavigationProp<QRStackParamList, 'Scanner'>;

interface Props {
  navigation: QRScannerScreenNavigationProp;
}

export const QRScannerScreen: React.FC<Props> = ({ navigation }) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const [flash, setFlash] = useState(false);
  const scanAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, {
          toValue: 250 - 4, // Container height minus line thickness
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(scanAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  useEffect(() => {
    const getCameraPermissions = async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    };

    getCameraPermissions();
  }, []);

  const handleBarCodeScanned = ({ type, data }: { type: string; data: string }) => {
    if (scanned) return;
    
    setScanned(true);
    
    try {
      // Expected structure from prompt:
      // { "userId": "FXP12345", "name": "John Doe", "country": "US", "currency": "USD", "walletId": "wallet_98343" }
      const qrData = JSON.parse(data);
      
      if (qrData.userId && qrData.name && qrData.walletId) {
         // Valid QR data
         navigation.navigate('PaymentDetails', { qrData });
      } else {
         throw new Error('Invalid QR Format');
      }
    } catch (e) {
      Alert.alert('Invalid QR Code', 'This QR code cannot be used with FluxPay.', [
        { text: 'Try Again', onPress: () => setScanned(false) }
      ]);
    }
  };

  if (hasPermission === null) {
    return <View style={styles.container} />;
  }
  
  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <Header 
          showBack 
          onBackPress={() => {
            console.log('Back arrow pressed');
            navigation.navigate('Dashboard' as any);
          }}
          title="Scan QR Code" 
        />
        <View style={styles.permissionContainer}>
          <Ionicons name="camera-outline" size={64} color={theme.colors.textLight} />
          <Text style={styles.permissionText}>Camera access is required to scan QR codes.</Text>
          
          <TouchableOpacity 
            style={styles.permissionButton}
            onPress={async () => {
              const { status } = await Camera.requestCameraPermissionsAsync();
              setHasPermission(status === 'granted');
            }}
          >
            <Text style={styles.permissionButtonText}>Grant Permission</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.cancelLink}
            onPress={() => {
              console.log('Cancel link pressed');
              navigation.navigate('Dashboard' as any);
            }}
          >
            <Text style={styles.cancelLinkText}>Cancel and Return Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header 
        showBack 
        onBackPress={() => navigation.navigate('Dashboard' as any)}
        title="Scan QR Code" 
        transparent 
        style={styles.header}
        titleStyle={{ color: theme.colors.card }} 
      />
      
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        enableTorch={flash}
      />
      
      <View style={styles.overlay}>
        {/* Semi-transparent mask around the target area */}
        <View style={styles.maskTop} />
        <View style={styles.maskRow}>
          <View style={styles.maskLeft} />
          <View style={styles.targetContainer}>
            {/* The transparent cutout for scanning */}
            <View style={styles.cornerTL} />
            <View style={styles.cornerTR} />
            <View style={styles.cornerBL} />
            <View style={styles.cornerBR} />
            
            {/* Scanning animation line */}
            <Animated.View 
              style={[
                styles.scanLine,
                { transform: [{ translateY: scanAnim }] }
              ]} 
            />
          </View>
          <View style={styles.maskRight} />
        </View>
        <View style={styles.maskBottom}>
          <Text style={styles.instructionText}>
            Align the QR code within the frame to scan
          </Text>
        </View>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity 
          style={styles.controlButton} 
          onPress={() => navigation.navigate('Generator')}
        >
          <Ionicons name="qr-code" size={24} color="#fff" />
          <Text style={styles.controlText}>My Code</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.flashButton, flash && styles.flashButtonActive]} 
          onPress={() => setFlash(!flash)}
        >
          <Ionicons 
            name={flash ? "flash" : "flash-outline"} 
            size={28} 
            color="#fff" 
          />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.controlButton} 
          onPress={() => {
            console.log('Main cancel button pressed');
            navigation.navigate('Dashboard' as any);
          }}
        >
          <Ionicons name="close-circle-outline" size={24} color={theme.colors.error} />
          <Text style={[styles.controlText, { color: theme.colors.error }]}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    zIndex: 10,
  },
  permissionContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.background,
  },
  permissionText: {
    textAlign: 'center',
    marginTop: theme.spacing.m,
    marginBottom: theme.spacing.l,
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
  },
  permissionButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.m,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: theme.borderRadius.round,
  },
  permissionButtonText: {
    color: theme.colors.card,
    fontWeight: 'bold',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  maskTop: {
    flex: 1,
    backgroundColor: theme.colors.overlay,
  },
  maskRow: {
    flexDirection: 'row',
    height: 250,
  },
  maskLeft: {
    flex: 1,
    backgroundColor: theme.colors.overlay,
  },
  targetContainer: {
    width: 250,
    height: 250,
    backgroundColor: 'transparent',
    position: 'relative',
  },
  maskRight: {
    flex: 1,
    backgroundColor: theme.colors.overlay,
  },
  maskBottom: {
    flex: 1,
    backgroundColor: theme.colors.overlay,
    alignItems: 'center',
    paddingTop: theme.spacing.xl,
    paddingBottom: 200,
  },
  cornerTL: { position: 'absolute', top: 0, left: 0, width: 40, height: 40, borderColor: theme.colors.primary, borderTopWidth: 4, borderLeftWidth: 4, borderTopLeftRadius: 16 },
  cornerTR: { position: 'absolute', top: 0, right: 0, width: 40, height: 40, borderColor: theme.colors.primary, borderTopWidth: 4, borderRightWidth: 4, borderTopRightRadius: 16 },
  cornerBL: { position: 'absolute', bottom: 0, left: 0, width: 40, height: 40, borderColor: theme.colors.primary, borderBottomWidth: 4, borderLeftWidth: 4, borderBottomLeftRadius: 16 },
  cornerBR: { position: 'absolute', bottom: 0, right: 0, width: 40, height: 40, borderColor: theme.colors.primary, borderBottomWidth: 4, borderRightWidth: 4, borderBottomRightRadius: 16 },
  instructionText: {
    color: theme.colors.card,
    fontSize: theme.typography.sizes.body,
    fontWeight: '500',
  },
  scanLine: {
    width: '100%',
    height: 3,
    backgroundColor: theme.colors.primary,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
    elevation: 5,
  },
  controls: {
    position: 'absolute',
    bottom: 120,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    zIndex: 10,
    paddingHorizontal: theme.spacing.xl,
  },
  controlButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 80,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingVertical: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
  },
  controlText: {
    color: '#fff',
    fontSize: theme.typography.sizes.small,
    marginTop: theme.spacing.xs,
    fontWeight: '600',
  },
  flashButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    ...theme.shadows.medium,
  },
  flashButtonActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  cancelLink: {
    marginTop: theme.spacing.l,
    padding: theme.spacing.s,
  },
  cancelLinkText: {
    color: theme.colors.error,
    fontSize: theme.typography.sizes.body,
    fontWeight: '600',
  },
});
