export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading pet" className="grid gap-8 md:grid-cols-2">
      <div className="aspect-[4/3] animate-pulse rounded-2xl bg-brand-100" />
      <div className="space-y-4">
        <div className="h-10 w-2/3 animate-pulse rounded bg-brand-100" />
        <div className="h-24 animate-pulse rounded bg-brand-100" />
      </div>
    </div>
  );
}
