import { scrapeGooglePlay } from './googlePlay';
import { scrapeAppStore } from './appStore';
import { ScrapeAllResult } from '../types/scraper';

export async function scrapeAll(keyword: string): Promise<ScrapeAllResult> {
  const [googlePlay, appStore] = await Promise.all([
    scrapeGooglePlay(keyword),
    scrapeAppStore(keyword),
  ]);

  return { googlePlay, appStore };
}

export { scrapeGooglePlay, scrapeAppStore };
