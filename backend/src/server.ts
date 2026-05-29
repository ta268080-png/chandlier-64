import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { authRouter } from './routes/auth';
import { usersRouter } from './routes/users';
import { chipsRouter } from './routes/chips';
import { transactionsRouter } from './routes/transactions';
import { adminRouter } from './routes/admin';
import { referralsRouter } from './routes/referrals';
import { errorHandler } from './middleware/errorHandler';
import { rateLimiter } from './middleware/rateLimiter';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(morgan('combined'));
app.use(express.json());
app.use(rateLimiter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/chips', chipsRouter);
app.use('/api/transactions', transactionsRouter);
app.use('/api/referrals', referralsRouter);
app.use('/api/admin', adminRouter);

// Error handling
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`[CHANDELIER-64] Server running on port ${PORT}`);
});

export default app;
