import express from 'express'
import dotenv from 'dotenv';
import connectDb from './config/db.js';

dotenv.config();
connectDb();

const app = express();
app.get('/', (req, res) => {
    res.send('Brainly API is running...');
});

const PORT = Number(process.env.PORT) || 5000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});