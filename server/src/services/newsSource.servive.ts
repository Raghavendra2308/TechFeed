import prisma from "../config/prisma";
import { newsSources } from "../config/newsSources";

export const ensureNewsSourcesExist = async () => {
  try {
    const savedSources = [];

    for (const source of newsSources) {
      const savedSource = await prisma.newsSource.upsert({
        where: {
          name: source.name,
        },
        update: {
          websiteUrl: source.websiteUrl,
          feedUrl: source.feedUrl,
          sourceType: source.sourceType,
        },
        create: {
          name: source.name,
          websiteUrl: source.websiteUrl,
          feedUrl: source.feedUrl,
          sourceType: source.sourceType,
        },
      });

      console.log(`${source.name} source ensured: ${savedSource.id}`);
      savedSources.push(savedSource);
    }

    return savedSources;
  } catch (error) {
    console.error("Failed to ensure news sources exist", error);
    throw error;
  }
};
