export default function Loading() {
  return (
    <div className="min-h-[60vh] bg-white pt-32">
      <div className="container-shell">
        <div className="h-4 w-40 animate-pulse rounded-sm bg-surface-strong" />
        <div className="mt-6 h-12 max-w-xl animate-pulse rounded-sm bg-surface-strong" />
        <div className="mt-4 h-5 max-w-2xl animate-pulse rounded-sm bg-surface-strong" />
      </div>
    </div>
  );
}
