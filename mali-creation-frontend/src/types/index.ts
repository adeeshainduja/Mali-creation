import type { ReactNode } from "react";

export interface Category {
  _id: string;
  name: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface GalleryItem {
  _id: string;
  title: string;
  imageUrl: string;
  categoryId?: string | Category;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user?: {
    _id: string;
    name?: string;
    email: string;
    role?: string;
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
}

export interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  icon: string;
}

export interface GalleryCardProps {
  item: GalleryItem;
  onClick?: (item: GalleryItem) => void;
}

export interface ProtectedRouteProps {
  children: ReactNode;
}
