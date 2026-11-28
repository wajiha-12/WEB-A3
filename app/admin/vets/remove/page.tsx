import type { Metadata } from "next";
import VetBrowser from "@/components/VetBrowser";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Remove vet",
  description: "Deactivate a veterinarian.",
};

export default function RemoveVetPage() {
  return (
    <>
      <SectionHeading as="h1" title="Remove veterinarian" subtitle="Vets with pending or approved appointments cannot be deactivated." />
      <VetBrowser mode="remove" />
    </>
  );
}
