import express, { type Express, type Request, type Response } from 'express';

import initDB from './config/db';

import logger from './middleware/logger';

import { authRoutes } from './modules/auth/auth.routes';
import { todoRoutes } from './modules/todo/todo.routes';
import { userRoutes } from './modules/user/user.routes';

const app: Express = express();

// Initialize Database
initDB();

// Parsers
app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// Health Check
app.get('/', logger, (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: 'Server is running!'
    });
});

// Auth Routes
app.use('/auth', authRoutes);

// User Routes
app.use('/users', userRoutes);

// Todo Routes
app.use('/todos', todoRoutes);

// 404 Handler
app.use((req: Request, res: Response) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
        path: req.originalUrl
    });
});

export default app;
