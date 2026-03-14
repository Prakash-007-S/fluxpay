import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaymentsStackParamList } from './types';
import { 
  SendMoneyScreen, 
  EnterAmountScreen, 
  CurrencyConversionScreen,
  PaymentConfirmationScreen,
  PaymentSuccessScreen,
  PinEntryScreen
} from '../screens/payments';

const Stack = createNativeStackNavigator<PaymentsStackParamList>();

export const PaymentsNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="SendMoney" component={SendMoneyScreen} />
      <Stack.Screen name="EnterAmount" component={EnterAmountScreen} />
      <Stack.Screen name="CurrencyConversion" component={CurrencyConversionScreen} />
      <Stack.Screen name="PaymentConfirmation" component={PaymentConfirmationScreen} />
      <Stack.Screen name="PinEntry" component={PinEntryScreen} />
      <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} options={{ gestureEnabled: false }} />
    </Stack.Navigator>
  );
};
