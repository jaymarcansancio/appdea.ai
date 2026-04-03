import store from 'app-store-scraper';
import { AppResult, ScraperError } from '../types/scraper';

export async function scrapeAppStore(keyword: string): Promise<AppResult[]> {
  try {
    const results = await store.search({
      term: keyword,
      num: 10,
      country: 'us',
      lang: 'en',
    });

    return results.map((app: any) => ({
      title: app.title ?? '',
      appId: String(app.id ?? ''),
      score: app.score ?? null,
      developer: app.developer ?? '',
      icon: app.icon ?? '',
      url: app.url ?? '',
      store: 'app_store' as const,
    }));
  } catch (err) {
    throw new ScraperError(
      `App Store scrape failed for "${keyword}": ${(err as Error).message}`,
      'app_store'
    );
  }
}
