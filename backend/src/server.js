/**
 * EnglishGrade Pro — Backend Server
 */
import express     from 'express';
import cors        from 'cors';
import helmet      from 'helmet';
import rateLimit   from 'express-rate-limit';
import { config }  from 'dotenv';

config(); // load .env

import aiRouter from './routes/ai.js';

const app  = express();
const PORT = process.env.PORT || 5000;

// ─── SECURITY ──────────────────────────────────────────────────────────────────
app.use(helmet());

app.use(cors({
  origin: process.env.ALLOWED_ORIGIN || 'http://localhost:3000',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}));

// Global rate limit: 100 req/15min per IP
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: 'Juda ko\'p so\'rov, biroz kuting' },
}));

app.use(express.json({ limit: '50kb' }));

// ─── ROUTES ────────────────────────────────────────────────────────────────────
app.use('/api/ai', aiRouter);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404
app.use((_req, res) => {
  res.status(404).json({ error: 'Route topilmadi' });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Server xatosi' });
});

app.listen(PORT, () => {
  console.log(`✅ EnglishGrade Pro backend — http://localhost:${PORT}`);
});
