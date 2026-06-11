const { v4: uuidv4 } = require("uuid");
const Gallery = require("../models/Gallery");
const supabase = require("../config/supabase");

const getGallery = async (req, res) => {
  try {
    const images = await Gallery.find()
      .populate("categoryId")
      .sort({ createdAt: -1 });

    return res.json(images);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const uploadImage = async (req, res) => {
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

    const newImage = await Gallery.create({
      title,
      categoryId: categoryId || undefined,
      imageUrl: data.publicUrl,
      imagePath: filePath,
    });

    return res.status(201).json(newImage);
  } catch (error) {
    console.error("Gallery upload error:", error);
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  uploadImage,
  getGallery,
};
