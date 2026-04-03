import gplay from 'google-play-scraper';
import { AppResult, ScraperError } from '../types/scraper';

export async function scrapeGooglePlay(keyword: string): Promise<AppResult[]> {
  try {
    const results = await gplay.search({
      term: keyword,
      num: 10,
      country: 'us',
      lang: 'en',
    });

    return results.map((app: any) => ({
      title: app.title ?? '',
      appId: app.appId ?? '',
      score: app.score ?? null,
      developer: app.developer ?? '',
      icon: app.icon ?? '',
      url: app.url ?? '',
      store: 'google_play' as const,
    }));
  } catch (err) {
    throw new ScraperError(
      `Google Play scrape failed for "${keyword}": ${(err as Error).message}`,
      'google_play'
    );
  }
}
