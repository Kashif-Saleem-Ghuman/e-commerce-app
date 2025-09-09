console.log('Server is running');

import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectToDatabase } from './config/database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

// create express app
const app = express();

// apply middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

// connect to MongoDB
try {
    await connectToDatabase();
    
    // dynamically load routes
    const routesDir = path.join(__dirname, 'routes');
    const routeFiles = fs.readdirSync(routesDir).filter(file => file.endsWith('.js'));

    for (const file of routeFiles) {
        const routePath = `./routes/${file}`;
        const routeModule = await import(routePath);
        const router = routeModule.default;
        app.use('/api', router);
        console.log(`Loaded route: ${file}`);
    }

    const PORT = process.env.PORT || 8000;
    // listen to port
    app.listen(PORT, () => {
        console.log(`🚀 Server is running on port ${PORT}`);
    });
} catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
}