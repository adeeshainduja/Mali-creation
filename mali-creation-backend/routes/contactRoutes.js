import express from "express";
import { sendMessage, getMessages } from "../controllers/contactController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Customer/public can send message
router.post("/", sendMessage);

// Admin can view messages
router.get("/", authMiddleware, getMessages);

export default router;