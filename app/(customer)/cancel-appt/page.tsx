import type { Metadata } from "next";
import AppointmentList from "@/components/AppointmentList";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Cancel appointments",
  description: "Cancel appointments that are still waiting for vet approval.",
};

export default function CancelAppointmentsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <SectionHeading as="h1" title="Cancel appointments" subtitle="You can only cancel appointments that are pending vet approval." />
      <AppointmentList role="user" statuses={["Pending"]} mode="cancel" emptyMessage="No pending appointments that can be canceled." />
    </div>
  );
}
