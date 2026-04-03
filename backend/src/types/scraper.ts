export interface AppResult {
  title: string;
  appId: string;
  score: number | null;
  developer: string;
  icon: string;
  url: string;
  store: 'google_play' | 'app_store';
}

export interface ScrapeAllResult {
  googlePlay: AppResult[];
  appStore: AppResult[];
}

export class ScraperError extends Error {
  constructor(
    message: string,
    public readonly store: 'google_play' | 'app_store'
  ) {
    super(message);
    this.name = 'ScraperError';
  }
}
