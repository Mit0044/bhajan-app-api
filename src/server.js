import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import { connectDB } from './config/db.js';

connectDB();

const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
    console.log(`🚀 API running at http://localhost:${PORT}`);
});

process.on('unhandledRejection', (err) => {
    console.log(`❌ Unhandled rejection: ${err.message}`);
    process.exit(1);
});

process.on('uncaughtException', (err) => {
    console.log(`❌ Uncaught exception: ${err.message}`);
    process.exit(1);
});

