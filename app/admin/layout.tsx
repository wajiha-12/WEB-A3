import PanelNav from "@/components/PanelNav";
import RoleGuard from "@/components/RoleGuard";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/pets", label: "Pets" },
  { href: "/admin/pets/add", label: "Add pet" },
  { href: "/admin/vets", label: "Vets" },
  { href: "/admin/vets/add", label: "Add vet" },
  { href: "/admin/vets/remove", label: "Remove vet" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/customers/ban", label: "Ban" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard role="admin">
      <PanelNav title="Admin menu" links={links} />
      {children}
    </RoleGuard>
  );
}
