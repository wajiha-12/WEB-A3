import PanelNav from "@/components/PanelNav";
import RoleGuard from "@/components/RoleGuard";

const links = [
  { href: "/vet", label: "Dashboard" },
  { href: "/vet/appointments", label: "Appointments" },
  { href: "/vet/appointments/waiting", label: "Approve" },
  { href: "/vet/appointments/pending", label: "Mark done" },
  { href: "/vet/appointments/past", label: "Past" },
  { href: "/vet/pets", label: "Pets" },
  { href: "/vet/profile", label: "Profile" },
];

export default function VetLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard role="vet">
      <PanelNav title="Vet menu" links={links} />
      {children}
    </RoleGuard>
  );
}
