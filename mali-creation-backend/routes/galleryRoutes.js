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
    const bucket = process.env.SUPABASE_BUCKET || "mali-images";

    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(filePath, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false,
      });

    if (uploadError) {
      console.error("Supabase upload error:", uploadError);
      return res.status(500).json({ message: "Supabase image upload failed" });
    }

    const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);

    const galleryItem = await Gallery.create({
      title,
      categoryId: categoryId || undefined,
      imageUrl: data.publicUrl,
      imagePath: filePath,
    });

    return res.status(201).json(galleryItem);
  } catch (error) {
    console.error("Gallery upload error:", error);
    return res.status(500).json({ message: "Gallery upload failed" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    console.log("DELETE GALLERY ID:", req.params.id);

    const item = await Gallery.findById(req.params.id);
    console.log("FOUND GALLERY ITEM:", item ? item.title : "not found");
    console.log("IMAGE PATH:", item?.imagePath);

    if (!item) {
      return res.status(404).json({ message: "Gallery item not found" });
    }

    if (item.imagePath) {
      try {
        const bucket = process.env.SUPABASE_BUCKET || "mali-images";
        const { error: removeError } = await supabase.storage
          .from(bucket)
          .remove([item.imagePath]);

        if (removeError) {
          console.error("Supabase delete error:", removeError);
        }
      } catch (supabaseError) {
        console.error("Supabase delete failed:", supabaseError);
      }
    }

    await Gallery.findByIdAndDelete(req.params.id);

    return res.json({ message: "Gallery item deleted successfully" });
  } catch (error) {
    console.error("Gallery delete error:", error);
    return res.status(500).json({ message: "Gallery item delete failed" });
  }
});

module.exports = router;
