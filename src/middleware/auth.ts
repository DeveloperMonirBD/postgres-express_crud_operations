import { NextFunction, Request, Response } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';

import { env } from '../config/env';

const auth = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            const authorization = req.headers.authorization;

            // Check authorization header
            if (!authorization) {
                return res.status(401).json({
                    success: false,
                    message: 'Authorization header is missing!'
                });
            }

            // Extract Bearer token
            const [bearer, token] = authorization.split(' ');

            if (bearer !== 'Bearer' || !token) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid authorization format!'
                });
            }

            // Verify JWT
            const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;

            // Attach decoded user to request
            req.user = decoded;

            // Check role
            if (roles.length > 0 && !roles.includes(decoded.role as string)) {
                return res.status(403).json({
                    success: false,
                    message: 'You are not authorized to access this resource!'
                });
            }

            next();
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: 'Invalid or expired token!'
            });
        }
    };
};

export default auth;
