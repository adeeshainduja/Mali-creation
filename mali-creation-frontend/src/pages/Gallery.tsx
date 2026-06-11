import { useEffect, useMemo, useState } from "react";
import EmptyState from "../components/EmptyState";
import GalleryCard from "../components/GalleryCard";
import ImageModal from "../components/ImageModal";
import LoadingSpinner from "../components/LoadingSpinner";
import { getCategories } from "../api/categoryApi";
import { getGalleryItems } from "../api/galleryApi";
import type { Category, GalleryItem } from "../types";
import { getCategoryId, getCategoryName } from "../utils/gallery";

type ModalItem = {
  title: string;
  categoryName?: string;
  imageUrl?: string;
  label?: string;
};

const placeholderItems: ModalItem[] = [
  { title: "Golden Shop Name Board", categoryName: "Shop Boards", label: "SHOP" },
  { title: "Birthday Glow Board", categoryName: "Birthday Boards", label: "BDAY" },
  { title: "Wedding Name Light", categoryName: "Wedding Boards", label: "LOVE" },
  { title: "Room Decor Light", categoryName: "Room Decor", label: "ROOM" },
  { title: "Business Logo Board", categoryName: "Business Boards", label: "LOGO" },
  { title: "Custom Name Board", categoryName: "Name Boards", label: "NAME" },
];

const Gallery = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState<ModalItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadGallery = async () => {
      setLoading(true);
      setError("");

      try {
        const [galleryData, categoryData] = await Promise.all([
          getGalleryItems(),
          getCategories(),
        ]);
        setItems(galleryData);
        setCategories(categoryData);
      } catch {
        setError("We could not load the gallery from the API right now.");
      } finally {
        setLoading(false);
      }
    };

    loadGallery();
  }, []);

  const filteredItems = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return items.filter((item) => {
      const matchesCategory =
        selectedCategory === "all" || getCategoryId(item) === selectedCategory;
      const matchesSearch =
        !normalizedSearch ||
        item.title.toLowerCase().includes(normalizedSearch) ||
        getCategoryName(item).toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [items, search, selectedCategory]);

  const visiblePlaceholders = placeholderItems.filter((item) => {
    const normalizedSearch = search.trim().toLowerCase();

    return (
      !normalizedSearch ||
      item.title.toLowerCase().includes(normalizedSearch) ||
      item.categoryName?.toLowerCase().includes(normalizedSearch)
    );
  });

  return (
    <section className="section-padding min-h-[calc(100vh-80px)] bg-background">
      <div className="container-custom">
        <div className="mb-10 max-w-3xl">
          <p className="font-bold text-secondary">Our work</p>
          <h1 className="mt-2 text-4xl font-extrabold text-textMain md:text-5xl">
            Gallery
          </h1>
          <p className="mt-5 leading-8 text-textMuted">
            Explore custom LED boards for shops, events, bedrooms, businesses,
            birthdays, weddings, and personalized gifts.
          </p>
        </div>

        <div className="mb-8 rounded-3xl border border-yellow-100 bg-white p-5 shadow-soft">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by title or category"
              className="w-full rounded-2xl border border-yellow-100 bg-yellow-50/50 px-5 py-4 outline-none focus:ring-2 focus:ring-yellow-300"
            />

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`rounded-full px-5 py-3 text-sm font-bold transition ${
                  selectedCategory === "all"
                    ? "bg-primary text-white"
                    : "bg-yellow-50 text-primary hover:bg-yellow-100"
                }`}
              >
                All
              </button>
              {categories.map((category) => (
                <button
                  key={category._id}
                  type="button"
                  onClick={() => setSelectedCategory(category._id)}
                  className={`rounded-full px-5 py-3 text-sm font-bold transition ${
                    selectedCategory === category._id
                      ? "bg-primary text-white"
                      : "bg-yellow-50 text-primary hover:bg-yellow-100"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading && <LoadingSpinner label="Loading gallery..." />}

        {!loading && error && (
          <div className="mb-8 rounded-3xl border border-orange-100 bg-orange-50 p-6 text-secondary">
            {error} Showing sample gallery cards instead.
          </div>
        )}

        {!loading && items.length > 0 && filteredItems.length === 0 && (
          <EmptyState
            title="No matching boards found"
            message="Try another search word or choose All categories."
          />
        )}

        {!loading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.length > 0
              ? filteredItems.map((item, index) => (
                  <GalleryCard
                    key={item._id}
                    title={item.title}
                    categoryName={getCategoryName(item)}
                    imageUrl={item.imageUrl}
                    label="LED"
                    index={index}
                    onClick={() =>
                      setSelectedItem({
                        title: item.title,
                        categoryName: getCategoryName(item),
                        imageUrl: item.imageUrl,
                        label: "LED",
                      })
                    }
                  />
                ))
              : visiblePlaceholders.map((item, index) => (
                  <GalleryCard
                    key={item.title}
                    title={item.title}
                    categoryName={item.categoryName}
                    label={item.label}
                    index={index}
                    onClick={() => setSelectedItem(item)}
                  />
                ))}
          </div>
        )}

        <ImageModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      </div>
    </section>
  );
};

export default Gallery;
