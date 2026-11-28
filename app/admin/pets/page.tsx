import type { Metadata } from "next";
import AdminPetManager from "@/components/AdminPetManager";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Manage pets",
  description: "View, modify or remove pets in the inventory.",
};

export default function AdminPetsPage() {
  return (
    <>
      <SectionHeading as="h1" title="Manage pets" subtitle="Search, modify or remove any pet." />
      <AdminPetManager />
    </>
  );
}
