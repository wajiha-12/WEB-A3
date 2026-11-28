import type { Metadata } from "next";
import ProfileForm from "@/components/ProfileForm";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title:"My profile",
  description:"View and update your personal details",
};

export default function CustomerProfilePage() {
  return (
    <div >

      <SectionHeading as="h1" title="My profile" />
      <ProfileForm role="user" />

    </div>

  );
}
