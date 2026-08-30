import { Request, Response, Router } from "express";
import { authController } from "./auth.controller";

const router = Router();

// create auth routes
router.post('/login', authController.loginUser)

export const authRoutes = router;