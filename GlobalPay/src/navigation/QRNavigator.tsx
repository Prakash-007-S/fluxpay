import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QRStackParamList } from './types';
import { 
  QRScannerScreen, 
  QRGeneratorScreen,
  QRPaymentDetailsScreen
} from '../screens/qr';
import { PinEntryScreen } from '../screens/payments';

const Stack = createNativeStackNavigator<QRStackParamList>();

export const QRNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="Scanner" component={QRScannerScreen} />
      <Stack.Screen name="Generator" component={QRGeneratorScreen} />
      <Stack.Screen name="PaymentDetails" component={QRPaymentDetailsScreen} />
      <Stack.Screen name="PinEntry" component={PinEntryScreen as any} />
    </Stack.Navigator>
  );
};
