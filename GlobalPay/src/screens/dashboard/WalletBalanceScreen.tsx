import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { theme } from '../../theme';
import { Header, Card } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { DashboardStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type WalletBalanceScreenNavigationProp = NativeStackNavigationProp<DashboardStackParamList, 'WalletBalance'>;

interface Props {
  navigation: WalletBalanceScreenNavigationProp;
}

export const WalletBalanceScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <Header title="My Wallet" showBack />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.balanceContainer}>
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <Text style={styles.balanceAmount}>$4,250.00</Text>
          <Text style={styles.balanceCurrency}>USD - US Dollar</Text>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity 
            style={[styles.actionButton, { backgroundColor: theme.colors.primary }]}
            onPress={() => navigation.navigate('AddMoney')}
          >
            <Ionicons name="add-circle" size={24} color={theme.colors.card} />
            <Text style={[styles.actionText, { color: theme.colors.card }]}>Add Money</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, styles.actionButtonOutline]}
            onPress={() => navigation.navigate('WithdrawMoney')}
          >
            <Ionicons name="arrow-down-circle-outline" size={24} color={theme.colors.primary} />
            <Text style={[styles.actionText, { color: theme.colors.primary }]}>Withdraw</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Linked Cards & Accounts</Text>
        
        <Card style={styles.cardItem}>
          <View style={styles.cardIcon}>
            <Ionicons name="card" size={24} color={theme.colors.card} />
          </View>
          <View style={styles.cardDetails}>
            <Text style={styles.cardName}>Chase Sapphire</Text>
            <Text style={styles.cardNumber}>•••• •••• •••• 4582</Text>
          </View>
          <Ionicons name="checkmark-circle" size={24} color={theme.colors.success} />
        </Card>

        <Card style={styles.cardItem}>
          <View style={[styles.cardIcon, { backgroundColor: '#FF9500' }]}>
            <Ionicons name="business" size={24} color={theme.colors.card} />
          </View>
          <View style={styles.cardDetails}>
            <Text style={styles.cardName}>Bank of America</Text>
            <Text style={styles.cardNumber}>Checking •••• 9921</Text>
          </View>
        </Card>

        <TouchableOpacity style={styles.addCardButton}>
          <Ionicons name="add" size={24} color={theme.colors.primary} />
          <Text style={styles.addCardText}>Add New Payment Method</Text>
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
  balanceContainer: {
    alignItems: 'center',
    marginVertical: theme.spacing.xl,
  },
  balanceLabel: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
    marginBottom: theme.spacing.s,
  },
  balanceAmount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  balanceCurrency: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.primary,
    fontWeight: '500',
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.xl,
  },
  actionButton: {
    flex: 0.48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.m,
    ...theme.shadows.soft,
  },
  actionButtonOutline: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  actionText: {
    fontSize: theme.typography.sizes.body,
    fontWeight: '600',
    marginLeft: theme.spacing.s,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.h3,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.m,
  },
  cardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.m,
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: '#0A3D91',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.m,
  },
  cardDetails: {
    flex: 1,
  },
  cardName: {
    fontSize: theme.typography.sizes.body,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  cardNumber: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.textLight,
  },
  addCardButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.m,
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.m,
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderStyle: 'dashed',
    marginTop: theme.spacing.s,
  },
  addCardText: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.primary,
    fontWeight: '600',
    marginLeft: theme.spacing.xs,
  },
});
