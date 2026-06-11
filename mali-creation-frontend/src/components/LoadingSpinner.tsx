type LoadingSpinnerProps = {
  label?: string;
};

const LoadingSpinner = ({ label = "Loading..." }: LoadingSpinnerProps) => {
  return (
    <div className="flex items-center justify-center gap-3 rounded-3xl border border-yellow-100 bg-white/80 p-8 text-primary shadow-soft">
      <span className="h-6 w-6 animate-spin rounded-full border-4 border-yellow-200 border-t-primary" />
      <span className="font-semibold">{label}</span>
    </div>
  );
};

export default LoadingSpinner;
