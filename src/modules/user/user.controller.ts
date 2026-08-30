import { Request, Response } from 'express';
import { userServices } from './user.service';

// create user
const createUser = async (req: Request, res: Response) => {
    const { name, email } = req.body;

    try {
        const result = await userServices.createUser(name, email);

        // console.log(result.rows[0]);
        res.status(201).json({
            success: true,
            message: 'Data Inserted Successfully',
            data: result.rows[0]
        });
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// get all users
const getUser = async (req: Request, res: Response) => {
    try {
        const result = await userServices.getUser();

        res.status(200).json({
            success: true,
            message: 'Users retrieved successfully',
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

// get single user
const getSingleUser = async (req: Request, res: Response) => {
    try {
        const result = await userServices.getSingleUser(req.params.id as string);

        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: 'User not found'
            });
        } else {
            res.status(200).json({
                success: true,
                message: 'user retrieved successfully',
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

// update user
const updateUser = async (req: Request, res: Response) => {
    const { name, email } = req.body;
    const id = req.params.id;

    try {
        const result = await userServices.updateUser(name, email, id as string);

        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: 'User not found'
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
};

// delete user
const deleteUser = async (req: Request, res: Response) => {
    const id = req.params.id;

    try {
        const result = await userServices.deleteUser(id as string);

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

export const userControllers = {
    createUser,
    getUser,
    getSingleUser,
    updateUser,
    deleteUser
};
