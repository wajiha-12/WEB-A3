import Button from "@/components/Button";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <p className="text-5xl">🐾</p>
      <h1 className="mt-4 text-3xl font-bold text-brand-900">We could not find that page</h1>
      <p className="mx-auto mt-2 max-w-md text-brand-700">The pet or page you are looking for may have moved or never existed.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Button href="/">Go home</Button>
        <Button href="/adopt" variant="secondary">Browse pets</Button>
      </div>
    </div>
  );
}
