import prima from "../config/prisma";

export const cleanUpOldNews = async () => {
    try {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7); 
        const result = await prima.news.deleteMany({
            where: {
                publishedAt: {
                    lt: sevenDaysAgo,
                },
            },
        });
        console.log(`Deleted ${result.count} old news articles.`);
    }   
    catch (error) {
        console.error('Error cleaning up old news articles:', error);
    }
}  
