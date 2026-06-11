import api from "./axios";
import type { Category } from "../types";

export const getCategories = async (): Promise<Category[]> => {
  const response = await api.get<Category[]>("/api/categories");
  return response.data;
};

export const createCategory = async (data: {
  name: string;
  description?: string;
}): Promise<Category> => {
  const response = await api.post<Category>("/api/categories", data);
  return response.data;
};

export const deleteCategory = async (id: string): Promise<void> => {
  await api.delete(`/api/categories/${id}`);
};