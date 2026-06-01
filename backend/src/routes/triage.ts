import { Router } from 'express';
import { z } from 'zod';
import { generateTriageAnalysis } from '../services/aiService';
import { authMiddleware } from '../middleware/auth';

const router = Router();

const analysisSchema = z.object({
  description: z.string().min(10)
});

router.post('/analyze', authMiddleware, async (req, res, next) => {
  try {
    const input = analysisSchema.parse(req.body);
    const analysis = await generateTriageAnalysis(input.description);
    res.json({ ...analysis, disclaimer: 'This assessment is not a medical diagnosis. Please consult a licensed healthcare professional.' });
  } catch (error) {
    next(error);
  }
});

export { router as triageRouter };
