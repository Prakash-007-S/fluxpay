import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { theme } from '../../theme';
import { Header, Card } from '../../components';
import { Ionicons } from '@expo/vector-icons';

export const SecuritySettingsScreen: React.FC = () => {
  const [faceId, setFaceId] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Security Settings" showBack />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Biometrics</Text>
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="finger-print-outline" size={24} color={theme.colors.primary} />
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Face ID / Touch ID</Text>
                <Text style={styles.rowDesc}>Use biometrics for login</Text>
              </View>
            </View>
            <Switch 
              value={faceId} 
              onValueChange={setFaceId}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
            />
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Authentication</Text>
        <Card style={styles.card}>
          <TouchableOpacity style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="key-outline" size={24} color={theme.colors.primary} />
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Change Password</Text>
                <Text style={styles.rowDesc}>Last updated 3 months ago</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.textLight} />
          </TouchableOpacity>
          <View style={styles.divider} />
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="shield-outline" size={24} color={theme.colors.primary} />
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>2-Factor Authentication</Text>
                <Text style={styles.rowDesc}>Secure your account with 2FA</Text>
              </View>
            </View>
            <Switch 
              value={twoFactor} 
              onValueChange={setTwoFactor}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
            />
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Device Security</Text>
        <Card style={styles.card}>
          <TouchableOpacity style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons name="phone-portrait-outline" size={24} color={theme.colors.primary} />
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>Trusted Devices</Text>
                <Text style={styles.rowDesc}>Manage devices logged in</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.textLight} />
          </TouchableOpacity>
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
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rowText: {
    marginLeft: theme.spacing.m,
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
