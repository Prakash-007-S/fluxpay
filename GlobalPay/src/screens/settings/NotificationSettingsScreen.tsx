import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Switch } from 'react-native';
import { theme } from '../../theme';
import { Header, Card } from '../../components';

export const NotificationSettingsScreen: React.FC = () => {
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(true);
  const [transactions, setTransactions] = useState(true);
  const [marketing, setMarketing] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Notifications" showBack />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>App Notifications</Text>
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Push Notifications</Text>
              <Text style={styles.rowDesc}>Receive alerts on your device</Text>
            </View>
            <Switch 
              value={push} 
              onValueChange={setPush}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
            />
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Email Notifications</Text>
              <Text style={styles.rowDesc}>Receive updates via email</Text>
            </View>
            <Switch 
              value={email} 
              onValueChange={setEmail}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
            />
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Transactional Alerts</Text>
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Payments Received</Text>
              <Text style={styles.rowDesc}>When someone sends you money</Text>
            </View>
            <Switch 
              value={transactions} 
              onValueChange={setTransactions}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
            />
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Marketing</Text>
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Offers & Promotions</Text>
              <Text style={styles.rowDesc}>New features and discounts</Text>
            </View>
            <Switch 
              value={marketing} 
              onValueChange={setMarketing}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
            />
          </View>
        </Card>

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
  sectionTitle: {
    fontSize: theme.typography.sizes.body,
    fontWeight: 'bold',
    color: theme.colors.textLight,
    marginTop: theme.spacing.l,
    marginBottom: theme.spacing.s,
    marginLeft: 4,
  },
  card: {
    padding: theme.spacing.s,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.m,
    paddingHorizontal: theme.spacing.s,
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: theme.typography.sizes.body,
    fontWeight: '600',
    color: theme.colors.text,
  },
  rowDesc: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.textLight,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginHorizontal: theme.spacing.s,
  },
});
