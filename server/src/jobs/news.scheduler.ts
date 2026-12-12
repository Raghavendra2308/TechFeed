import cron from "node-cron";
import { fetchArsTechnicalNews } from "../services/arsTechnica.service";


export const scheduleArsTechnicaNewsFetch = () => {

    cron.schedule('*/30 * * * *', async () => { 
        console.log('Fetching Ars Technica news...');
        try {
            await fetchArsTechnicalNews();      
        console.log('Ars Technica news fetched successfully.');
        } catch (error) {
            console.error('Error fetching Ars Technica news:', error);
        }
    });
    console.log('News Scheduler started: Fetching Ars Technica news every 30 minutes.');
};
