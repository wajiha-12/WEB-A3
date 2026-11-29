import type { Metadata } from "next";
import ActionCard from "@/components/ActionCard";
import SectionHeading from "@/components/SectionHeading";
import StatCards from "@/components/StatCards";
import UserGreeting from "@/components/UserGreeting";

export const metadata: Metadata = {
  title: "Customer dashboard",
  description: "Appointments, pets and profile management in one place.",
};

const sections = [
  { title: "Pet actions", cards: [
    { title: "Adopt a pet", description: "Looking for a furry companion to warm your lap?", href: "/adopt", buttonText: "Adopt" },
    { title: "My adopted pets", description: "See the pets that are part of your family.", href: "/adopted-pets", buttonText: "View" },
    { title: "Rehome a pet", description: "Allergic? Traveling? Hand your pet to a loving home.", href: "/rehome", buttonText: "Rehome" },
  ] },
  { title: "Appointments", cards: [
    { title: "Book appointment", description: "Bring your pet in for a check-up.", href: "/book-appt", buttonText: "Book" },
    { title: "Upcoming appointments", description: "See when your pets are due for a visit.", href: "/upcoming-appt", buttonText: "View" },
    { title: "Cancel appointment", description: "Plans changed? Cancel a pending visit.", href: "/cancel-appt", buttonText: "Cancel" },
    { title: "Reschedule appointment", description: "Move a pending visit to a new date or time.", href: "/modify-appt", buttonText: "Reschedule" },
  ] },
  { title: "Profile", cards: [
    { title: "Edit profile", description: "Update your personal details.", href: "/profile", buttonText: "Edit" },
  ] },
];

export default function CustomerDashboardPage() {
  return (
    <>
      <UserGreeting subtitle="Appointments, petsand profile management in one place." />
      <StatCards role="user" />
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
