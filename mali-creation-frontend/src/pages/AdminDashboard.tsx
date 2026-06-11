import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import GalleryCard from "../components/GalleryCard";
import LoadingSpinner from "../components/LoadingSpinner";
import {
  createCategory,
  deleteCategory,
  getCategories,
} from "../api/categoryApi";
import {
  deleteGalleryItem,
  getGalleryItems,
  uploadGalleryItem,
} from "../api/galleryApi";
import type { Category, GalleryItem } from "../types";
import { getCategoryName } from "../utils/gallery";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState<Category[]>([]);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [categoryName, setCategoryName] = useState("");
  const [categoryDescription, setCategoryDescription] = useState("");
  const [galleryTitle, setGalleryTitle] = useState("");
  const [galleryCategory, setGalleryCategory] = useState("");
  const [galleryImage, setGalleryImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [savingCategory, setSavingCategory] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const logout = () => {
    localStorage.removeItem("mali_token");
    navigate("/");
  };

  const loadDashboard = async () => {
    setLoading(true);
    setError("");

    try {
      const [categoryData, galleryData] = await Promise.all([
        getCategories(),
        getGalleryItems(),
      ]);
      setCategories(categoryData);
      setGalleryItems(galleryData);
    } catch {
      setError("Dashboard data could not be loaded. Check the backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadDashboard();
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const handleCreateCategory = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavingCategory(true);
    setMessage("");
    setError("");

    try {
      await createCategory({
        name: categoryName,
        description: categoryDescription || undefined,
      });
      setCategoryName("");
      setCategoryDescription("");
      setMessage("Category added successfully.");
      await loadDashboard();
    } catch {
      setError("Category could not be added.");
    } finally {
      setSavingCategory(false);
    }
  };

  const handleDeleteCategory = async (categoryId: string) => {
    const shouldDelete = window.confirm("Delete this category?");

    if (!shouldDelete) {
      return;
    }

    setMessage("");
    setError("");

    try {
      await deleteCategory(categoryId);
      setMessage("Category deleted successfully.");
      await loadDashboard();
    } catch {
      setError("Category could not be deleted.");
    }
  };

  const handleUploadGallery = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!galleryImage) {
      setError("Please choose an image file.");
      return;
    }

    setUploading(true);
    setMessage("");
    setError("");

    const formData = new FormData();
    formData.append("title", galleryTitle);
    formData.append("image", galleryImage);

    if (galleryCategory) {
      formData.append("categoryId", galleryCategory);
    }

    try {
      await uploadGalleryItem(formData);
      setGalleryTitle("");
      setGalleryCategory("");
      setGalleryImage(null);
      setMessage("Gallery item uploaded successfully.");
      await loadDashboard();
    } catch {
      setError("Gallery item could not be uploaded.");
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteGalleryItem = async (itemId: string) => {
    if (!itemId) {
      setError("Gallery item id is missing.");
      return;
    }

    const shouldDelete = window.confirm(
      "Are you sure you want to delete this image?"
    );

    if (!shouldDelete) {
      return;
    }

    setMessage("");
    setError("");

    try {
      await deleteGalleryItem(itemId);
      setGalleryItems((currentItems) =>
        currentItems.filter((item) => item._id !== itemId)
      );
      setMessage("Gallery item deleted successfully.");
    } catch (deleteError) {
      console.error("Gallery item delete failed:", deleteError);
      setError("Gallery item could not be deleted.");
    }
  };

  return (
    <section className="section-padding min-h-[calc(100vh-80px)] bg-background">
      <div className="container-custom">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-bold text-secondary">Admin</p>
            <h1 className="mt-2 text-4xl font-extrabold text-textMain">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-textMuted">
              Manage gallery uploads and service categories for Mali Creation.
            </p>
          </div>

          <button
            type="button"
            onClick={logout}
            className="rounded-xl bg-primary px-5 py-3 font-semibold text-white"
          >
            Logout
          </button>
        </div>

        {message && (
          <div className="mb-6 rounded-2xl bg-green-50 p-4 text-sm font-semibold text-green-700">
            {message}
          </div>
        )}
        {error && (
          <div className="mb-6 rounded-2xl bg-orange-50 p-4 text-sm font-semibold text-secondary">
            {error}
          </div>
        )}

        {loading ? (
          <LoadingSpinner label="Loading dashboard..." />
        ) : (
          <div className="space-y-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-3xl border border-yellow-100 bg-white p-6 shadow-soft">
                <h2 className="text-2xl font-extrabold text-textMain">
                  Category Management
                </h2>

                <form onSubmit={handleCreateCategory} className="mt-6 space-y-4">
                  <input
                    value={categoryName}
                    onChange={(event) => setCategoryName(event.target.value)}
                    className="w-full rounded-2xl border border-yellow-100 bg-yellow-50/40 px-5 py-4 outline-none focus:ring-2 focus:ring-yellow-300"
                    placeholder="Category name"
                    required
                  />
                  <textarea
                    value={categoryDescription}
                    onChange={(event) =>
                      setCategoryDescription(event.target.value)
                    }
                    className="min-h-28 w-full rounded-2xl border border-yellow-100 bg-yellow-50/40 px-5 py-4 outline-none focus:ring-2 focus:ring-yellow-300"
                    placeholder="Description"
                  />
                  <button
                    type="submit"
                    disabled={savingCategory}
                    className="w-full rounded-xl bg-primaryContainer px-5 py-3 font-bold text-primary transition hover:shadow-glow disabled:opacity-60"
                  >
                    {savingCategory ? "Adding..." : "Add Category"}
                  </button>
                </form>

                <div className="mt-6 space-y-3">
                  {categories.length > 0 ? (
                    categories.map((category) => (
                      <div
                        key={category._id}
                        className="flex flex-col gap-3 rounded-2xl bg-yellow-50/70 p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <p className="font-bold text-textMain">
                            {category.name}
                          </p>
                          {category.description && (
                            <p className="text-sm text-textMuted">
                              {category.description}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteCategory(category._id)}
                          className="rounded-xl border border-orange-200 px-4 py-2 text-sm font-bold text-secondary"
                        >
                          Delete
                        </button>
                      </div>
                    ))
                  ) : (
                    <EmptyState
                      title="No categories yet"
                      message="Add categories such as Shop Boards, Birthday Boards, or Wedding Boards."
                    />
                  )}
                </div>
              </div>

              <div className="rounded-3xl border border-yellow-100 bg-white p-6 shadow-soft">
                <h2 className="text-2xl font-extrabold text-textMain">
                  Gallery Management
                </h2>

                <form onSubmit={handleUploadGallery} className="mt-6 space-y-4">
                  <input
                    value={galleryTitle}
                    onChange={(event) => setGalleryTitle(event.target.value)}
                    className="w-full rounded-2xl border border-yellow-100 bg-yellow-50/40 px-5 py-4 outline-none focus:ring-2 focus:ring-yellow-300"
                    placeholder="Gallery title"
                    required
                  />
                  <select
                    value={galleryCategory}
                    onChange={(event) => setGalleryCategory(event.target.value)}
                    className="w-full rounded-2xl border border-yellow-100 bg-yellow-50/40 px-5 py-4 outline-none focus:ring-2 focus:ring-yellow-300"
                  >
                    <option value="">Select category</option>
                    {categories.map((category) => (
                      <option key={category._id} value={category._id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(event) =>
                      setGalleryImage(event.target.files?.[0] || null)
                    }
                    className="w-full rounded-2xl border border-yellow-100 bg-yellow-50/40 px-5 py-4 text-sm outline-none focus:ring-2 focus:ring-yellow-300"
                    required
                  />
                  <button
                    type="submit"
                    disabled={uploading}
                    className="w-full rounded-xl bg-primaryContainer px-5 py-3 font-bold text-primary transition hover:shadow-glow disabled:opacity-60"
                  >
                    {uploading ? "Uploading..." : "Upload Gallery Item"}
                  </button>
                </form>
              </div>
            </div>

            <div className="rounded-3xl border border-yellow-100 bg-white p-6 shadow-soft">
              <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="text-2xl font-extrabold text-textMain">
                    Existing Gallery
                  </h2>
                  <p className="text-textMuted">
                    {galleryItems.length} uploaded item
                    {galleryItems.length === 1 ? "" : "s"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={loadDashboard}
                  className="rounded-xl border border-yellow-200 px-5 py-3 font-bold text-primary"
                >
                  Refresh
                </button>
              </div>

              {galleryItems.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {galleryItems.map((item, index) => (
                    <div
                      key={item._id}
                      className="overflow-hidden rounded-3xl border border-yellow-100 bg-white shadow-soft"
                    >
                      <GalleryCard
                        title={item.title}
                        categoryName={getCategoryName(item)}
                        imageUrl={item.imageUrl}
                        index={index}
                      />
                      <div className="border-t border-yellow-100 p-4">
                        <button
                          type="button"
                          onClick={() => handleDeleteGalleryItem(item._id)}
                          className="w-full rounded-xl border border-rose-200 bg-rose-50 px-5 py-3 text-sm font-bold text-rose-700 transition hover:bg-rose-100"
                        >
                          Delete Image
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No gallery items yet"
                  message="Upload your first image to begin building the public gallery."
                />
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminDashboard;
