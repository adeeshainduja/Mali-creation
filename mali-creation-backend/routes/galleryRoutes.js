const express = require("express");
const multer = require("multer");
const { v4: uuidv4 } = require("uuid");

const Gallery = require("../models/Gallery");
const supabase = require("../config/supabase");

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

router.get("/", async (req, res) => {
  try {
    const items = await Gallery.find()
      .populate("categoryId")
      .sort({ createdAt: -1 });

    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch gallery items" });
  }
});

router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { title, categoryId } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const fileExt = req.file.originalname.split(".").pop();
    const fileName = `${uuidv4()}.${fileExt}`;
    const filePath = `gallery/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from(process.env.SUPABASE_BUCKET)
      .upload(filePath, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false,
      });

    if (uploadError) {
      console.error(uploadError);
      return res.status(500).json({ message: "Supabase image upload failed" });
    }

    const { data: publicUrlData } = supabase.storage
      .from(process.env.SUPABASE_BUCKET)
      .getPublicUrl(filePath);

    const galleryItem = await Gallery.create({
      title,
      categoryId: categoryId || undefined,
      imageUrl: publicUrlData.publicUrl,
      imagePath: filePath,
    });

    res.status(201).json(galleryItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gallery upload failed" });
  }
});

module.exports = router;