import type { Metadata } from "next";
import VetForm from "@/components/VetForm";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Add vet",
  description: "Register a new veterinarian.",
};

export default function AddVetPage() {
  return (
    <div>
      <SectionHeading as="h1" title="Add vet" />
      <VetForm />
    </div>
  );
}
