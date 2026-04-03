import Groq from 'groq-sdk';
import { ScrapeAllResult } from '../types/scraper';
import { AiAnalysis } from '../types/ai';
import { buildPrompt } from './prompt';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function analyzeKeyword(
  keyword: string,
  apps: ScrapeAllResult
): Promise<AiAnalysis> {
  const prompt = buildPrompt(keyword, apps);

  const completion = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.3,
    max_tokens: 512,
  });

  const content = completion.choices[0]?.message?.content ?? '';

  let parsed: AiAnalysis;
  try {
    parsed = JSON.parse(content);
  } catch {
    throw new Error(`Groq returned invalid JSON: ${content.slice(0, 200)}`);
  }

  if (
    typeof parsed.difficulty_score !== 'number' ||
    typeof parsed.rationale !== 'string' ||
    !Array.isArray(parsed.ai_suggestions)
  ) {
    throw new Error(`Groq response missing required fields: ${content.slice(0, 200)}`);
  }

  return parsed;
}
