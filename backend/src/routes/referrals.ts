import { Router, Response } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';

export const referralsRouter = Router();

referralsRouter.get('/stats', authenticate, async (req: AuthRequest, res: Response) => {
  res.json({
    totalReferrals: 24,
    level1: 12,
    level2: 8,
    level3: 4,
    totalEarnings: 0.847,
    referralCode: 'QN-X7K9M2',
    referralLink: `https://chandelier64.network/ref/QN-X7K9M2`,
  });
});

referralsRouter.get('/tree', authenticate, async (req: AuthRequest, res: Response) => {
  // Simplified referral tree
  res.json({
    levels: [
      {
        level: 1,
        users: [
          { address: '0x1234...5678', chips: 2, active: true },
          { address: '0xabcd...ef01', chips: 1, active: true },
          { address: '0x9876...5432', chips: 1, active: false },
        ],
      },
      {
        level: 2,
        users: [
          { address: '0xfedc...ba98', chips: 1, active: true },
          { address: '0x5555...1111', chips: 3, active: true },
        ],
      },
    ],
  });
});

referralsRouter.post('/apply', authenticate, async (req: AuthRequest, res: Response) => {
  const { referralCode } = req.body;

  if (!referralCode) {
    return res.status(400).json({ error: 'Referral code required' });
  }

  // In production: validate code, link user
  res.json({ success: true, message: 'Referral code applied successfully' });
});
