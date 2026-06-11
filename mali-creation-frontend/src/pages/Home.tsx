import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import FeatureCard from "../components/FeatureCard";
import GalleryCard from "../components/GalleryCard";
import ImagePlaceholder from "../components/ImagePlaceholder";
import ServiceCard from "../components/ServiceCard";
import { getGalleryItems } from "../api/galleryApi";
import type { GalleryItem } from "../types";
import { getCategoryName } from "../utils/gallery";

const features = [
  {
    label: "CD",
    title: "Custom Designs",
    description:
      "Every light board is planned around your name, brand, colors, event, or room style.",
  },
  {
    label: "LED",
    title: "Bright LED Boards",
    description:
      "Warm glowing finishes help your sign stand out beautifully in photos and real spaces.",
  },
  {
    label: "FAST",
    title: "Fast Delivery",
    description:
      "Clear timelines and friendly updates from the first idea to the final board.",
  },
  {
    label: "QC",
    title: "Quality Finishing",
    description:
      "Clean edges, neat lettering, and careful finishing for a polished handmade look.",
  },
];

const services = [
  ["SHOP", "Shop LED Board", "Bright custom boards for storefronts, counters, salons, cafes, and boutiques."],
  ["BDAY", "Birthday Light Board", "Personalized glowing boards for birthdays, surprise parties, and gift tables."],
  ["LOVE", "Wedding Light Board", "Elegant name boards and romantic signs for wedding stages and photo corners."],
  ["NAME", "Name Board", "Personal name, quote, or initials made with a warm glowing finish."],
  ["SIGN", "Business Sign Board", "Professional sign boards for small brands, offices, and display booths."],
  ["ROOM", "Room Decor Light", "Soft decorative lights for bedrooms, studios, gaming spaces, and home corners."],
];

const placeholders = [
  { title: "Golden Shop Name Board", categoryName: "Shop Boards", label: "SHOP" },
  { title: "Birthday Glow Board", categoryName: "Birthday Boards", label: "BDAY" },
  { title: "Wedding Name Light", categoryName: "Wedding Boards", label: "LOVE" },
  { title: "Room Decor Light", categoryName: "Room Decor", label: "ROOM" },
  { title: "Business Logo Board", categoryName: "Business Boards", label: "LOGO" },
  { title: "Custom Name Board", categoryName: "Name Boards", label: "NAME" },
];

const Home = () => {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);

  useEffect(() => {
    getGalleryItems()
      .then((items) => setGalleryItems(items.slice(-6).reverse()))
      .catch(() => setGalleryItems([]));
  }, []);

  return (
    <div className="bg-background">
      <section className="relative overflow-hidden bg-gradient-to-br from-yellow-50 via-white to-orange-50">
        <div className="absolute top-16 right-8 h-72 w-72 rounded-full bg-yellow-300/30 blur-3xl" />
        <div className="absolute bottom-6 left-4 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl" />

        <div className="container-custom relative grid min-h-[calc(100vh-80px)] items-center gap-12 py-20 md:grid-cols-2 lg:py-24">
          <div>
            <p className="mb-4 inline-flex rounded-full border border-yellow-200 bg-white/80 px-4 py-2 text-sm font-bold text-primary shadow-soft">
              Handmade LED boards for brands and celebrations
            </p>

            <h1 className="text-4xl font-extrabold leading-tight text-textMain md:text-6xl">
              Custom Light Boards That Make Your{" "}
              <span className="text-primary text-glow">Brand Shine</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-textMuted">
              We design beautiful LED name boards, shop boards, birthday
              boards, wedding boards, and personalized glowing boards for every
              special moment.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/gallery"
                className="rounded-xl bg-gradient-to-r from-primaryContainer to-secondaryContainer px-8 py-4 font-bold text-primary transition hover:shadow-glow"
              >
                View Gallery
              </Link>

              <Link
                to="/contact"
                className="rounded-xl border-2 border-primaryContainer bg-white px-8 py-4 font-bold text-primary transition hover:bg-yellow-50"
              >
                Contact Us
              </Link>
            </div>

            <div className="mt-10 grid max-w-xl gap-4 sm:grid-cols-3">
              {["Shop Boards", "Event Boards", "Name Boards"].map((item) => (
                <div
                  key={item}
                  className="glass-card rounded-2xl p-4 shadow-soft"
                >
                  <p className="text-sm font-bold text-textMain">{item}</p>
                  <p className="mt-1 text-xs text-textMuted">Warm LED glow</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-4 rounded-[2rem] bg-yellow-300/30 blur-3xl" />
            <div className="glass-card relative rounded-[2rem] p-5 shadow-soft">
              <ImagePlaceholder
                label="Mali Creation"
                title="Custom LED Light Board"
                className="min-h-[430px]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-10 max-w-2xl">
            <p className="font-bold text-secondary">What we do best</p>
            <h2 className="mt-2 text-3xl font-extrabold text-textMain md:text-4xl">
              Light boards made for real moments
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-bold text-secondary">Services</p>
              <h2 className="mt-2 text-3xl font-extrabold text-textMain md:text-4xl">
                Popular custom board types
              </h2>
            </div>
            <Link to="/services" className="font-bold text-primary">
              View all services
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map(([badge, title, description]) => (
              <ServiceCard
                key={title}
                badge={badge}
                title={title}
                description={description}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-bold text-secondary">Gallery preview</p>
              <h2 className="mt-2 text-3xl font-extrabold text-textMain md:text-4xl">
                Recent glowing ideas
              </h2>
            </div>
            <Link to="/gallery" className="font-bold text-primary">
              Explore gallery
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {galleryItems.length > 0
              ? galleryItems.map((item, index) => (
                  <GalleryCard
                    key={item._id}
                    title={item.title}
                    categoryName={getCategoryName(item)}
                    imageUrl={item.imageUrl}
                    label="LED"
                    index={index}
                  />
                ))
              : placeholders.map((item, index) => (
                  <GalleryCard
                    key={item.title}
                    title={item.title}
                    categoryName={item.categoryName}
                    label={item.label}
                    index={index}
                  />
                ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="font-bold text-secondary">Why choose us</p>
            <h2 className="mt-2 text-3xl font-extrabold text-textMain md:text-4xl">
              Friendly service with a handmade finish
            </h2>
            <p className="mt-5 leading-8 text-textMuted">
              Mali Creation helps turn simple ideas into glowing boards that
              feel personal, useful, and photo-ready.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              "Creative handmade designs",
              "Affordable custom packages",
              "Suitable for shops, events, gifts, and home decor",
              "Friendly customer support",
              "High quality finishing",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-yellow-100 bg-yellow-50/70 p-5 font-bold text-textMain"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="rounded-[2rem] bg-gradient-to-r from-yellow-200 via-orange-100 to-white p-8 text-center shadow-soft md:p-12">
            <h2 className="text-3xl font-extrabold text-textMain md:text-4xl">
              Have an idea for a custom light board?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-textMuted">
              Send your idea, name, logo, colors, and size. We will help shape
              it into a warm glowing board.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex rounded-xl bg-primary px-8 py-4 font-bold text-white transition hover:shadow-glow"
            >
              Send Your Idea
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
