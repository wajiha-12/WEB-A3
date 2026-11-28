import type { Metadata } from "next";
import BookingWizard from "@/components/BookingWizard";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title:"Book appointment",
  description:"Pick your pet, a time and an available vet, then book a visit",
};

export default function BookAppointmentPage() {
  return (
    <div>
      <SectionHeading as="h1" title="Book appointment"/>
      <BookingWizard />
    </div>

  );
}
