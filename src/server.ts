import express, { type Express, type Request, type Response } from 'express';

import config from './config';
import initDB from './config/db';
import logger from './middleware/logger';
import { authRoutes } from './modules/auth/auth.routes';
import { todoRoutes } from './modules/todo/todo.routes';
import { userRoutes } from './modules/user/user.routes';

const app: Express = express();
const port = config.port;

// initializing DB
initDB();

// parser
app.use(express.json()); // get json data
// app.use(express.urlencoded()); // get form data

app.get('/', logger, (req: Request, res: Response) => {
    res.send('Hello World!');
});

// users CRUD
app.use('/users', userRoutes);

// todos CRUD
app.use('/todos', todoRoutes);

// auth routes
app.use('/auth', authRoutes);

app.use((req: Request, res: Response) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
        path: req.path
    });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
