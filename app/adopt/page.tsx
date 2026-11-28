import type { Metadata } from "next";
import PetBrowser from "@/components/PetBrowser";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Adopt a pet",
  description: "Search, filter and sort dogs, cats, rabbits and birds looking for a new home.",
};

export default function AdoptPage() {
  return (
    <>
      <SectionHeading as="h1" title="Pets" subtitle="Search by name, breed or status, filter by species, and sort the list." />
      <PetBrowser />
    </>
  );
}
