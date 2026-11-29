import type { Metadata } from "next";
import AppointmentList from "@/components/AppointmentList";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Past appointments",
  description: "Search completed appointments and read visit notes.",
};

export default function PastAppointmentsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <SectionHeading as="h1" title="Past appointments" subtitle="Completed visits, newest first." />
      <AppointmentList role="vet" statuses={["Done"]} mode="view" emptyMessage="No past appointments found." newestFirst />
    </div>
  );
}
