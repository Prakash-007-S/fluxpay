import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { theme } from '../../theme';
import { Header, Card } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../../context/AuthContext';
import { WalletStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type WalletScreenNavigationProp = NativeStackNavigationProp<WalletStackParamList, 'Analytics'>;

interface Props {
  navigation: WalletScreenNavigationProp;
}

export const WalletScreen: React.FC<Props> = ({ navigation }) => {
  const { balance, transactions } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <Header title="My Wallet" />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Balance Card */}
        <Card style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Current Balance</Text>
          <Text style={styles.balanceAmount}>${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
          <View style={styles.walletInfo}>
            <View style={styles.infoItem}>
              <Ionicons name="card" size={16} color={theme.colors.primary} />
              <Text style={styles.infoText}>FluxPay Wallet</Text>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Active</Text>
            </View>
          </View>
        </Card>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIcon, { backgroundColor: theme.colors.primary + '15' }]}>
              <Ionicons name="add" size={24} color={theme.colors.primary} />
            </View>
            <Text style={styles.actionLabel}>Add</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIcon, { backgroundColor: theme.colors.success + '15' }]}>
              <Ionicons name="send" size={20} color={theme.colors.success} />
            </View>
            <Text style={styles.actionLabel}>Send</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIcon, { backgroundColor: '#FF950015' }]}>
              <Ionicons name="download" size={20} color="#FF9500" />
            </View>
            <Text style={styles.actionLabel}>Withdraw</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <View style={[styles.actionIcon, { backgroundColor: '#AF52DE15' }]}>
              <Ionicons name="ellipsis-horizontal" size={20} color="#AF52DE" />
            </View>
            <Text style={styles.actionLabel}>More</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Transaction History</Text>
        
        {transactions.length > 0 ? (
          transactions.map((item) => (
            <Card key={item.id} style={styles.transactionCard}>
              <View style={styles.transactionRow}>
                <View style={[
                  styles.iconContainer, 
                  { backgroundColor: item.type === 'income' ? theme.colors.success + '10' : theme.colors.primary + '10' }
                ]}>
                  <Ionicons 
                    name={item.icon as any || (item.type === 'income' ? 'arrow-down' : 'arrow-up')} 
                    size={20} 
                    color={item.type === 'income' ? theme.colors.success : theme.colors.primary} 
                  />
                </View>
                <View style={styles.transactionDetails}>
                  <Text style={styles.transactionName}>{item.name}</Text>
                  <Text style={styles.transactionDate}>{item.date}</Text>
                </View>
                <Text style={[
                  styles.transactionAmount,
                  { color: item.type === 'income' ? theme.colors.success : theme.colors.text }
                ]}>
                  {item.amount}
                </Text>
              </View>
            </Card>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No transactions yet</Text>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: theme.spacing.m,
  },
  balanceCard: {
    padding: theme.spacing.l,
    borderRadius: 24,
    marginBottom: theme.spacing.xl,
    backgroundColor: '#fff',
    ...theme.shadows.medium,
  },
  balanceLabel: {
    fontSize: 14,
    color: theme.colors.textLight,
    marginBottom: 8,
    fontWeight: '500',
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 16,
  },
  walletInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    marginLeft: 8,
    fontSize: 14,
    color: theme.colors.text,
    fontWeight: '600',
  },
  statusBadge: {
    backgroundColor: theme.colors.success + '15',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: theme.colors.success,
    fontSize: 12,
    fontWeight: 'bold',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
    paddingHorizontal: 8,
  },
  actionBtn: {
    alignItems: 'center',
    gap: 8,
  },
  actionIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    fontSize: 12,
    color: theme.colors.text,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  transactionCard: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 16,
  },
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionName: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 13,
    color: theme.colors.textLight,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 40,
  },
  emptyText: {
    color: theme.colors.textLight,
    fontSize: 16,
  },
});
