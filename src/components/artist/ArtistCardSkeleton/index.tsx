const ArtistCardSkeleton = () => {
  return (
    <div className="animate-pulse overflow-hidden rounded-xl border border-slate-700 bg-slate-900">
      <div className="h-60 bg-slate-700" />

      <div className="space-y-3 p-4">
        <div className="h-5 w-3/4 rounded bg-slate-700" />
        <div className="h-4 w-1/2 rounded bg-slate-700" />
        <div className="h-4 w-1/3 rounded bg-slate-700" />
        <div className="h-5 w-1/2 rounded bg-slate-700" />
        <div className="h-10 rounded-lg bg-slate-700" />
      </div>
    </div>
  );
};

export default ArtistCardSkeleton;