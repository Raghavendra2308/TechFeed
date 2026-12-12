import {Router} from "express";
import prisma from "../config/prisma";

const router = Router();

router.get('/',async(_req,res)=> {
    try{
        const articles =await prisma.news.findMany({
            orderBy:{
                publishedAt:'desc'
            },  
            take:10,
        });
        res.status(200).json({
            success:true,
            total:articles.length,
            data:articles,
        });
    } catch (error) {
        console.error('Error fetching news:', error);
        res.status(500).json({
            success:false,
            message:'Failed to fetch news'
        });
    }
});

export default router;
