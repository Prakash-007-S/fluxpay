import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { theme } from '../../theme';
import { Header, Card } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { TransactionsStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type TransactionHistoryScreenNavigationProp = NativeStackNavigationProp<TransactionsStackParamList, 'History'>;

interface Props {
  navigation: TransactionHistoryScreenNavigationProp;
}

const ALL_TRANSACTIONS = [
  { id: '1', name: 'Starbucks', amount: '-$5.40', conversion: '-€4.95', date: 'Today, 09:41 AM', icon: 'cafe', type: 'expense', status: 'Completed', category: 'Food & Dining' },
  { id: '2', name: 'Alex Johnson', amount: '+$50.00', conversion: '+€46.25', date: 'Yesterday, 14:20 PM', icon: 'person', type: 'income', status: 'Completed', category: 'Transfer' },
  { id: '3', name: 'Netflix', amount: '-$15.99', conversion: '-€14.80', date: 'Mar 10, 2026', icon: 'tv', type: 'expense', status: 'Completed', category: 'Entertainment' },
  { id: '4', name: 'ATM Withdrawal', amount: '-$100.00', conversion: '-€92.50', date: 'Mar 08, 2026', icon: 'cash', type: 'expense', status: 'Completed', category: 'Cash' },
  { id: '5', name: 'Spotify', amount: '-$9.99', conversion: '-€9.25', date: 'Mar 05, 2026', icon: 'musical-notes', type: 'expense', status: 'Completed', category: 'Entertainment' },
  { id: '6', name: 'Salary', amount: '+$3,250.00', conversion: '+€3,010.40', date: 'Mar 01, 2026', icon: 'briefcase', type: 'income', status: 'Completed', category: 'Income' },
];

export const TransactionHistoryScreen: React.FC<Props> = ({ navigation }) => {
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');

  const filteredTransactions = ALL_TRANSACTIONS.filter(tx => {
    if (filter === 'all') return true;
    return tx.type === filter;
  });

  const renderItem = ({ item }: { item: typeof ALL_TRANSACTIONS[0] }) => (
    <TouchableOpacity 
      onPress={() => navigation.navigate('Details', { transactionId: item.id })}
    >
      <Card style={styles.transactionCard}>
        <View style={[
          styles.iconContainer, 
          { backgroundColor: item.type === 'income' ? theme.colors.success + '20' : theme.colors.primary + '20' }
        ]}>
          <Ionicons 
            name={item.icon as any} 
            size={24} 
            color={item.type === 'income' ? theme.colors.success : theme.colors.primary} 
          />
        </View>
        <View style={styles.detailsContainer}>
          <Text style={styles.nameText}>{item.name}</Text>
          <Text style={styles.dateText}>{item.date}</Text>
        </View>
        <View style={styles.amountContainer}>
          <Text style={[
            styles.amountText,
            { color: item.type === 'income' ? theme.colors.success : theme.colors.text }
          ]}>{item.amount}</Text>
          <Text style={styles.conversionText}>{item.conversion}</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Transactions" />
      
      <View style={styles.filtersContainer}>
        <TouchableOpacity 
          style={[styles.filterButton, filter === 'all' && styles.filterButtonActive]}
          onPress={() => setFilter('all')}
        >
          <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.filterButton, filter === 'income' && styles.filterButtonActive]}
          onPress={() => setFilter('income')}
        >
          <Text style={[styles.filterText, filter === 'income' && styles.filterTextActive]}>Income</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.filterButton, filter === 'expense' && styles.filterButtonActive]}
          onPress={() => setFilter('expense')}
        >
          <Text style={[styles.filterText, filter === 'expense' && styles.filterTextActive]}>Expense</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredTransactions}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  filtersContainer: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.m,
    marginBottom: theme.spacing.m,
    gap: theme.spacing.s,
  },
  filterButton: {
    paddingVertical: theme.spacing.s,
    paddingHorizontal: theme.spacing.m,
    borderRadius: theme.borderRadius.round,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  filterButtonActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  filterText: {
    fontSize: theme.typography.sizes.body,
    fontWeight: '500',
    color: theme.colors.text,
  },
  filterTextActive: {
    color: theme.colors.card,
  },
  listContent: {
    padding: theme.spacing.m,
    paddingBottom: theme.spacing.xl,
  },
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.m,
    marginBottom: theme.spacing.m,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.m,
  },
  detailsContainer: {
    flex: 1,
  },
  nameText: {
    fontSize: theme.typography.sizes.body,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 4,
  },
  dateText: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.textLight,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: theme.typography.sizes.body,
    fontWeight: 'bold',
  },
  conversionText: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.textLight,
    marginTop: 2,
  },
});
