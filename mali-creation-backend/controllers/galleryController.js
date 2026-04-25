import Gallery from "../models/Gallery.js";
import supabase from "../utils/supabase.js";

// ✅ UPLOAD IMAGE
export const uploadImage = async (req, res) => {
    try {
        const file = req.file;
        const { title, categoryId } = req.body;

        const fileName = Date.now() + "-" + file.originalname;

        const { error } = await supabase.storage
            .from("mali-images")
            .upload(fileName, file.buffer, {
                contentType: file.mimetype,
            });

        if (error) throw error;

        const { data } = supabase.storage
            .from("mali-images")
            .getPublicUrl(fileName);

        const newImage = await Gallery.create({
            title,
            categoryId,
            imageUrl: data.publicUrl,
        });

        res.json(newImage);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ✅ GET ALL IMAGES  ← VERY IMPORTANT
export const getGallery = async (req, res) => {
    try {
        const images = await Gallery.find().populate("categoryId");
        res.json(images);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};