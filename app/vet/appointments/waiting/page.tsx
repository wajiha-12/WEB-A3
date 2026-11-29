import type { Metadata } from "next";
import AppointmentList from "@/components/AppointmentList";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Waiting appointments",
  description: "Approve or reject appointment requests.",
};

export default function WaitingAppointmentsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <SectionHeading as="h1" title="Waiting appointments" subtitle="Customers are waiting for your decision." />
      <AppointmentList role="vet" statuses={["Pending"]} mode="decide" emptyMessage="No appointments are waiting for approval." />
    </div>
  );
}
