import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WalletStackParamList } from './types';
import { 
  WalletScreen, 
  SpendingChartScreen 
} from '../screens/wallet';
import { PinEntryScreen } from '../screens/payments';

const Stack = createNativeStackNavigator<WalletStackParamList>();

export const WalletNavigator = () => {
  return (
    <Stack.Navigator 
      initialRouteName="PinEntry"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen 
        name="PinEntry" 
        component={PinEntryScreen as any} 
        initialParams={{
          title: "Wallet Security",
          nextScreen: 'Analytics'
        }}
      />
      <Stack.Screen name="Analytics" component={WalletScreen} />
      <Stack.Screen name="SpendingChart" component={SpendingChartScreen} />
    </Stack.Navigator>
  );
};
