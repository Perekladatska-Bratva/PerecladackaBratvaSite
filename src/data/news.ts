import telegramSnapshot from './telegram-news.json';

export interface NewsItem {
  id: string;
  date: string;
  tag: string;
  tags?: string[];
  projectSlugs: string[];
  title: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  url?: string;
  urlLabel?: string;
  isExternal?: boolean;
}

/**
 * Автоматично підтягується з Telegram-каналу @PerekladatskaBratva за хештегами
 * під час збірки (scripts/fetch-telegram-news.mjs -> src/data/telegram-news.json).
 */
export const NEWS_ITEMS: NewsItem[] = telegramSnapshot as NewsItem[];

export function getNewsForProject(slug: string): NewsItem[] {
  return NEWS_ITEMS.filter((item) => item.projectSlugs.includes(slug));
}
