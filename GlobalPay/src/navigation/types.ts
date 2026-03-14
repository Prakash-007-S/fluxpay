export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  LoginPhone: { email: string; country: string };
  LoginBankDetails: { email: string; country: string; phone: string };
  Signup: undefined;
  OTP: { phone: string };
};

export type MainTabParamList = {
  Dashboard: undefined;
  Payments: undefined;
  QR: undefined;
  NFC: undefined;
  Wallet: undefined;
  Transactions: undefined;
  Settings: undefined;
};

export type DashboardStackParamList = {
  Home: undefined;
  WalletBalance: undefined;
  AddMoney: undefined;
  WithdrawMoney: undefined;
  ProfileQR: undefined;
  Recharge: undefined;
  BankTransfer: undefined;
  MobileTransfer: undefined;
  RechargeServices: undefined;
};

export type PaymentsStackParamList = {
  SendMoney: undefined;
  EnterAmount: { 
    receiverId?: string; 
    name?: string; 
    phone?: string;
    senderCountry?: string;
    receiverCountry?: string;
    currency?: string 
  };
  CurrencyConversion: { amount: string; fromCurrency: string; toCurrency: string };
  PaymentConfirmation: { amount: string; receiver: any; convertedAmount?: string; fromCurrency?: string; toCurrency?: string };
  PinEntry: { 
    onSuccess: () => void; 
    amount?: string; 
    receiverName?: string;
    currency?: string;
    title?: string;
  };
  PaymentSuccess: { transactionId: string; amount: string; receiverName: string; toCurrency?: string };
};

export type QRStackParamList = {
  Scanner: undefined;
  Generator: undefined;
  PaymentDetails: { qrData: any };
  PinEntry: { 
    onSuccess: () => void; 
    amount?: string; 
    receiverName?: string;
    currency?: string;
    title?: string;
  };
};

export type NFCStackParamList = {
  Tap: undefined;
  NearbyDevice: undefined;
  PaymentConfirmation: { nfcData: any };
  PinEntry: { 
    onSuccess: () => void; 
    amount?: string; 
    receiverName?: string;
    currency?: string;
    title?: string;
  };
};

export type TransactionsStackParamList = {
  History: undefined;
  Details: { transactionId: string };
};

export type WalletStackParamList = {
  PinEntry: { 
    onSuccess?: () => void; 
    nextScreen?: keyof WalletStackParamList;
    title?: string;
  };
  Analytics: undefined;
  SpendingChart: undefined;
};

export type SettingsStackParamList = {
  Profile: undefined;
  Security: undefined;
  Notifications: undefined;
  LinkedAccounts: undefined;
  HelpSupport: undefined;
  AppSettings: undefined;
};
