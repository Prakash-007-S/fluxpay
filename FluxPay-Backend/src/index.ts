import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import authRoutes from './routes/auth.routes.js';
import transactionRoutes from './routes/transaction.routes.js';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/transactions', transactionRoutes);

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'FluxPay Backend is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 FluxPay Backend running on http://localhost:${PORT}`);
});

export { prisma };
