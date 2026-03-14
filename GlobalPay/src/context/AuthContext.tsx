import React, { createContext, useContext, useState, useEffect } from 'react';
import { Platform } from 'react-native';
import * as db from '../services/database';
import { User, Transaction } from '../services/dbTypes';

interface AuthContextType {
  user: User | null;
  balance: number;
  transactions: Transaction[];
  isLoading: boolean;
  login: (email: string, name: string) => void;
  logout: () => void;
  updateBalance: (delta: number) => void;
  addTransaction: (transaction: Transaction) => void;
  updateProfileImage: (uri: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', name: 'Zomato Order', amount: '-₹540.00', date: 'Today, 09:41 AM', icon: 'fast-food', type: 'expense' },
  { id: '2', name: 'Sanjay G', amount: '+₹5000.00', date: 'Yesterday', icon: 'person', type: 'income' },
  { id: '3', name: 'Reliance Digital', amount: '-₹1599.00', date: 'Mar 10, 2026', icon: 'basket', type: 'expense' },
  { id: '4', name: 'Jio Mobile Recharge', amount: '-₹199.00', date: 'Mar 08, 2026', icon: 'flash', type: 'expense' },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [balance, setBalance] = useState(10000.00);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [isLoading, setIsLoading] = useState(true);

  // Restore user and data from database on mount
  useEffect(() => {
    const restoreData = async () => {
      try {
        await db.initDb();
        
        const [storedUser, storedTransactions, storedBalance] = await Promise.all([
          db.getUser(),
          db.getTransactions(),
          db.getSetting('balance')
        ]);

        if (storedUser) {
          setUser(storedUser);
        }
        
        if (storedTransactions && storedTransactions.length > 0) {
          setTransactions(storedTransactions);
        }

        if (storedBalance) {
          setBalance(parseFloat(storedBalance));
        }

      } catch (e) {
        console.warn('Failed to restore data from DB:', e);
      } finally {
        setIsLoading(false);
      }
    };
    restoreData();
  }, []);

  const login = async (email: string, name: string) => {
    const newUser: User = {
      id: 'user_123',
      name: name,
      email: email,
      phone: '+7 900 123 4567',
      upiId: email.split('@')[0] + '@oksbi',
    };
    setUser(newUser);
    await db.saveUser(newUser);
  };

  const logout = async () => {
    setUser(null);
    setTransactions(INITIAL_TRANSACTIONS);
    setBalance(4250.00);
    await Promise.all([
      db.clearUser(),
      db.clearTransactions(),
      db.saveSetting('balance', '4250.00')
    ]);
  };

  const updateBalance = async (delta: number) => {
    setBalance(prev => {
      const newBalance = prev + delta;
      db.saveSetting('balance', newBalance.toString());
      return newBalance;
    });
  };

  const addTransaction = async (transaction: Transaction) => {
    setTransactions(prev => [transaction, ...prev]);
    await db.saveTransaction(transaction);
  };

  const updateProfileImage = async (uri: string) => {
    if (user) {
      const updatedUser = { ...user, profileImage: uri };
      setUser(updatedUser);
      await db.saveUser(updatedUser);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      balance, 
      transactions, 
      isLoading, 
      login, 
      logout, 
      updateBalance, 
      addTransaction,
      updateProfileImage 
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
