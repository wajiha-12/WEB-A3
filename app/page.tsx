import type { Metadata } from "next";
import Button from "@/components/Button";
import PetCard from "@/components/PetCard";
import SectionHeading from "@/components/SectionHeading";
import { initialPets } from "@/data/pets";

export const metadata: Metadata = {
  title: "Home",
  description: "Meet adoptable dogs, cats, rabbits and birds, and book a vet visit in minutes with FurEver.",
};

const services = [
  { title: "Adopt", text: "Browse health-checked pets and adopt your new best friend.", href: "/adopt" },
  { title: "Rehome", text: "Can no longer keep your pet? Tell us and we will help find a loving home.", href: "/rehome" },
  { title: "Book a vet", text: "Choose a time, pick an available vet, and manage your appointments online.", href: "/book-appt" },
];

export default function HomePage() {
  const featured = initialPets.filter((p) => p.status === "Available").slice(0, 4);
  return (
    <div>
      <section>
        <h1>Someone at the shelter is waiting for you.</h1>
        <p>Adopt a pet, hand a pet to a loving home, and book vet visits once they are part of your family. Customers, vets and admins each get their own dashboard.</p>
        <div>
          <Button href="/adopt">Meet the pets</Button>
          <Button href="/signup" variant="secondary">Create an account</Button>
        </div>
      </section>

      <section>
        <SectionHeading title="Ready to meet you" subtitle="A few of the pets looking for a home this week." />
        <div>
          {featured.map((pet) => <PetCard key={pet.id} pet={pet} variant="compact" />)}
        </div>
      </section>

      <section>
        <SectionHeading title="What you can do here" />
        <div>
          {services.map((s) => (
            <div key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <div]><Button href={s.href} variant="secondary">{s.title}</Button></div>
            </div>
          ))}
        </div>
      </section>
    </div>

  );


}

