import PanelNav from "@/components/PanelNav";
import RoleGuard from "@/components/RoleGuard";

const links = [
  { href: "/customer", label: "Dashboard" },
  { href: "/adopted-pets", label: "My pets" },
  { href: "/rehome", label: "Rehome" },
  { href: "/book-appt", label: "Book" },
  { href: "/upcoming-appt", label: "Upcoming" },
  { href: "/cancel-appt", label: "Cancel" },
  { href: "/modify-appt", label: "Reschedule" },
  { href: "/profile", label: "Profile" },
];

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <RoleGuard role="user">
      <PanelNav title="Customer menu" links={links} />
      {children}
    </RoleGuard>
  );
}
