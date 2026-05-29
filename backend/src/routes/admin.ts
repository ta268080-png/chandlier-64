import { Router, Response } from 'express';
import { authenticate, requireAdmin, AuthRequest } from '../middleware/auth';

export const adminRouter = Router();

// All admin routes require authentication + admin role
adminRouter.use(authenticate);
adminRouter.use(requireAdmin);

adminRouter.get('/stats', async (req: AuthRequest, res: Response) => {
  res.json({
    totalUsers: 12847,
    totalRevenue: 847.3,
    activeChips: 8294,
    networkHashPower: 2400000,
    pendingKyc: 47,
    pendingWithdrawals: 12,
    dailyActiveUsers: 3421,
    weeklyGrowth: 8.3,
  });
});

adminRouter.get('/users', async (req: AuthRequest, res: Response) => {
  const { page = 1, limit = 20, search, status } = req.query;
  // In production: paginated query with filters
  res.json({
    users: [],
    pagination: { page: Number(page), limit: Number(limit), total: 12847 },
  });
});

adminRouter.patch('/users/:id/status', async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  res.json({ success: true, message: `User ${id} status updated to ${status}` });
});

adminRouter.get('/kyc/pending', async (req: AuthRequest, res: Response) => {
  res.json({ pendingKyc: [], total: 47 });
});

adminRouter.patch('/kyc/:id/approve', async (req: AuthRequest, res: Response) => {
  res.json({ success: true, message: 'KYC approved' });
});

adminRouter.patch('/kyc/:id/reject', async (req: AuthRequest, res: Response) => {
  const { reason } = req.body;
  res.json({ success: true, message: 'KYC rejected', reason });
});

adminRouter.get('/withdrawals/pending', async (req: AuthRequest, res: Response) => {
  res.json({ withdrawals: [], total: 12 });
});

adminRouter.patch('/withdrawals/:id/process', async (req: AuthRequest, res: Response) => {
  res.json({ success: true, message: 'Withdrawal processed' });
});

adminRouter.get('/analytics/revenue', async (req: AuthRequest, res: Response) => {
  res.json({
    daily: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
      revenue: Math.random() * 30 + 10,
    })),
  });
});

adminRouter.post('/announcements', async (req: AuthRequest, res: Response) => {
  const { title, content, priority } = req.body;
  res.json({ success: true, message: 'Announcement created' });
});
