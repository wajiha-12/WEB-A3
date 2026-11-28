import type { Metadata } from "next";
import CustomerTable from "@/components/CustomerTable";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Customers",
  description: "View all registered customers.",
};

export default function AdminCustomersPage() {
  return (
    <>
      <SectionHeading as="h1" title="Customers" />
      <CustomerTable mode="view" />
    </>
  );
}
