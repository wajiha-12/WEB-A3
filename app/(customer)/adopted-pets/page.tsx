import type { Metadata } from "next";
import PetBrowser from "@/components/PetBrowser";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "My adopted pets",
  description: "The pets you have adopted through FurEver.",
};

export default function AdoptedPetsPage() {
  return (
    <>
      <SectionHeading as="h1" title="My adopted pets" />
      <PetBrowser source="adopted" emptyMessage="You haven’t adopted any pets yet. Visit the Adopt page to meet some." />
    </>
  );
}
