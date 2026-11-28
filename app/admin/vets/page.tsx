import type { Metadata } from "next";
import VetBrowser from "@/components/VetBrowser";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Veterinarians",
  description: "View all registered veterinarians.",
};

export default function AdminVetsPage() {
  return (
    <>
      <SectionHeading as="h1" title="Veterinarians" subtitle="Search and sort every registered vet." />
      <VetBrowser mode="view" />
    </>
  );
}
