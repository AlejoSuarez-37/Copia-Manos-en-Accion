import { NEWS_IMAGE_RULE } from '../storage/image-rules.js';
import type { StorageService } from '../storage/storage.service.js';
import type { News, PublicNews } from './entities/news.entity.js';

export const toPublicNews = (
  news: News,
  storage: StorageService,
): PublicNews => ({
  id: news.id,
  title: news.title,
  subtitle: news.subtitle ?? null,
  bodyHtml: news.bodyHtml,
  publishedAt: new Date(news.publishedAt).toISOString(),
  category: news.category,
  authorId: news.author?.id ?? null,
  imageUrl: storage.getUrl(news.imageKey, NEWS_IMAGE_RULE),
});
