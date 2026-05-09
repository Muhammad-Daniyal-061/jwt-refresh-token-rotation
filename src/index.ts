import express from 'express';
import type { Request, Response } from 'express';
import dotenv from 'dotenv';
import connectDB from './database/db.js';
import authRoute from './Routes/auth.route.js';
import {authMiddleware} from './middleware/auth.middleware.js';
import bodyParser from 'body-parser';
import cors from 'cors';
import CookieParser from "cookie-parser";

dotenv.config();

const app = express();

app.use(bodyParser.json());
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true
}));
app.use(CookieParser());

const PORT = process.env.PORT || 3000;



app.listen(PORT, async () => {
  await connectDB();
  console.log(`[server]: Server is running at http://localhost:${PORT}`);
});

 
app.use('/auth', authRoute);
app.get('/profile',authMiddleware,(req: Request, res: Response) => {
    res.json({message:"Profile"})
})
