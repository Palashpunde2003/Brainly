import express from 'express'
import dotenv from 'dotenv';
import connectDb from './config/db.js';
import cors from "cors";
import userRoutes from './routes/userRoutes.js'
import contentRoutes from './routes/contentRoutes.js'
import path from 'path';
import { fileURLToPath } from 'url';
import type { Request, Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
connectDb();

const app = express();

app.use(express.json());
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
}));

app.use('/api/user', userRoutes);
app.use('/api/content', contentRoutes);

app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.get('/', (req: Request, res: Response) => {
    res.json({ message: 'Brainly API is running...' });
});


const PORT = Number(process.env.PORT) || 5000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});