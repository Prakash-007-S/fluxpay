import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { theme } from '../../theme';
import { Header, Card } from '../../components';
import { Ionicons } from '@expo/vector-icons';

export const HelpSupportScreen: React.FC = () => {
  const categories = [
    { icon: 'book-outline', title: 'Help Center', desc: 'Read guides and FAQs' },
    { icon: 'chatbubbles-outline', title: 'Live Chat', desc: 'Speak with an agent' },
    { icon: 'mail-outline', title: 'Email Support', desc: 'Send us a message' },
    { icon: 'call-outline', title: 'Call Us', desc: 'Available 24/7' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Help & Support" showBack />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={theme.colors.textLight} />
          <TextInput 
            placeholder="Search for help" 
            style={styles.searchInput}
            placeholderTextColor={theme.colors.textLight}
          />
        </View>

        <Text style={styles.sectionTitle}>Support Categories</Text>
        <View style={styles.grid}>
          {categories.map((cat, index) => (
            <TouchableOpacity key={index} style={styles.categoryItem}>
              <Card style={styles.categoryCard}>
                <Ionicons name={cat.icon as any} size={32} color={theme.colors.primary} />
                <Text style={styles.categoryTitle}>{cat.title}</Text>
                <Text style={styles.categoryDesc}>{cat.desc}</Text>
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        <Card style={styles.faqCard}>
          {['How do I verify my identity?', 'What are the transfer limits?', 'How to link a bank account?'].map((q, i) => (
            <TouchableOpacity key={i} style={styles.faqRow}>
              <Text style={styles.faqText}>{q}</Text>
              <Ionicons name="chevron-forward" size={16} color={theme.colors.textLight} />
            </TouchableOpacity>
          ))}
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    paddingHorizontal: theme.spacing.m,
    height: 48,
    borderRadius: theme.borderRadius.m,
    marginBottom: theme.spacing.l,
    ...theme.shadows.soft,
  },
  searchInput: {
    marginLeft: theme.spacing.s,
    flex: 1,
    color: theme.colors.text,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.h3,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.m,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.m,
    marginBottom: theme.spacing.xl,
  },
  categoryItem: {
    width: '47%',
  },
  categoryCard: {
    alignItems: 'center',
    padding: theme.spacing.m,
    height: 140,
    justifyContent: 'center',
  },
  categoryTitle: {
    fontSize: theme.typography.sizes.body,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginTop: theme.spacing.s,
  },
  categoryDesc: {
    fontSize: 10,
    color: theme.colors.textLight,
    textAlign: 'center',
    marginTop: 2,
  },
  faqCard: {
    padding: theme.spacing.s,
  },
  faqRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.m,
    paddingHorizontal: theme.spacing.s,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  faqText: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.text,
  },
});
