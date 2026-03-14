import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DashboardStackParamList } from './types';
import { 
  HomeDashboard, 
  WalletBalanceScreen, 
  AddMoneyScreen, 
  WithdrawMoneyScreen,
  RechargeScreen,
  BankTransferScreen,
  MobileTransferScreen,
  RechargeServicesScreen,
} from '../screens/dashboard';
import { ProfileQRCodeScreen } from '../screens/settings/ProfileQRCodeScreen';

const Stack = createNativeStackNavigator<DashboardStackParamList>();

export const DashboardNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="Home" component={HomeDashboard} />
      <Stack.Screen name="WalletBalance" component={WalletBalanceScreen} />
      <Stack.Screen name="AddMoney" component={AddMoneyScreen} />
      <Stack.Screen name="WithdrawMoney" component={WithdrawMoneyScreen} />
      <Stack.Screen name="ProfileQR" component={ProfileQRCodeScreen} />
      <Stack.Screen name="Recharge" component={RechargeScreen} />
      <Stack.Screen name="BankTransfer" component={BankTransferScreen} />
      <Stack.Screen name="MobileTransfer" component={MobileTransferScreen} />
      <Stack.Screen name="RechargeServices" component={RechargeServicesScreen} />
    </Stack.Navigator>
  );
};
