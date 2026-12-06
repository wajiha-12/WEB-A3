export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <div className="mb-8 h-10 w-64 animate-pulse rounded bg-brand-100" />
      <div className="h-64 animate-pulse rounded-2xl bg-brand-100" />
    </div>
  );
}
