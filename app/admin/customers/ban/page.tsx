import type { Metadata } from "next";
import CustomerTable from "@/components/CustomerTable";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Ban customers",
  description: "Ban or unban customer accounts.",
};

export default function BanCustomersPage() {
  return (
    <>
      <SectionHeading as="h1" title="Ban customers" subtitle="Banned customers cannot log in." />
      <CustomerTable mode="ban" />
    </>
  );
}
