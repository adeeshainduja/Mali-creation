type EmptyStateProps = {
  title: string;
  message: string;
};

const EmptyState = ({ title, message }: EmptyStateProps) => {
  return (
    <div className="rounded-3xl border border-yellow-100 bg-white p-8 text-center shadow-soft">
      <p className="text-lg font-extrabold text-textMain">{title}</p>
      <p className="mt-2 text-sm leading-6 text-textMuted">{message}</p>
    </div>
  );
};

export default EmptyState;
