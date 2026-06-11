import api from "./axios";
import type { GalleryItem } from "../types";

export const getGalleryItems = async (): Promise<GalleryItem[]> => {
  const response = await api.get<GalleryItem[]>("/api/gallery");
  return response.data;
};

export const uploadGalleryItem = async (formData: FormData) => {
  const response = await api.post("/api/gallery", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const deleteGalleryItem = async (id: string): Promise<void> => {
  await api.delete(`/api/gallery/${id}`);
};
