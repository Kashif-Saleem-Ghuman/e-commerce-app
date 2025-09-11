console.log('Server is running');

import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import csurf from 'csurf';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectToDatabase } from './config/database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

// CSRF protection middleware
const csrfProtection = csurf({ 
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  }
});

// create express app
const app = express();

// apply middleware
app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));

// Apply CSRF protection to all routes except login and register
app.use((req, res, next) => {
  console.log('Request received:', req.path);
  console.log('Request method:', req.method);
  // Skip CSRF for login, register, and validateToken routes
  if (req.path === '/api/login' || req.path === '/api/register' || req.path === '/api/validateToken') {
    console.log('Skipping CSRF for login, register, and validateToken routes');
    return next();
  }
  console.log('Applying CSRF protection');
  return csrfProtection(req, res, next);
});

// Apply CSRF protection to all routes
// app.use(csrfProtection);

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
        
        // Debug: Log all routes
        router.stack.forEach((layer) => {
            if (layer.route) {
                const methods = Object.keys(layer.route.methods).join(', ').toUpperCase();
                console.log(`  ${methods} /api${layer.route.path}`);
            }
        });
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

// CSRF token endpoint
app.get('/api/csrf-token', (req, res) => {
    res.json({ csrfToken: req.csrfToken() });
});