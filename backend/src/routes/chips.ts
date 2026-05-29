import { Router, Request, Response } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth';

export const chipsRouter = Router();

const chips = [
  {
    id: 'nano-001',
    name: 'Nano Silicon Chip',
    tier: 'NANO',
    price: 0.1,
    currency: 'ETH',
    hashPower: 100,
    energyOutput: 2.4,
    description: 'Entry-level quantum processing unit',
    features: ['Basic quantum entanglement', 'Standard energy output', '24/7 network access', 'Monthly rewards'],
  },
  {
    id: 'embedded-001',
    name: 'Embedded Silicon Chip',
    tier: 'EMBEDDED',
    price: 0.5,
    currency: 'ETH',
    hashPower: 500,
    energyOutput: 12,
    description: 'Mid-tier processor with enhanced coherence',
    features: ['Enhanced entanglement', 'Amplified energy output', 'Priority processing', 'Weekly rewards', 'Referral boost x2'],
  },
  {
    id: 'cognitive-001',
    name: 'Cognitive Silicon Chip',
    tier: 'COGNITIVE',
    price: 2.0,
    currency: 'ETH',
    hashPower: 2000,
    energyOutput: 48,
    description: 'Advanced cognitive processor with neural pathways',
    features: ['Neural pathway integration', 'Maximum coherence', 'Direct core access', 'Daily rewards', 'Referral boost x5', 'Governance rights'],
  },
  {
    id: 'neural-001',
    name: 'Neural Quantum Core',
    tier: 'NEURAL',
    price: 10.0,
    currency: 'ETH',
    hashPower: 10000,
    energyOutput: 240,
    description: 'Ultimate quantum core with full network integration',
    features: ['Full quantum integration', 'Unlimited coherence', 'Machine core access', 'Real-time rewards', 'Referral boost x10', 'Full governance', 'VIP benefits'],
  },
];

chipsRouter.get('/', (req: Request, res: Response) => {
  res.json({ chips });
});

chipsRouter.get('/:id', (req: Request, res: Response) => {
  const chip = chips.find((c) => c.id === req.params.id);
  if (!chip) return res.status(404).json({ error: 'Chip not found' });
  res.json(chip);
});

chipsRouter.post('/purchase', authenticate, async (req: AuthRequest, res: Response) => {
  const { chipId, txHash } = req.body;
  
  const chip = chips.find((c) => c.id === chipId);
  if (!chip) return res.status(404).json({ error: 'Chip not found' });

  // In production: verify on-chain transaction, create UserChip record
  res.json({
    success: true,
    message: 'Chip activation initiated',
    data: {
      chipId,
      txHash,
      status: 'PENDING',
    },
  });
});
