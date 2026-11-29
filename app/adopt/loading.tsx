export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading pets">
      <div className="mb-8 h-10 w-64 animate-pulse rounded bg-brand-100" />
      <div className="mb-6 h-24 animate-pulse rounded-2xl bg-brand-100" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => <div key={i} className="h-72 animate-pulse rounded-2xl bg-brand-100" />)}
      </div>
    </div>
  );
}
