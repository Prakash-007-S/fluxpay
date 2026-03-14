import React, { useEffect, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  Animated, 
  Easing,
  Platform
} from 'react-native';
import { theme } from '../../theme';
import { Button, Card } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { PaymentsStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';

type PaymentSuccessScreenNavigationProp = NativeStackNavigationProp<PaymentsStackParamList, 'PaymentSuccess'>;
type PaymentSuccessScreenRouteProp = RouteProp<PaymentsStackParamList, 'PaymentSuccess'>;

interface Props {
  navigation: PaymentSuccessScreenNavigationProp;
  route: PaymentSuccessScreenRouteProp;
}

export const PaymentSuccessScreen: React.FC<Props> = ({ navigation, route }) => {
  const { transactionId, amount, receiverName, toCurrency = 'INR' } = route.params;
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  const SYMBOLS: Record<string, string> = { 'RUB': '₽', 'INR': '₹', 'USD': '$', 'EUR': '€' };

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 6,
        useNativeDriver: true,
      }),
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.back(1.5)),
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      })
    ]).start();
  }, []);

  const rotation = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['-180deg', '0deg']
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        
        <View style={styles.animationContainer}>
          <Animated.View style={[
            styles.circleBg, 
            { transform: [{ scale: scaleAnim }], opacity: opacityAnim }
          ]} />
          <Animated.View style={[
            styles.iconContainer, 
            { transform: [{ scale: scaleAnim }, { rotate: rotation }] }
          ]}>
            <Ionicons name="checkmark" size={60} color="#fff" />
          </Animated.View>
        </View>

        <Animated.View style={{ opacity: opacityAnim, alignItems: 'center' }}>
          <Text style={styles.title}>Transfer Successful!</Text>
          <Text style={styles.subtitle}>Money is on its way to {receiverName}</Text>

          <Card style={styles.receiptCard}>
            <Text style={styles.amountText}>{SYMBOLS[toCurrency]}{parseFloat(amount).toFixed(2)}</Text>
            <View style={styles.divider} />
            
            <View style={styles.row}>
              <Text style={styles.label}>Transaction ID</Text>
              <Text style={styles.value}>{transactionId}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Recipient Name</Text>
              <Text style={styles.value}>{receiverName}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Status</Text>
              <View style={styles.statusBadge}>
                <View style={styles.statusDot} />
                <Text style={styles.statusValue}>Completed</Text>
              </View>
            </View>
          </Card>
        </Animated.View>

      </View>

      <View style={styles.footer}>
        <Button 
          title="Done"
          onPress={() => {
            navigation.getParent()?.navigate('Dashboard' as any);
          }}
          style={styles.doneButton}
        />
        <Button 
          title="Share Receipt"
          variant="outline"
          onPress={() => {}}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    padding: 24,
    paddingTop: 60,
  },
  animationContainer: {
    height: 180,
    width: 180,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  circleBg: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: theme.colors.success + '15',
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: theme.colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.colors.success,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.textLight,
    textAlign: 'center',
    marginBottom: 40,
  },
  receiptCard: {
    width: '100%',
    padding: 24,
    alignItems: 'center',
  },
  amountText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 24,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#F3F4F6',
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  label: {
    color: theme.colors.textLight,
    fontSize: 14,
    fontWeight: '500',
  },
  value: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '700',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.success + '15',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.success,
    marginRight: 6,
  },
  statusValue: {
    color: theme.colors.success,
    fontSize: 12,
    fontWeight: 'bold',
  },
  footer: {
    padding: 24,
    marginBottom: 20,
  },
  doneButton: {
    marginBottom: 12,
  },
});
