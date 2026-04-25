import express from "express";
import multer from "multer";
import { uploadImage, getGallery } from "../controllers/galleryController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// ✅ THIS IS IMPORTANT
const storage = multer.memoryStorage();
const upload = multer({ storage });

// ✅ THIS LINE MUST BE CORRECT
router.post("/", authMiddleware, upload.single("image"), uploadImage);

router.get("/", getGallery);

export default router;