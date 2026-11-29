import type { Metadata } from "next";
import ActionCard from "@/components/ActionCard";
import SectionHeading from "@/components/SectionHeading";
import StatCards from "@/components/StatCards";
import UserGreeting from "@/components/UserGreeting";

export const metadata: Metadata = {
  title: "Admin dashboard",
  description: "Manage vets, customers and pets in one place.",
};

const sections = [
  { title: "Manage pets", cards: [
    { title: "Add pet", description: "Put a pet up for adoption.", href: "/admin/pets/add", buttonText: "Add pet" },
    { title: "View, modify or remove pets", description: "Update pet details or remove a pet from inventory.", href: "/admin/pets", buttonText: "Manage pets" },
  ] },
  { title: "Manage vets", cards: [
    { title: "Add vet", description: "Register a new veterinarian.", href: "/admin/vets/add", buttonText: "Add vet" },
    { title: "View vets", description: "See all registered veterinarians.", href: "/admin/vets", buttonText: "View vets" },
    { title: "Remove vet", description: "Deactivate a veterinarian.", href: "/admin/vets/remove", buttonText: "Remove vet" },
  ] },
  { title: "Manage customers", cards: [
    { title: "View customers", description: "See all registered customers.", href: "/admin/customers", buttonText: "View customers" },
    { title: "Ban customers", description: "Ban or unban a customer account.", href: "/admin/customers/ban", buttonText: "Ban customers" },
  ] },
];

export default function AdminDashboardPage() {
  return (
    <>
      <UserGreeting subtitle="Manage vets, customersand pets in one place." />
      <StatCards role="admin" />
      <div className="space-y-10">
        {sections.map((s) => (
          <section key={s.title}>
            <SectionHeading title={s.title} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {s.cards.map((c) => <ActionCard key={c.title} {...c} />)}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
