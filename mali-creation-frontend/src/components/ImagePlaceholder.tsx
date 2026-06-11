type ImagePlaceholderProps = {
  label: string;
  title?: string;
  className?: string;
};

const ImagePlaceholder = ({
  label,
  title = "Custom LED Light Board",
  className = "",
}: ImagePlaceholderProps) => {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-yellow-100 via-white to-orange-100 shadow-glow ${className}`}
    >
      <div className="absolute -left-10 top-8 h-32 w-32 rounded-full bg-yellow-300/40 blur-2xl" />
      <div className="absolute -right-8 bottom-8 h-36 w-36 rounded-full bg-orange-300/40 blur-2xl" />
      <div className="absolute inset-x-8 top-8 h-px bg-gradient-to-r from-transparent via-yellow-300 to-transparent" />
      <div className="absolute inset-x-10 bottom-8 h-2 rounded-full bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-300 opacity-80 blur-[1px]" />

      <div className="relative flex h-full min-h-[220px] items-center justify-center p-6">
        <div className="w-full max-w-[320px] rounded-3xl border border-yellow-200 bg-white/80 px-6 py-8 text-center shadow-soft backdrop-blur">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-secondary">
            Mali Creation
          </p>
          <p className="mt-4 text-4xl font-extrabold tracking-wide text-primary text-glow md:text-5xl">
            {label}
          </p>
          <p className="mt-3 text-sm font-bold text-textMuted">{title}</p>
          <div className="mx-auto mt-5 h-1.5 w-28 rounded-full bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-300 shadow-glow" />
        </div>
      </div>
    </div>
  );
};

export default ImagePlaceholder;
