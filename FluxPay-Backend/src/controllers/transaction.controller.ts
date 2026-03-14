import type { Request, Response } from 'express';
import { prisma } from '../index';

export const createTransfer = async (req: Request, res: Response) => {
  try {
    const { receiverPhone, amount, fromCurrency, toCurrency, convertedAmount, note } = req.body;
    const senderId = (req as any).user.userId;

    const sender = await prisma.user.findUnique({ where: { id: senderId } });
    const receiver = await prisma.user.findUnique({ where: { phone: receiverPhone } });

    if (!sender) return res.status(404).json({ message: 'Sender not found' });
    if (!receiver) return res.status(404).json({ message: 'Receiver not found' });

    if (sender.balance < amount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    // Execute in transaction
    const [tx] = await prisma.$transaction([
      prisma.transaction.create({
        data: {
          senderId,
          receiverId: receiver.id,
          amount,
          fromCurrency,
          toCurrency,
          convertedAmount,
          note
        }
      }),
      prisma.user.update({
        where: { id: senderId },
        data: { balance: { decrement: amount } }
      }),
      prisma.user.update({
        where: { id: receiver.id },
        data: { balance: { increment: convertedAmount || amount } }
      })
    ]);

    res.status(201).json({ message: 'Transfer successful', transactionId: tx.id });
  } catch (error) {
    res.status(500).json({ message: 'Transfer failed', error });
  }
};

export const getHistory = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.userId;

    const transactions = await prisma.transaction.findMany({
      where: {
        OR: [{ senderId: userId }, { receiverId: userId }]
      },
      orderBy: { createdAt: 'desc' },
      include: {
        sender: { select: { name: true, phone: true } },
        receiver: { select: { name: true, phone: true } }
      }
    });

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching history', error });
  }
};
