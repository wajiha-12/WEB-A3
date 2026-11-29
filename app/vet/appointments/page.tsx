import type { Metadata } from "next";
import ActionCard from "@/components/ActionCard";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Appointments",
  description: "Choose which appointments to view.",
};

export default function VetAppointmentsPage() {
  return (
    <>
      <SectionHeading as="h1" title="Appointments" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <ActionCard title="Waiting appointments" description="Requests that need your approval." href="/vet/appointments/waiting" buttonText="View" />
        <ActionCard title="Approved appointments" description="Upcoming visits you have approved." href="/vet/appointments/pending" buttonText="View" />
        <ActionCard title="Past appointments" description="Completed visits and your notes." href="/vet/appointments/past" buttonText="View" />
      </div>
    </>
  );
}
