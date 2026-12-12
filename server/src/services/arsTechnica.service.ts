import Parser from 'rss-parser';
import { Article } from '../types/article.types';
import prisma from '../config/prisma';

import {categorizeNews } from './newsCategory.service'

// Configure customFields to extract <media:content> from Ars Technica's feed
type CustomItem = {
  media?: {
    $: {
      url: string;
    };
  };
};

const parser = new Parser<{}, CustomItem>({
  customFields: {
    item: [['media:content', 'media']],
  },
});

const RSS_URL = 'https://feeds.arstechnica.com/arstechnica/index';

export const fetchArsTechnicalNews = async (): Promise<Article[]> => {
  try {
    const feed = await parser.parseURL(RSS_URL);

  const articles: Article[] = feed.items.map((item) => ({
  title: item.title ?? 'Untitled',
  description: item.contentSnippet ?? 'No description available',
  url: item.link ?? '',
  image: item.media?.$?.url || item.enclosure?.url || null,
  publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
  sourceName: 'Ars Technica',
  categories: item.categories ?? [],
  category: categorizeNews(
    item.title ?? '',
    item.contentSnippet ?? null
  ),
}));



    const source = await prisma.newsSource.findUnique({
      where: { name: 'Ars Technica' },
    });

    if(!source) {
      throw new Error('Ars Technica source not found in the database');
    }

    await prisma.news.createMany({
      data: articles
      .filter((article) => article.url)
      .map((article) => ({
        title: article.title,
        description: article.description,
        url: article.url,
        image: article.image,
        publishedAt: article.publishedAt,
        category:article.category,
        sourceId: source.id,
      })),
      skipDuplicates: true,
    });

console.log(`Fetched and stored ${articles.length} articles from Ars Technica.`);
return articles;
  } catch (error) {
    console.error('ARS Technica RSS fetching failed', error);
    throw error;
  }
};
