import type { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../index';

export const signup = async (req: Request, res: Response) => {
  try {
    const { email, password, phone, name, country } = req.body;

    const existingUser = await prisma.user.findFirst({
      where: { OR: [{ email }, { phone }] }
    });

    if (existingUser) {
      return res.status(400).json({ message: 'User with this email or phone already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        phone,
        name,
        country
      }
    });

    res.status(201).json({ message: 'User created successfully', userId: user.id });
  } catch (error) {
    res.status(500).json({ message: 'Error creating user', error });
  }
};

export const loginStep1 = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // In a real app, generate and send OTP here
    const otpCode = Math.floor(1000 + Math.random() * 9000).toString();
    
    await prisma.oTP.create({
      data: {
        phone: user.phone,
        code: otpCode,
        expiresAt: new Date(Date.now() + 10 * 60 * 1000) // 10 mins
      }
    });

    res.json({ message: 'Step 1 success. OTP sent to registered phone', phone: user.phone });
  } catch (error) {
    res.status(500).json({ message: 'Login error', error });
  }
};

export const verifyOTP = async (req: Request, res: Response) => {
  try {
    const { phone, code } = req.body;

    const otpRecord = await prisma.oTP.findFirst({
      where: {
        phone,
        code,
        expiresAt: { gt: new Date() }
      }
    });

    if (!otpRecord) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    const user = await prisma.user.findUnique({ where: { phone } });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '24h' }
    );

    // Delete OTP after use
    await prisma.oTP.delete({ where: { id: otpRecord.id } });

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        balance: user.balance,
        country: user.country
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Verification error', error });
  }
};
