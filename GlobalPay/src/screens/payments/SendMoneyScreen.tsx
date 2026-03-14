import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  SafeAreaView, 
  TextInput,
  Platform,
  KeyboardAvoidingView,
  Animated,
  Dimensions,
  Image,
  ActivityIndicator
} from 'react-native';
import { theme } from '../../theme';
import { Header, Card, Button } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PaymentsStackParamList } from '../../navigation/types';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';

type SendMoneyScreenNavigationProp = NativeStackNavigationProp<PaymentsStackParamList, 'SendMoney'>;

interface Props {
  navigation: SendMoneyScreenNavigationProp;
}

const { width } = Dimensions.get('window');

const COUNTRIES = [
  { id: 'in', name: 'India', code: 'INR', flag: '🇮🇳', rate: 1 },
  { id: 'us', name: 'USA', code: 'USD', flag: '🇺🇸', rate: 83.12 },
  { id: 'ae', name: 'UAE', code: 'AED', flag: '🇦🇪', rate: 22.64 },
  { id: 'gb', name: 'UK', code: 'GBP', flag: '🇬🇧', rate: 105.45 },
  { id: 'ru', name: 'Russia', code: 'RUB', flag: '🇷🇺', rate: 0.91 },
];

const SIMULATED_RECEIVERS: Record<string, { name: string, photo: string, upiId: string }> = {
  '9876543210': { name: 'Sanjay G', photo: 'https://i.pravatar.cc/150?u=sanjay', upiId: 'sanjay@fluxpay' },
  '9000000000': { name: 'Alex Johnson', photo: 'https://i.pravatar.cc/150?u=alex', upiId: 'alex.j@fluxpay' },
  '9111111111': { name: 'Rahul Kumar', photo: 'https://i.pravatar.cc/150?u=rahul', upiId: 'rahul.k@fluxpay' },
};

