import type { Metadata } from "next";
import PetBrowser from "@/components/PetBrowser";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Pets",
  description: "Browse every pet in the FurEver system.",
};

export default function VetPetsPage() {
  return (
    <>
      <SectionHeading as="h1" title="Pets" subtitle="Every pet in the system and its adoption status." />
      <PetBrowser />
    </>
  );
}
