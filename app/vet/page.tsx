import type { Metadata } from "next";
import ActionCard from "@/components/ActionCard";
import SectionHeading from "@/components/SectionHeading";
import StatCards from "@/components/StatCards";
import UserGreeting from "@/components/UserGreeting";

export const metadata: Metadata = {
  title: "Vet dashboard",
  description: "Manage your appointments, pets and vet profile.",
};

const sections = [
  { title: "Appointments", cards: [
    { title: "All appointment types", description: "Waiting, approved and past appointments in one place.", href: "/vet/appointments", buttonText: "View" },
    { title: "Approve appointments", description: "Approve or reject requests from customers.", href: "/vet/appointments/waiting", buttonText: "Approve" },
    { title: "Mark done and add notes", description: "Record visit notes and complete approved appointments.", href: "/vet/appointments/pending", buttonText: "Mark done" },
    { title: "Past appointments", description: "Search completed visits and read your notes.", href: "/vet/appointments/past", buttonText: "View" },
  ] },
  { title: "Pets", cards: [
    { title: "View pets", description: "Browse every pet in the system and its status.", href: "/vet/pets", buttonText: "View" },
  ] },
  { title: "Profile", cards: [
    { title: "Edit profile", description: "Update your speciality, experience and bio.", href: "/vet/profile", buttonText: "Edit" },
  ] },
];

export default function VetDashboardPage() {
  return (
    <>
      <UserGreeting subtitle="Manage your appointments, pets, and vet profile in one place." />
      <StatCards role="vet" />
      <div>
        {sections.map((s) => (
          <section key={s.title}>
            <SectionHeading title={s.title} />

            <div>
              {s.cards.map((c) => <ActionCard key={c.title} {...c} />)}
            </div>
            
          </section>
        ))}
      </div>
    </>
  );
}
