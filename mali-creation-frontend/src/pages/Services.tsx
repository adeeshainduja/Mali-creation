import { Link } from "react-router-dom";
import ImagePlaceholder from "../components/ImagePlaceholder";
import ServiceCard from "../components/ServiceCard";

const services = [
  {
    badge: "SHOP",
    title: "Shop Name Boards",
    description:
      "Eye-catching LED boards for shop fronts, counters, boutiques, cafes, salons, and small businesses.",
  },
  {
    badge: "BDAY",
    title: "Birthday Light Boards",
    description:
      "Personalized birthday name boards and glowing party signs for surprise decorations and photo tables.",
  },
  {
    badge: "WED",
    title: "Wedding Boards",
    description:
      "Elegant couple name boards, welcome signs, and warm stage decor for weddings and engagements.",
  },
  {
    badge: "ROOM",
    title: "Room Decor Boards",
    description:
      "Soft glowing room lights for bedrooms, studios, gaming corners, vanity spaces, and cozy home decor.",
  },
  {
    badge: "SIGN",
    title: "Business Sign Boards",
    description:
      "Professional sign boards for brands, offices, exhibitions, counters, and product displays.",
  },
  {
    badge: "NAME",
    title: "Custom Name Boards",
    description:
      "Custom text, names, quotes, and initials made in your preferred color and board style.",
  },
  {
    badge: "LOGO",
    title: "Logo Light Boards",
    description:
      "Bring your logo to life with glowing letters and a clean branded display for your space.",
  },
  {
    badge: "EVNT",
    title: "Event Decoration Boards",
    description:
      "Decorative glowing boards for parties, launches, stalls, stage backdrops, and themed events.",
  },
];

const Services = () => {
  return (
    <div className="bg-background">
      <section className="section-padding bg-gradient-to-br from-yellow-50 via-white to-orange-50">
        <div className="container-custom grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="font-bold text-secondary">Services</p>
            <h1 className="mt-2 text-4xl font-extrabold text-textMain md:text-5xl">
              Our Light Board Services
            </h1>
            <p className="mt-5 max-w-3xl leading-8 text-textMuted">
              From shop boards to wedding signs, Mali Creation designs custom
              LED boards that fit your message, event, space, and budget.
            </p>
          </div>

          <div className="rounded-[2rem] border border-yellow-100 bg-white p-6 shadow-soft">
            <ImagePlaceholder
              label="GLOW"
              title="Your Idea, Our Glow"
              className="min-h-[340px]"
            />
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="rounded-[2rem] bg-gradient-to-r from-yellow-200 via-orange-100 to-white p-8 text-center shadow-soft md:p-12">
            <h2 className="text-3xl font-extrabold text-textMain">
              Need a custom design?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-textMuted">
              Tell us the board type, name or text, colors, size, and date. We
              will help you plan the perfect glowing design.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex rounded-xl bg-primary px-8 py-4 font-bold text-white transition hover:shadow-glow"
            >
              Contact Mali Creation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
