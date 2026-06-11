import api from "./axios";
import type { ContactFormData } from "../types";

export const sendContactMessage = async (data: ContactFormData) => {
  const response = await api.post("/api/contact", data);
  return response.data;
};