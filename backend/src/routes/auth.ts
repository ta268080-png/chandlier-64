import { Router, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { ethers } from 'ethers';
import { z } from 'zod';

export const authRouter = Router();

const nonceStore = new Map<string, string>();

// Generate nonce for wallet signature
authRouter.post('/nonce', (req: Request, res: Response) => {
  const { address } = req.body;
  
  if (!address || !ethers.isAddress(address)) {
    return res.status(400).json({ error: 'Valid wallet address required' });
  }

  const nonce = `Sign this message to authenticate with Chandelier-64 Quantum Network.\n\nNonce: ${Date.now()}-${Math.random().toString(36).substring(7)}`;
  nonceStore.set(address.toLowerCase(), nonce);

  res.json({ nonce });
});

// Verify wallet signature and issue JWT
authRouter.post('/verify', async (req: Request, res: Response) => {
  const schema = z.object({
    address: z.string(),
    signature: z.string(),
  });

  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({ error: 'Invalid request body' });
  }

  const { address, signature } = result.data;
  const nonce = nonceStore.get(address.toLowerCase());

  if (!nonce) {
    return res.status(400).json({ error: 'Nonce not found. Request a new nonce.' });
  }

  try {
    const recoveredAddress = ethers.verifyMessage(nonce, signature);

    if (recoveredAddress.toLowerCase() !== address.toLowerCase()) {
      return res.status(401).json({ error: 'Signature verification failed' });
    }

    nonceStore.delete(address.toLowerCase());

    // Generate JWT
    const token = jwt.sign(
      { userId: address.toLowerCase(), role: 'USER' },
      process.env.JWT_SECRET || 'quantum-secret',
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        address: address.toLowerCase(),
        role: 'USER',
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Authentication failed' });
  }
});
