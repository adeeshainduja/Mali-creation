import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema({
    title: String,
    imageUrl: String,
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
    },
}, { timestamps: true });

export default mongoose.model("Gallery", gallerySchema);