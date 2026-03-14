import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, Dimensions } from 'react-native';
import { theme } from '../../theme';
import { Header, Card } from '../../components';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Rect, Circle, Line } from 'react-native-svg';

const { width } = Dimensions.get('window');

export const SpendingChartScreen: React.FC = () => {
  // Mock data for a simple bar chart
  const data = [40, 65, 30, 85, 45, 60, 75];
  const chartHeight = 200;
  const barWidth = 30;
  const gap = (width - theme.spacing.xl * 2 - barWidth * 7) / 6;

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Spending Insights" showBack />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        <Card style={styles.chartCard}>
          <Text style={styles.chartTitle}>Weekly Overview</Text>
          <View style={styles.chartContainer}>
            <Svg height={chartHeight} width={width - theme.spacing.xl * 2}>
              {data.map((val, i) => (
                <Rect
                  key={i}
                  x={i * (barWidth + gap)}
                  y={chartHeight - (val / 100) * chartHeight}
                  width={barWidth}
                  height={(val / 100) * chartHeight}
                  fill={i === 3 ? theme.colors.primary : theme.colors.secondary}
                  rx={8}
                />
              ))}
            </Svg>
          </View>
          <View style={styles.labelsContainer}>
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
              <Text key={i} style={styles.label}>{day}</Text>
            ))}
          </View>
        </Card>

        <View style={styles.insightBox}>
          <View style={styles.insightHeader}>
            <Ionicons name="bulb-outline" size={24} color={theme.colors.primary} />
            <Text style={styles.insightTitle}>Spending Insight</Text>
          </View>
          <Text style={styles.insightText}>
            You spent most on Thursday this week ($240.00). Consider setting a daily budget to save more.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Monthly Comparison</Text>
        
        <Card style={styles.compareCard}>
          <View style={styles.compareRow}>
            <View>
              <Text style={styles.compareMonth}>February</Text>
              <Text style={styles.compareAmount}>$4,200.00</Text>
            </View>
            <View style={styles.barBackground}>
              <View style={[styles.barFill, { width: '80%', backgroundColor: theme.colors.textLight }]} />
            </View>
          </View>

          <View style={styles.compareRow}>
            <View>
              <Text style={styles.compareMonth}>March</Text>
              <Text style={styles.compareAmount}>$4,850.00</Text>
            </View>
            <View style={styles.barBackground}>
              <View style={[styles.barFill, { width: '95%', backgroundColor: theme.colors.primary }]} />
            </View>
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
  chartCard: {
    padding: theme.spacing.l,
    marginBottom: theme.spacing.l,
  },
  chartTitle: {
    fontSize: theme.typography.sizes.body,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.l,
  },
  chartContainer: {
    height: 200,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  labelsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
    marginTop: theme.spacing.s,
  },
  label: {
    fontSize: 12,
    color: theme.colors.textLight,
    width: 30,
    textAlign: 'center',
  },
  insightBox: {
    backgroundColor: theme.colors.card,
    padding: theme.spacing.l,
    borderRadius: theme.borderRadius.l,
    marginBottom: theme.spacing.xl,
    ...theme.shadows.soft,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.s,
  },
  insightTitle: {
    fontSize: theme.typography.sizes.body,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginLeft: theme.spacing.s,
  },
  insightText: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.h3,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.m,
  },
  compareCard: {
    padding: theme.spacing.l,
  },
  compareRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.l,
  },
  compareMonth: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.textLight,
  },
  compareAmount: {
    fontSize: theme.typography.sizes.body,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  barBackground: {
    height: 12,
    width: 150,
    backgroundColor: theme.colors.background,
    borderRadius: 6,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 6,
  },
});
