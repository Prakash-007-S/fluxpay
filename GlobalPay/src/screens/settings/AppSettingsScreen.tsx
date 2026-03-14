import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { theme } from '../../theme';
import { Header, Card } from '../../components';
import { Ionicons } from '@expo/vector-icons';

export const AppSettingsScreen: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [dataSaver, setDataSaver] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <Header title="App Settings" showBack />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Appearance</Text>
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Dark Mode</Text>
              <Text style={styles.rowDesc}>Experimental theme support</Text>
            </View>
            <Switch 
              value={darkMode} 
              onValueChange={setDarkMode}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
            />
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Data Usage</Text>
        <Card style={styles.card}>
          <View style={styles.row}>
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Data Saver</Text>
              <Text style={styles.rowDesc}>Optimize images for slower networks</Text>
            </View>
            <Switch 
              value={dataSaver} 
              onValueChange={setDataSaver}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
            />
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Account</Text>
        <Card style={styles.card}>
          <TouchableOpacity style={styles.row}>
            <View style={styles.rowText}>
              <Text style={styles.rowTitle}>Data Export</Text>
              <Text style={styles.rowDesc}>Download your transaction history</Text>
            </View>
            <Ionicons name="download-outline" size={20} color={theme.colors.primary} />
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.row}>
            <View style={styles.rowText}>
              <Text style={[styles.rowTitle, { color: theme.colors.error }]}>Delete Account</Text>
              <Text style={styles.rowDesc}>Permanently remove all data</Text>
            </View>
            <Ionicons name="trash-outline" size={20} color={theme.colors.error} />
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
