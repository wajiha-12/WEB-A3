"use client";

import Button from "@/components/Button";

// Shown when a page fails while loading data. It never shows the technical error.
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div role="alert" className="mx-auto max-w-md rounded-2xl border border-dashed border-brand-200 p-10 text-center">
      <p className="mb-2 text-lg font-semibold text-brand-900">Something went wrong</p>
      <p className="mb-6 text-brand-700">We could not load this page. Please try again in a moment.</p>
      <div className="flex justify-center gap-3">
        <Button onClick={reset}>Try again</Button>
        <Button href="/" variant="secondary">Go home</Button>
      </div>
    </div>
  );
}
