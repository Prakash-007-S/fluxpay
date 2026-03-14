import * as SQLite from 'expo-sqlite';
import { User, Transaction } from './dbTypes';

export * from './dbTypes';

const DATABASE_NAME = 'fluxpay.db';

let nativeDb: SQLite.SQLiteDatabase | null = null;

const getNativeDb = async (): Promise<SQLite.SQLiteDatabase> => {
  if (!nativeDb) {
    nativeDb = await SQLite.openDatabaseAsync(DATABASE_NAME);
  }
  return nativeDb;
};

export const initDb = async () => {
  const db = await getNativeDb();
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      profileImage TEXT,
      upiId TEXT
    );
    CREATE TABLE IF NOT EXISTS transactions (
      id TEXT PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      amount TEXT NOT NULL,
      date TEXT NOT NULL,
      icon TEXT NOT NULL,
      type TEXT NOT NULL,
      toCurrency TEXT,
      convertedAmount TEXT
    );
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY NOT NULL,
      value TEXT NOT NULL
    );
  `);
  console.log('Native database initialized');
};

export const saveUser = async (user: User) => {
  const db = await getNativeDb();
  await db.runAsync(
    'INSERT OR REPLACE INTO users (id, name, email, phone, profileImage, upiId) VALUES (?, ?, ?, ?, ?, ?)',
    [user.id, user.name, user.email, user.phone, user.profileImage || null, user.upiId || null]
  );
};

export const getUser = async (): Promise<User | null> => {
  const db = await getNativeDb();
  return await db.getFirstAsync<User>('SELECT * FROM users LIMIT 1');
};

export const clearUser = async () => {
  const db = await getNativeDb();
  await db.runAsync('DELETE FROM users');
};

export const saveTransaction = async (tx: Transaction) => {
  const db = await getNativeDb();
  await db.runAsync(
    'INSERT OR REPLACE INTO transactions (id, name, amount, date, icon, type, toCurrency, convertedAmount) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    [tx.id, tx.name, tx.amount, tx.date, tx.icon, tx.type, tx.toCurrency || null, tx.convertedAmount || null]
  );
};

export const getTransactions = async (): Promise<Transaction[]> => {
  const db = await getNativeDb();
  return await db.getAllAsync<Transaction>('SELECT * FROM transactions ORDER BY date DESC');
};

export const clearTransactions = async () => {
  const db = await getNativeDb();
  await db.runAsync('DELETE FROM transactions');
};

export const saveSetting = async (key: string, value: string) => {
  const db = await getNativeDb();
  await db.runAsync('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', [key, value]);
};

export const getSetting = async (key: string): Promise<string | null> => {
  const db = await getNativeDb();
  const result = await db.getFirstAsync<{ value: string }>('SELECT value FROM settings WHERE key = ?', [key]);
  return result?.value || null;
};
