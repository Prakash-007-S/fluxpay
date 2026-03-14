import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { theme } from '../../theme';
import { Header, Card } from '../../components';
import { Ionicons } from '@expo/vector-icons';

export const LinkedBankAccountsScreen: React.FC = () => {
  const accounts = [
    { name: 'Chase Checking', number: '•••• 1234', bank: 'Chase Bank', type: 'Checking' },
    { name: 'Schwab Savings', number: '•••• 5678', bank: 'Charles Schwab', type: 'Savings' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Bank Accounts" showBack />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.infoText}>Linked accounts are used to add money to your wallet or withdraw funds.</Text>

        {accounts.map((acc, index) => (
          <Card key={index} style={styles.accountCard}>
            <View style={styles.accountLeft}>
              <View style={styles.bankIcon}>
                <Ionicons name="business-outline" size={24} color={theme.colors.card} />
              </View>
              <View>
                <Text style={styles.accountName}>{acc.name}</Text>
                <Text style={styles.accountBank}>{acc.bank} ({acc.type})</Text>
                <Text style={styles.accountNumber}>{acc.number}</Text>
              </View>
            </View>
            <TouchableOpacity>
              <Ionicons name="trash-outline" size={20} color={theme.colors.error} />
            </TouchableOpacity>
          </Card>
        ))}

        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="add" size={24} color={theme.colors.card} />
          <Text style={styles.addButtonText}>Add New Bank Account</Text>
        </TouchableOpacity>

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
  infoText: {
    color: theme.colors.textLight,
    paddingHorizontal: theme.spacing.s,
    marginBottom: theme.spacing.l,
    lineHeight: 20,
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.m,
    marginBottom: theme.spacing.m,
  },
  accountLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bankIcon: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.m,
  },
  accountName: {
    fontSize: theme.typography.sizes.body,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  accountBank: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.textLight,
  },
  accountNumber: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.text,
    marginTop: 2,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    marginTop: theme.spacing.l,
  },
  addButtonText: {
    color: theme.colors.card,
    fontWeight: 'bold',
    marginLeft: theme.spacing.s,
  },
});
