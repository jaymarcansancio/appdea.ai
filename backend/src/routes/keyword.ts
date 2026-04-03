import { Router, Request, Response } from 'express';
import { scrapeAll } from '../scrapers';
import { analyzeKeyword } from '../ai/groq';
import { optionalAuth } from '../middleware/auth';
import { PrismaClient } from '../generated/prisma';
import { PrismaPg } from '@prisma/adapter-pg';

const router = Router();
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

router.post('/analyze', optionalAuth, async (req: Request, res: Response): Promise<void> => {
  const { keyword } = req.body as { keyword?: string };

  if (!keyword || typeof keyword !== 'string' || keyword.trim().length === 0) {
    res.status(400).json({ message: 'keyword is required' });
    return;
  }

  const trimmed = keyword.trim();

  const scrapeResult = await scrapeAll(trimmed);
  const aiAnalysis = await analyzeKeyword(trimmed, scrapeResult);

  const resultsJson = JSON.parse(JSON.stringify({
    keyword: trimmed,
    difficulty_score: aiAnalysis.difficulty_score,
    rationale: aiAnalysis.rationale,
    ai_suggestions: aiAnalysis.ai_suggestions,
    competitors: scrapeResult,
  }));

  const userId = (req as any).user?.id as string | undefined;
  if (userId) {
    await prisma.searchHistory.create({
      data: { userId, keyword: trimmed, resultsJson },
    }).catch(() => { /* non-fatal */ });
  }

  res.json(resultsJson);
});

export default router;
