import express from "express";
import { chekAuth, login, logout, signup, updateProfile } from "../controllers/auth.controller.js";
import { protectedRoute } from "../middleware/auth.middleware.js";

const router = express.Router()

router.post('/signup', signup);

router.post('/login', login);

router.post('/logout',logout);

router.put('/update-profile',protectedRoute,updateProfile);

router.get('/check',protectedRoute,chekAuth);

export default router;