import type { Metadata } from "next";
import AppointmentList from "@/components/AppointmentList";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Upcoming appointments",
  description: "See your pending and approved vet appointments.",
};

export default function UpcomingAppointmentsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <SectionHeading as="h1" title="My appointments" subtitle="Pending visits wait for vet approval. Approved visits are confirmed." />
      <AppointmentList role="user" statuses={["Pending", "Approved"]} mode="view" emptyMessage="No upcoming appointments found 😿" />
    </div>
  );
}
