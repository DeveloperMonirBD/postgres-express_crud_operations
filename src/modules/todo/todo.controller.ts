import { Request, Response } from 'express';
import { todoService } from './todo.service';

// create todo
const createTodo = async (req: Request, res: Response) => {
    const { user_id, title } = req.body;

    try {
        const result = await todoService.createTodo(user_id, title);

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
};

// get all todos
const getTodos = async (req: Request, res: Response) => {
    try {
        const result = await todoService.getTodos();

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
};

// get Single todo
const getSingleTodo = async (req: Request, res: Response) => {
    const id = req.params.id;
    try {
        const result = await todoService.getSingleTodo(id as string);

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
};

// update todo
const updateTodo = async (req: Request, res: Response) => {
    const { user_id, title } = req.body;
    const id = req.params.id;

    try {
        const result = await todoService.updateTodo(user_id, title, id as string);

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
}

// delete todo
const deleteTodo = async (req: Request, res: Response) => {
    const id = req.params.id;

    try {
        const result = await todoService.deleteTodo(id as string)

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
};

export const todoController = {
    createTodo,
    getTodos,
    getSingleTodo,
    updateTodo,
    deleteTodo
};
