import type { Category, GalleryItem } from "../types";

export const getCategoryName = (
  item: GalleryItem,
  fallback = "Custom LED Board"
) => {
  if (item.categoryId && typeof item.categoryId === "object") {
    return item.categoryId.name;
  }

  return fallback;
};

export const getCategoryId = (item: GalleryItem) => {
  if (!item.categoryId) {
    return "";
  }

  return typeof item.categoryId === "string" ? item.categoryId : item.categoryId._id;
};

export const findCategoryName = (
  categoryId: string | undefined,
  categories: Category[],
  fallback = "Custom LED Board"
) => {
  if (!categoryId) {
    return fallback;
  }

  return categories.find((category) => category._id === categoryId)?.name || fallback;
};
