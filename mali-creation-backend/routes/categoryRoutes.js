import express from "express";
import {
    createCategory,
    getCategories,
    deleteCategory,
} from "../controllers/categoryController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// 🔒 Protected
router.post("/", authMiddleware, createCategory);
router.delete("/:id", authMiddleware, deleteCategory);

// 🌐 Public
router.get("/", getCategories);

export default router;