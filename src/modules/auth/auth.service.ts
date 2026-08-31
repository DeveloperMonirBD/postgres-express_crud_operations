import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { pool } from '../../config/db';

import { env } from '../../config/env';
import config from '../../config';

const loginUser = async (email: string, password: string) => {
    // Find user
    const result = await pool.query(
        `SELECT id, name, email, password, role FROM users WHERE email = $1`,
        [email]
    );

    // User not found
    if (result.rows.length === 0) {
        throw new Error('Invalid email or password');
    }

    const user = result.rows[0];

    // Check password
    const isPasswordMatched = await bcrypt.compare(password, user.password);

    if (!isPasswordMatched) {
        throw new Error('Invalid email or password');
    }

    // JWT Secret
    const secret = config.jwtSecret as string;

    // JWT Payload
    const payload = {
        userId: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    };

    // Generate JWT
    const token = jwt.sign(payload, secret, {
        expiresIn: '7d'
    });

    // Remove password before returning user
    const { password: _, ...safeUser } = user;

    return {
        token,
        user: safeUser
    };
};

export const authServices = {
    loginUser
};
