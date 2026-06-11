import ImagePlaceholder from "./ImagePlaceholder";

type GalleryCardProps = {
  title: string;
  categoryName?: string;
  imageUrl?: string;
  label?: string;
  index?: number;
  onClick?: () => void;
};

const GalleryCard = ({
  title,
  categoryName = "Custom LED Board",
  imageUrl,
  label = "LED",
  onClick,
}: GalleryCardProps) => {
  const content = imageUrl ? (
    <img
      src={imageUrl}
      alt={title}
      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
    />
  ) : (
    <ImagePlaceholder
      label={label}
      title={title}
      className="h-full rounded-none transition duration-500 group-hover:scale-105"
    />
  );

  return (
    <button
      type="button"
      onClick={onClick}
      className="group overflow-hidden rounded-3xl border border-yellow-100 bg-white text-left shadow-soft transition hover:-translate-y-1 hover:shadow-glow"
    >
      <div className="relative aspect-square overflow-hidden">
        {content}
        <div className="absolute inset-0 flex items-end bg-gradient-to-t from-primary/75 via-primary/15 to-transparent p-5 opacity-0 transition duration-300 group-hover:opacity-100">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-yellow-100">
              {categoryName}
            </p>
            <p className="mt-1 text-xl font-extrabold text-white">{title}</p>
          </div>
        </div>
      </div>
      <div className="p-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
          {categoryName}
        </p>
        <h3 className="mt-2 text-lg font-extrabold text-textMain">{title}</h3>
      </div>
    </button>
  );
};

export default GalleryCard;
