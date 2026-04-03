declare module 'app-store-scraper' {
  interface SearchOptions {
    term: string;
    num?: number;
    country?: string;
    lang?: string;
  }

  interface AppStoreApp {
    id: number;
    title: string;
    url: string;
    icon: string;
    developer: string;
    score: number | null;
    [key: string]: unknown;
  }

  const store: {
    search(options: SearchOptions): Promise<AppStoreApp[]>;
  };

  export = store;
}
