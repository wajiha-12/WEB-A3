import type { Metadata } from "next";
import ProfileForm from "@/components/ProfileForm";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Vet profile",
  description: "View and update your vet profile.",
};

export default function VetProfilePage() {
  return (
    <div className="mx-auto max-w-3xl">
      <SectionHeading as="h1" title="My profile" />
      <ProfileForm role="vet" />
    </div>
  );
}
