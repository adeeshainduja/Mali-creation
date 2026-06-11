import ImagePlaceholder from "./ImagePlaceholder";

type ModalItem = {
  title: string;
  categoryName?: string;
  imageUrl?: string;
  label?: string;
};

type ImageModalProps = {
  item: ModalItem | null;
  onClose: () => void;
};

const ImageModal = ({ item, onClose }: ImageModalProps) => {
  if (!item) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-primary/30 px-4 py-8 backdrop-blur-sm">
      <div className="w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-glow">
        <div className="flex items-center justify-between border-b border-yellow-100 px-6 py-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              {item.categoryName || "Custom LED Board"}
            </p>
            <h2 className="text-2xl font-extrabold text-textMain">
              {item.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-yellow-200 px-4 py-2 text-sm font-bold text-primary"
          >
            Close
          </button>
        </div>

        <div className="max-h-[70vh] bg-yellow-50">
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.title}
              className="max-h-[70vh] w-full object-contain"
            />
          ) : (
            <ImagePlaceholder
              label={item.label || "LED"}
              title={item.title}
              className="min-h-[420px] rounded-none"
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageModal;
