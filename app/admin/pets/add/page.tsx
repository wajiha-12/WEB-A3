import type { Metadata } from "next";
import PetForm from "@/components/PetForm";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Add pet",
  description: "Put a pet up for adoption.",
};

export default function AddPetPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <SectionHeading as="h1" title="Add pet for adoption" />
      <PetForm mode="admin" />
    </div>
  );
}
