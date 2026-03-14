import { User, Transaction } from './dbTypes';

export * from './dbTypes';

// Web storage helpers
const webStorage = {
  get: (key: string) => {
    try {
      const val = localStorage.getItem(`db_${key}`);
      return val ? JSON.parse(val) : null;
    } catch {
      return null;
    }
  },
  set: (key: string, val: any) => {
    try {
      localStorage.setItem(`db_${key}`, JSON.stringify(val));
    } catch (e) {
      console.error('Web storage error:', e);
    }
  }
};

export const initDb = async () => {
  console.log('Web storage initialized');
  return Promise.resolve();
};

export const saveUser = async (user: User) => {
  webStorage.set('user', user);
};

export const getUser = async (): Promise<User | null> => {
  return Promise.resolve(webStorage.get('user'));
};

export const clearUser = async () => {
  localStorage.removeItem('db_user');
};

export const saveTransaction = async (tx: Transaction) => {
  const txs = webStorage.get('transactions') || [];
  const index = txs.findIndex((t: any) => t.id === tx.id);
  if (index >= 0) txs[index] = tx;
  else txs.unshift(tx);
  webStorage.set('transactions', txs);
};

export const getTransactions = async (): Promise<Transaction[]> => {
  return Promise.resolve(webStorage.get('transactions') || []);
};

export const clearTransactions = async () => {
  localStorage.removeItem('db_transactions');
};

export const saveSetting = async (key: string, value: string) => {
  webStorage.set(`setting_${key}`, value);
};

export const getSetting = async (key: string): Promise<string | null> => {
  return Promise.resolve(webStorage.get(`setting_${key}`));
};
