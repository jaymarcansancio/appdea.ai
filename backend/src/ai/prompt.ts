import { ScrapeAllResult } from '../types/scraper';

export function buildPrompt(keyword: string, apps: ScrapeAllResult): string {
  const gpApps = apps.googlePlay.map((a) => ({
    title: a.title,
    developer: a.developer,
    score: a.score,
  }));
  const iosApps = apps.appStore.map((a) => ({
    title: a.title,
    developer: a.developer,
    score: a.score,
  }));

  return `You are an App Store Optimization (ASO) expert. Analyze the following keyword and app data, then respond ONLY with a valid JSON object — no markdown, no explanation.

KEYWORD: "${keyword}"

TOP GOOGLE PLAY RESULTS:
${JSON.stringify(gpApps, null, 2)}

TOP IOS APP STORE RESULTS:
${JSON.stringify(iosApps, null, 2)}

Your task:
1. Calculate a difficulty_score from 1 (very easy to rank) to 100 (near impossible to rank).
   Base it on: number of established developers, average app ratings, brand saturation, and niche specificity.
2. Write a short rationale (1-2 sentences) explaining the score.
3. Generate 5 alternative long-tail keyword suggestions related to "${keyword}" that would be easier to rank for.

Respond ONLY with this JSON structure:
{
  "difficulty_score": <number 1-100>,
  "rationale": "<string>",
  "ai_suggestions": ["<keyword1>", "<keyword2>", "<keyword3>", "<keyword4>", "<keyword5>"]
}`;
}
