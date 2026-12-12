import prisma from '../config/prisma';
import { categorizeNews } from './newsCategory.service';

export const backfillNewsCategories = async () => {
  try {
    const uncategorized = await prisma.news.findMany({
      where: {
        category: null,
      },
      select: {
        id: true,
        title: true,
        description: true,
      },
    });

    for (const article of uncategorized) {
      await prisma.news.update({
        where: { id: article.id },
        data: {
          category: categorizeNews(article.title, article.description),
        },
      });
    }

    console.log(`Updated ${uncategorized.length} articles.`);
  } catch (error) {
    console.error('News category backfill failed:', error);
    throw error;
  }
};
