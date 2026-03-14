import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TransactionsStackParamList } from './types';
import { 
  TransactionHistoryScreen, 
  TransactionDetailsScreen
} from '../screens/transactions';

const Stack = createNativeStackNavigator<TransactionsStackParamList>();

export const TransactionsNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="History" component={TransactionHistoryScreen} />
      <Stack.Screen name="Details" component={TransactionDetailsScreen} />
    </Stack.Navigator>
  );
};
