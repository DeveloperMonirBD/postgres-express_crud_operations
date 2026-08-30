import express, { type Express, type Request, type Response } from 'express';

import config from './config';
import initDB, { pool } from './config/db';
import logger from './middleware/logger';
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
app.post('/todos', async (req: Request, res: Response) => {
    const { user_id, title } = req.body;

    try {
        const result = await pool.query(
            `INSERT INTO todos(user_id, title) VALUES($1, $2) RETURNING *`,
            [user_id, title]
        );
        res.status(201).json({
            success: true,
            message: 'Todo created successfully',
            data: result.rows[0]
        });
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

app.get('/todos', async (req: Request, res: Response) => {
    try {
        const result = await pool.query(`SELECT * FROM todos`);

        res.status(200).json({
            success: true,
            message: 'Todos retrieved successfully',
            data: result.rows
        });
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message,
            details: err
        });
    }
});

app.get(`/todos/:id`, async (req: Request, res: Response) => {
    try {
        const result = await pool.query(`SELECT * FROM todos WHERE id = $1`, [req.params.id]);

        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: 'Single Todo not found'
            });
        } else {
            res.status(200).json({
                success: true,
                message: 'Single todo retrieved successfully',
                data: result.rows[0]
            });
        }
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

app.put(`/todos/:id`, async (req: Request, res: Response) => {
    const { user_id, title } = req.body;

    try {
        const result = await pool.query(
            `UPDATE todos SET user_id=$1, title=$2 WHERE id = $3 RETURNING *`,
            [user_id, title, req.params.id]
        );

        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: 'Todo not found'
            });
        } else {
            res.status(200).json({
                success: true,
                message: 'User updated successfully',
                data: result.rows[0]
            });
        }
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

app.delete(`/todos/:id`, async (req: Request, res: Response) => {
    try {
        const result = await pool.query(`DELETE FROM todos WHERE id = $1`, [req.params.id]);

        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: 'User not found'
            });
        } else {
            res.status(200).json({
                success: true,
                message: 'user deleted successfully',
                data: result.rows
            });
        }
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});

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
