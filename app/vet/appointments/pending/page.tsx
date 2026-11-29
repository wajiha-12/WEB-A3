import type { Metadata } from "next";
import AppointmentList from "@/components/AppointmentList";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Approved appointments",
  description: "Add notes and mark approved appointments as done.",
};

export default function ApprovedAppointmentsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <SectionHeading as="h1" title="Approved appointments" subtitle="Add visit notes to complete an appointment." />
      <AppointmentList role="vet" statuses={["Approved"]} mode="complete" emptyMessage="No approved appointments to complete." />
    </div>
  );
}
