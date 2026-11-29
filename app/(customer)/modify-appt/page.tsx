import type { Metadata } from "next";
import AppointmentList from "@/components/AppointmentList";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Reschedule appointments",
  description: "Move a pending appointment to a new date or time.",
};

export default function ModifyAppointmentsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <SectionHeading as="h1" title="Reschedule appointments" subtitle="You can reschedule appointments that are pending vet approval." />
      <AppointmentList role="user" statuses={["Pending"]} mode="modify" emptyMessage="No pending appointments that can be rescheduled." />
    </div>
  );
}
