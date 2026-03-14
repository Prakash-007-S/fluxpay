import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NFCStackParamList } from './types';
import { 
  NFCTapScreen, 
  NearbyDeviceScreen,
  NFCPaymentConfirmationScreen
} from '../screens/nfc';
import { PinEntryScreen } from '../screens/payments';

const Stack = createNativeStackNavigator<NFCStackParamList>();

export const NFCNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
      <Stack.Screen name="Tap" component={NFCTapScreen} />
      <Stack.Screen name="NearbyDevice" component={NearbyDeviceScreen} />
      <Stack.Screen name="PaymentConfirmation" component={NFCPaymentConfirmationScreen} />
      <Stack.Screen name="PinEntry" component={PinEntryScreen as any} />
    </Stack.Navigator>
  );
};
