interface EmptyStateProps {
  title: string;
  description: string;
}

const EmptyState = ({ title, description }: EmptyStateProps) => {
  return (
    <div className="h-screen flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 py-16 text-center">
      <h2 className="text-2xl font-semibold text-white">{title}</h2>

      <p className="mt-2 text-slate-400">{description}</p>
    </div>
  );
};

export default EmptyState;