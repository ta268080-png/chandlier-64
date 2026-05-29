import { Router, Response } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';

export const transactionsRouter = Router();

transactionsRouter.get('/', authenticate, async (req: AuthRequest, res: Response) => {
  // In production: fetch from database with pagination
  const transactions = [
    { id: '1', type: 'EARNING', amount: 0.042, currency: 'ETH', status: 'CONFIRMED', createdAt: new Date() },
    { id: '2', type: 'REFERRAL_BONUS', amount: 0.01, currency: 'ETH', status: 'CONFIRMED', createdAt: new Date() },
    { id: '3', type: 'PURCHASE', amount: -0.5, currency: 'ETH', status: 'CONFIRMED', createdAt: new Date() },
    { id: '4', type: 'WITHDRAWAL', amount: -0.2, currency: 'ETH', status: 'PENDING', createdAt: new Date() },
  ];

  res.json({
    transactions,
    pagination: { page: 1, limit: 20, total: 4 },
  });
});

transactionsRouter.post('/withdraw', authenticate, async (req: AuthRequest, res: Response) => {
  const { amount, toAddress } = req.body;

  if (!amount || amount <= 0) {
    return res.status(400).json({ error: 'Invalid withdrawal amount' });
  }

  // In production: validate balance, create withdrawal request
  res.json({
    success: true,
    message: 'Withdrawal request submitted',
    data: {
      amount,
      toAddress: toAddress || req.userId,
      status: 'PENDING',
      estimatedTime: '24-48 hours',
    },
  });
});
