/**
 * AI Router — /api/ai/feedback
 */
import { Router }  from 'express';
import rateLimit   from 'express-rate-limit';
import { generateAIFeedback } from '../controllers/aiController.js';

const router = Router();

// Strict rate limit for AI endpoint: 10 req/min per IP
const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: { error: "Minutiga 10 ta so'rovdan ortiq bo'lmasin. Biroz kuting." },
});

router.post('/feedback', aiLimiter, generateAIFeedback);

export default router;
