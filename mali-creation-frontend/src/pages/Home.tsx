import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import FeatureCard from "../components/FeatureCard";
import GalleryCard from "../components/GalleryCard";
import { getGalleryItems } from "../api/galleryApi";
import { galleryPlaceholderVisuals } from "../assets/images";
import heroLightBoard from "../assets/images/hero-light-board.jpeg";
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

const serviceDescriptions: Record<string, string> = {
  "Shop Name Boards":
    "Bright custom boards for storefronts, counters, salons, cafes, and boutiques.",
  "Birthday Light Boards":
    "Personalized glowing boards for birthdays, surprise parties, and gift tables.",
  "Wedding Boards":
    "Elegant name boards and romantic signs for wedding stages and photo corners.",
  "Name Boards": "Personal name, quote, or initials made with a warm glowing finish.",
  "Business Sign Boards":
    "Professional sign boards for small brands, offices, and display booths.",
  "Room Decor Lights":
    "Soft decorative lights for bedrooms, studios, gaming spaces, and home corners.",
};

const services = [
  {
    title: "Shop Name Boards",
    imageUrl: "/images/shop-name-board.jpg",
  },
  {
    title: "Birthday Light Boards",
    imageUrl: "/images/birthday-board.jpg",
  },
  {
    title: "Wedding Boards",
    imageUrl: "/images/wedding-board.jpg",
  },
  {
    title: "Name Boards",
    imageUrl: "/images/name-board.jpg",
  },
  {
    title: "Business Sign Boards",
    imageUrl: "/images/business-sign-board.jpg",
  },
  {
    title: "Room Decor Lights",
    imageUrl: "/images/room-decor-light.jpg",
  },
].map((service) => ({
  ...service,
  description: serviceDescriptions[service.title],
}));

const placeholders = galleryPlaceholderVisuals;

type HomeServiceCardProps = {
  title: string;
  description: string;
  imageUrl?: string;
  index: number;
};

const fallbackStyles = [
  {
    bg: "from-yellow-100 via-white to-orange-100",
    shape: "right-10 top-12 h-16 w-16",
    panel: "left-7 right-16 bottom-7",
  },
  {
    bg: "from-orange-100 via-yellow-50 to-white",
    shape: "left-8 top-12 h-14 w-28",
    panel: "left-16 right-7 bottom-8",
  },
  {
    bg: "from-amber-100 via-white to-yellow-200",
    shape: "right-12 top-10 h-24 w-10",
    panel: "left-7 right-7 bottom-7",
  },
  {
    bg: "from-yellow-50 via-orange-100 to-white",
    shape: "left-10 top-10 h-16 w-16",
    panel: "left-7 right-20 bottom-8",
  },
  {
    bg: "from-white via-yellow-100 to-orange-200",
    shape: "right-8 top-14 h-12 w-32",
    panel: "left-14 right-7 bottom-7",
  },
  {
    bg: "from-orange-50 via-yellow-100 to-white",
    shape: "left-12 top-12 h-20 w-12",
    panel: "left-7 right-7 bottom-10",
  },
];

const HomeServiceCard = ({
  title,
  description,
  imageUrl,
  index,
}: HomeServiceCardProps) => {
  const fallback = fallbackStyles[index % fallbackStyles.length];

  return (
    <div className="group flex h-full min-h-[470px] flex-col overflow-hidden rounded-3xl border border-yellow-100 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
      <div className="h-[300px] overflow-hidden bg-yellow-50">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="h-[300px] w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={`relative h-[300px] w-full overflow-hidden bg-gradient-to-br ${fallback.bg} transition duration-500 group-hover:scale-105`}
          >
            <div className="absolute -left-10 top-8 h-32 w-32 rounded-full bg-yellow-300/40 blur-2xl" />
            <div className="absolute -right-8 bottom-8 h-36 w-36 rounded-full bg-orange-300/40 blur-2xl" />
            <div className="absolute inset-x-8 top-8 h-px bg-gradient-to-r from-transparent via-yellow-300 to-transparent" />
            <div className="absolute inset-x-10 bottom-8 h-2 rounded-full bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-300 opacity-80 blur-[1px]" />
            <div className="absolute inset-6 rounded-3xl border border-yellow-200 bg-white/45 shadow-glow backdrop-blur-[2px]" />
            <div
              className={`absolute ${fallback.panel} rounded-2xl bg-white/80 p-4 shadow-soft backdrop-blur`}
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                Mali Creation
              </p>
              <p className="mt-1 text-sm font-bold text-textMain">
                Custom LED Light Board
              </p>
            </div>
            <div className={`absolute rounded-full bg-white/70 shadow-glow ${fallback.shape}`} />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-extrabold text-textMain">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-textMuted">{description}</p>
        <p className="mt-5 inline-flex w-fit rounded-full bg-yellow-50 px-4 py-2 text-xs font-bold text-secondary">
          Custom design available
        </p>
        <Link
          to="/contact"
          className="mt-auto inline-flex justify-center rounded-xl bg-primaryContainer px-5 py-3 text-sm font-bold text-primary transition hover:shadow-glow"
        >
          Contact
        </Link>
      </div>
    </div>
  );
};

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
            <div className="glass-card group relative overflow-hidden rounded-[2rem] p-5 shadow-soft">
              <div className="absolute inset-6 rounded-3xl bg-orange-200/40 blur-2xl transition group-hover:bg-yellow-300/40" />
              <img
                src={heroLightBoard}
                alt="Custom LED light board by Mali Creation"
                className="relative h-[420px] w-full rounded-3xl object-cover shadow-soft transition duration-500 group-hover:scale-[1.03]"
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
            {services.map((service, index) => (
              <HomeServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                imageUrl={service.imageUrl}
                index={index}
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
