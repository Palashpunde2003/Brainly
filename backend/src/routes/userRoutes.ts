import express from "express";
import { Router } from "express";
import { registerUser, loginUser, userProfile } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = Router();

router.post('/signup', registerUser);
router.post('/login', loginUser);
router.get('/profile', authMiddleware, userProfile);

export default router;