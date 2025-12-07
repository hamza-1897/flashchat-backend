import express from "express"
import { protectedRoute } from "../middleware/auth.middleware.js";
import { getMessages, getUserForSidebar, sendMessage } from "../controllers/message.controller.js";



const router = express.Router();
router.get('/users',protectedRoute,getUserForSidebar)

router.get('/:id',protectedRoute,getMessages)
export default router;

router.post('/send/:id',protectedRoute,sendMessage)