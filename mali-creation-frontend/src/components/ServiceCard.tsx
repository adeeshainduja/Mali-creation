import { Link } from "react-router-dom";
import ImagePlaceholder from "./ImagePlaceholder";

type ServiceCardProps = {
  badge: string;
  title: string;
  description: string;
  note?: string;
  imageUrl?: string;
};

const ServiceCard = ({
  badge,
  title,
  description,
  note = "Custom design available",
  imageUrl,
}: ServiceCardProps) => {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-yellow-100 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
      <div className="h-[300px] overflow-hidden bg-yellow-50">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="h-[300px] w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <ImagePlaceholder
            label={badge}
            title={title}
            className="h-[300px] rounded-none transition duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-extrabold text-textMain">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-textMuted">
          {description}
        </p>
        <p className="mt-5 rounded-full bg-yellow-50 px-4 py-2 text-xs font-bold text-secondary">
          {note}
        </p>
        <Link
          to="/contact"
          className="mt-5 inline-flex justify-center rounded-xl bg-primaryContainer px-5 py-3 text-sm font-bold text-primary transition hover:shadow-glow"
        >
          Contact
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;
