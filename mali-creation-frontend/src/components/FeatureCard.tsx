import ImagePlaceholder from "./ImagePlaceholder";

type FeatureCardProps = {
  label: string;
  title: string;
  description: string;
};

const FeatureCard = ({ label, title, description }: FeatureCardProps) => {
  return (
    <div className="group overflow-hidden rounded-3xl border border-yellow-100 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
      <div className="aspect-[4/3] overflow-hidden bg-yellow-50">
        <ImagePlaceholder
          label={label}
          title={title}
          className="h-full rounded-none transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-extrabold text-textMain">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-textMuted">{description}</p>
      </div>
    </div>
  );
};

export default FeatureCard;
