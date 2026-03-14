import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { theme } from '../../theme';
import { Header, Card, Button } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { TransactionsStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type TransactionDetailsScreenNavigationProp = NativeStackNavigationProp<TransactionsStackParamList, 'Details'>;
type TransactionDetailsScreenRouteProp = RouteProp<TransactionsStackParamList, 'Details'>;

interface Props {
  navigation: TransactionDetailsScreenNavigationProp;
  route: TransactionDetailsScreenRouteProp;
}

// Mock lookup data
const MOCK_DETAILS: Record<string, any> = {
  '1': { id: '1', name: 'Starbucks', amount: '-$5.40', date: 'Today, 09:41 AM', icon: 'cafe', type: 'expense', status: 'Completed', category: 'Food & Dining', refId: 'TXN891029384', note: 'Morning Coffee' },
  '2': { id: '2', name: 'Alex Johnson', amount: '+$50.00', date: 'Yesterday, 14:20 PM', icon: 'person', type: 'income', status: 'Completed', category: 'Transfer', refId: 'TXN230948203', note: 'Dinner split' },
};

export const TransactionDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { transactionId } = route.params;
  
  // Fallback to a mock structure if ID not found in mapping
  const tx = MOCK_DETAILS[transactionId] || { 
    id: transactionId, name: 'Transaction', amount: '$0.00', date: 'Unknown', icon: 'receipt', type: 'expense', status: 'Completed', category: 'General', refId: 'TXN000000000' 
  };

  const isIncome = tx.type === 'income';

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Transaction Details" showBack />
      
      <ScrollView contentContainerStyle={styles.content}>
        
        <View style={styles.headerArea}>
          <View style={[
            styles.iconContainer, 
            { backgroundColor: isIncome ? theme.colors.success + '20' : theme.colors.primary + '20' }
          ]}>
            <Ionicons 
              name={tx.icon as any} 
              size={40} 
              color={isIncome ? theme.colors.success : theme.colors.primary} 
            />
          </View>
          <Text style={styles.amountText}>{tx.amount}</Text>
          <Text style={styles.nameText}>{tx.name}</Text>
          <Text style={styles.dateText}>{tx.date}</Text>
        </View>

        <Card style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Status</Text>
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>{tx.status}</Text>
            </View>
          </View>
          <View style={styles.divider} />
          
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Category</Text>
            <Text style={styles.detailValue}>{tx.category}</Text>
          </View>
          <View style={styles.divider} />

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Reference ID</Text>
            <Text style={styles.detailValue}>{tx.refId}</Text>
          </View>
          
          {tx.note && (
            <>
              <View style={styles.divider} />
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Note</Text>
                <Text style={styles.detailValue}>{tx.note}</Text>
              </View>
            </>
          )}
        </Card>

        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="share-outline" size={24} color={theme.colors.primary} />
            <Text style={styles.actionText}>Share Receipt</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="warning-outline" size={24} color={theme.colors.error} />
            <Text style={[styles.actionText, { color: theme.colors.error }]}>Report Issue</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.m,
  },
  headerArea: {
    alignItems: 'center',
    marginVertical: theme.spacing.xl,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.m,
  },
  amountText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 4,
  },
  nameText: {
    fontSize: theme.typography.sizes.h3,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  dateText: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
  },
  detailsCard: {
    padding: theme.spacing.l,
    marginVertical: theme.spacing.l,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.s,
  },
  detailLabel: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
  },
  detailValue: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.text,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: theme.spacing.s,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.success + '20',
    paddingHorizontal: theme.spacing.s,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.round,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.success,
    marginRight: 6,
  },
  statusText: {
    color: theme.colors.success,
    fontWeight: '600',
    fontSize: theme.typography.sizes.small,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: theme.spacing.l,
  },
  actionButton: {
    alignItems: 'center',
    padding: theme.spacing.m,
  },
  actionText: {
    color: theme.colors.primary,
    marginTop: theme.spacing.s,
    fontWeight: '500',
  },
});