export const SendMoneyScreen: React.FC<Props> = ({ navigation }) => {
  const { balance, updateBalance, addTransaction } = useAuth();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [receiver, setReceiver] = useState<any>(null);
  const [isSearching, setIsSearching] = useState(false);
  
  const [senderCountry, setSenderCountry] = useState(COUNTRIES[1]); // Default USA (USD)
  const [receiverCountry, setReceiverCountry] = useState(COUNTRIES[0]); // Default India (INR)
  const [showPicker, setShowPicker] = useState(false);
  const [pickingFor, setPickingFor] = useState<'sender' | 'receiver'>('sender');

  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const successScale = useRef(new Animated.Value(0)).current;

  const transitionTo = (nextStep: number) => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => {
      setStep(nextStep);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    });
  };

  const handleLookup = () => {
    if (phone.length < 10) return;
    setIsSearching(true);
    setTimeout(() => {
      const found = SIMULATED_RECEIVERS[phone] || { 
        name: 'New Receiver', 
        photo: `https://i.pravatar.cc/150?u=${phone}`,
        upiId: `${phone}@fluxpay` 
      };
      setReceiver(found);
      setIsSearching(false);
      transitionTo(2);
    }, 1200);
  };

  const handleConfirmOrder = () => {
    transitionTo(3);
  };

  const handleProcessPayment = () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) return;
    if (numAmount * senderCountry.rate > balance) {
      alert('Insufficient balance');
      return;
    }

    // Navigate to PIN entry screen instead of direct payment
    navigation.navigate('PinEntry', {
      amount: amount,
      receiverName: receiver.name,
      currency: senderCountry.code,
      onSuccess: () => {
        setIsProcessing(true);
        // Simulate API delay after PIN success
        setTimeout(() => {
          const convertedValue = (numAmount * (senderCountry.rate / receiverCountry.rate)).toFixed(2);
          const totalDeduction = numAmount * senderCountry.rate;
          
          updateBalance(-totalDeduction);
          const mockTxId = `TX${Date.now()}`;
          addTransaction({
            id: mockTxId,
            name: receiver.name,
            amount: `-₹${totalDeduction.toFixed(2)}`, // Using INR as base for display if needed, or keeping it dynamic
            date: 'Just now',
            type: 'expense',
            icon: 'send',
            convertedAmount: `${convertedValue} ${receiverCountry.code}`,
            toCurrency: receiverCountry.code
          });

          setIsProcessing(false);
          setStep(4);
          Animated.spring(successScale, {
            toValue: 1,
            friction: 4,
            useNativeDriver: true,
          }).start();
        }, 1500);
      }
    });
  };

  const renderStep1 = () => (
    <View style={styles.stepContainer}>
      <Text style={styles.sectionTitle}>Enter Receiver's Mobile</Text>
      <Card style={styles.inputCard}>
        <View style={styles.inputField}>
          <Ionicons name="call-outline" size={20} color={theme.colors.primary} />
          <TextInput
            style={styles.textInput}
            placeholder="Mobile Number"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            maxLength={10}
          />
        </View>
      </Card>
      <Button 
        title={isSearching ? "" : "Lookup Receiver"} 
        onPress={handleLookup}
        disabled={phone.length < 10 || isSearching}
        isLoading={isSearching}
      />
    </View>
  );

  const renderStep2 = () => (
    <View style={styles.stepContainer}>
      <View style={styles.receiverHeader}>
        <Image source={{ uri: receiver?.photo }} style={styles.receiverPhoto} />
        <Text style={styles.receiverName}>{receiver?.name}</Text>
        <Text style={styles.receiverId}>{receiver?.upiId}</Text>
      </View>

      <Text style={styles.sectionTitle}>Transfer Route</Text>
      <View style={styles.routeContainer}>
        <TouchableOpacity style={styles.countrySlot} onPress={() => { setPickingFor('sender'); setShowPicker(true); }}>
          <Text style={styles.slotLabel}>From</Text>
          <Text style={styles.flag}>{senderCountry.flag}</Text>
          <Text style={styles.countryName}>{senderCountry.name}</Text>
          <Text style={styles.currencyCode}>{senderCountry.code}</Text>
        </TouchableOpacity>

        <View style={styles.routeArrow}>
          <Ionicons name="swap-horizontal" size={24} color={theme.colors.primary} />
        </View>

        <TouchableOpacity style={styles.countrySlot} onPress={() => { setPickingFor('receiver'); setShowPicker(true); }}>
          <Text style={styles.slotLabel}>To</Text>
          <Text style={styles.flag}>{receiverCountry.flag}</Text>
          <Text style={styles.countryName}>{receiverCountry.name}</Text>
          <Text style={styles.currencyCode}>{receiverCountry.code}</Text>
        </TouchableOpacity>
      </View>

      <Button title="Confirm Step" onPress={handleConfirmOrder} />
      <TouchableOpacity onPress={() => transitionTo(1)} style={styles.backLink}>
        <Text style={styles.backLinkText}>Change Receiver</Text>
      </TouchableOpacity>
    </View>
  );

  const renderStep3 = () => {
    const convertedAmount = amount ? (parseFloat(amount) * (senderCountry.rate / receiverCountry.rate)).toFixed(2) : '0.00';
    return (
      <View style={styles.stepContainer}>
        <View style={styles.amountHeader}>
          <Text style={styles.amountLabel}>Send Amount ({senderCountry.code})</Text>
          <TextInput
            style={styles.amountInput}
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
            autoFocus
            placeholder="0.00"
          />
        </View>

        <Card style={styles.conversionCard}>
          <View style={styles.conversionRow}>
            <Text style={styles.conversionLabel}>Receiver Gets</Text>
            <Text style={styles.conversionValue}>{convertedAmount} {receiverCountry.code}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.conversionRow}>
            <Text style={styles.conversionLabel}>Exchange Rate</Text>
            <Text style={styles.rateText}>1 {senderCountry.code} ≈ {(senderCountry.rate / receiverCountry.rate).toFixed(4)} {receiverCountry.code}</Text>
          </View>
        </Card>

        <Button 
          title={isProcessing ? "" : `Pay ${amount || '0'} ${senderCountry.code}`} 
          onPress={handleProcessPayment} 
          disabled={!amount || isProcessing}
          isLoading={isProcessing}
        />
        <TouchableOpacity onPress={() => transitionTo(2)} style={styles.backLink}>
          <Text style={styles.backLinkText}>Change Conversion</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderStep4 = () => (
    <View style={styles.successContainer}>
      <Animated.View style={[styles.successIconCircle, { transform: [{ scale: successScale }] }]}>
        <Ionicons name="checkmark-circle" size={100} color={theme.colors.success} />
      </Animated.View>
      <Text style={styles.successTitle}>Transfer Successful!</Text>
      <Text style={styles.successSubtitle}>
        You sent {amount} {senderCountry.code} to {receiver?.name}
      </Text>
      <Card style={styles.receiptCard}>
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Transaction ID</Text>
          <Text style={styles.receiptValue}>#FLX{Date.now().toString().slice(-8)}</Text>
        </View>
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Receiver Got</Text>
          <Text style={styles.receiptValue}>{(parseFloat(amount) * (senderCountry.rate / receiverCountry.rate)).toFixed(2)} {receiverCountry.code}</Text>
        </View>
      </Card>
      <Button title="Back to Dashboard" onPress={() => navigation.getParent()?.navigate('Dashboard')} />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header title="Send Money" showBack onBackPress={() => step > 1 && step < 4 ? transitionTo(step - 1) : navigation.goBack()} />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          <ScrollView contentContainerStyle={styles.scrollInner} showsVerticalScrollIndicator={false}>
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
            {step === 4 && renderStep4()}
          </ScrollView>
        </Animated.View>

        {showPicker && (
          <View style={styles.pickerOverlay}>
            <TouchableOpacity style={styles.pickerCloseArea} onPress={() => setShowPicker(false)} />
            <Card style={styles.pickerPopup}>
              <Text style={styles.pickerTitle}>Select Country</Text>
              {COUNTRIES.map(c => (
                <TouchableOpacity 
                  key={c.id} 
                  style={styles.countryOption}
                  onPress={() => {
                    if (pickingFor === 'sender') setSenderCountry(c);
                    else setReceiverCountry(c);
                    setShowPicker(false);
                  }}
                >
                  <Text style={styles.flagSmall}>{c.flag}</Text>
                  <Text style={styles.countryOptionName}>{c.name}</Text>
                  <Text style={styles.countryOptionCode}>{c.code}</Text>
                </TouchableOpacity>
              ))}
            </Card>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
  },
  scrollInner: {
    padding: 20,
    flexGrow: 1,
  },
  stepContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 20,
    marginTop: 10,
  },
  inputCard: {
    padding: 16,
    marginBottom: 30,
  },
  inputField: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingBottom: 8,
  },
  textInput: {
    flex: 1,
    fontSize: 18,
    marginLeft: 12,
    color: theme.colors.text,
    ...Platform.select({
      web: {
        outlineStyle: 'none',
        borderStyle: 'none',
      }
    } as any),
  },
  receiverHeader: {
    alignItems: 'center',
    marginBottom: 40,
  },
  receiverPhoto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: theme.colors.primary,
  },
  receiverName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  receiverId: {
    fontSize: 14,
    color: theme.colors.textLight,
    marginTop: 4,
  },
  routeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  countrySlot: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 20,
    alignItems: 'center',
    ...Platform.select({
      ios: theme.shadows.soft,
      android: { elevation: 3 },
      web: { boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }
    } as any),
  },
  slotLabel: {
    fontSize: 10,
    color: theme.colors.textLight,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  flag: {
    fontSize: 40,
    marginBottom: 8,
  },
  countryName: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.text,
  },
  currencyCode: {
    fontSize: 12,
    color: theme.colors.primary,
    fontWeight: '800',
    marginTop: 4,
  },
  routeArrow: {
    paddingHorizontal: 15,
  },
  amountHeader: {
    alignItems: 'center',
    marginVertical: 40,
  },
  amountLabel: {
    fontSize: 14,
    color: theme.colors.textLight,
    fontWeight: '600',
    marginBottom: 12,
  },
  amountInput: {
    fontSize: 48,
    fontWeight: 'bold',
    color: theme.colors.text,
    textAlign: 'center',
    ...Platform.select({
      web: {
        outlineStyle: 'none',
        borderStyle: 'none',
      }
    } as any),
  },
  conversionCard: {
    padding: 20,
    marginBottom: 40,
  },
  conversionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  conversionLabel: {
    fontSize: 15,
    color: theme.colors.textLight,
  },
  conversionValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
  },
  rateText: {
    fontSize: 14,
    color: theme.colors.primary,
    fontWeight: '600',
  },
  backLink: {
    alignItems: 'center',
    marginTop: 20,
    padding: 10,
  },
  backLinkText: {
    color: theme.colors.textLight,
    fontSize: 14,
    fontWeight: '600',
  },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 60,
  },
  successIconCircle: {
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 16,
    color: theme.colors.textLight,
    textAlign: 'center',
    marginBottom: 40,
  },
  receiptCard: {
    width: '100%',
    padding: 20,
    marginBottom: 40,
    backgroundColor: '#F9FAFB',
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  receiptLabel: {
    fontSize: 14,
    color: theme.colors.textLight,
  },
  receiptValue: {
    fontSize: 14,
    fontWeight: '700',
    color: theme.colors.text,
  },
  pickerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
    zIndex: 100,
  },
  pickerCloseArea: {
    flex: 1,
  },
  pickerPopup: {
    padding: 20,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    paddingBottom: 40,
  },
  pickerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  countryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  flagSmall: {
    fontSize: 28,
    marginRight: 15,
  },
  countryOptionName: {
    flex: 1,
    fontSize: 16,
    color: theme.colors.text,
  },
  countryOptionCode: {
    fontSize: 14,
    color: theme.colors.textLight,
    fontWeight: 'bold',
  },
});
