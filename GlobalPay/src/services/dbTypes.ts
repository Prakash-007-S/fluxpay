export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  profileImage?: string;
  upiId?: string;
}

export interface Transaction {
  id: string;
  name: string;
  amount: string;
  date: string;
  icon: string;
  type: 'income' | 'expense';
  toCurrency?: string;
  convertedAmount?: string;
}
