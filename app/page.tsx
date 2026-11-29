import type { Metadata } from "next";
import Button from "@/components/Button";
import PetCard from "@/components/PetCard";
import SectionHeading from "@/components/SectionHeading";
import { initialPets } from "@/data/pets";

export const metadata: Metadata = {
  title: "Home",
  description: "Meet adoptable dogs, cats, rabbits and birdsand book a vet visit in minutes with FurEver.",
};

const services = [
  { title: "Adopt", text: "Browse health-checked pets and adopt your new best friend.", href: "/adopt" },
  { title: "Rehome", text: "Can no longer keep your pet? Tell us and we will help find a loving home.", href: "/rehome" },
  { title: "Book a vet", text: "Choose a time, pick an available vetand manage your appointments online.", href: "/book-appt" },
];

export default function HomePage() {
  const featured = initialPets.filter((p) => p.status === "Available").slice(0, 4);
  return (
    <div className="space-y-16">
      <section className="rounded-3xl bg-brand-900 px-6 py-14 text-white sm:px-12">
        <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">Someone at the shelter is waiting for you.</h1>
        <p className="mt-4 max-w-xl text-brand-100">Adopt a pet, hand a pet to a loving  home and book  vet visits once they are part of your family</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/adopt">Meet the pets</Button>
          <Button href="/signup" variant="secondary">Create an account</Button>
        </div>
      </section>

      <section>
        <SectionHeading title="Ready to meet you" subtitle="A few of the pets looking for a home " />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((pet) => <PetCard key={pet.id} pet={pet} variant="compact" />)}
        </div>
      </section>

      <section>
        <SectionHeading title="What you can do here" />
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="flex flex-col gap-3 rounded-2xl border border-brand-100 bg-white p-6">
              <h3 className="text-lg font-semibold text-brand-900">{s.title}</h3>
              <p className="text-sm text-brand-900/80">{s.text}</p>
              <div className="mt-auto"><Button href={s.href} variant="secondary">{s.title}</Button></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
