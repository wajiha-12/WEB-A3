"use client";


import Link from "next/link";
import { usePathname } from "next/navigation";

interface PanelNavProps {
  title: string;
  links: { href: string; label: string }[];
}

export default function PanelNav({ title, links }: PanelNavProps) {
  const pathname = usePathname();
  return (
    <nav aria-label={title} className="mb-8 rounded-2xl border border-brand-100 bg-white p-2">
      <ul className="flex flex-wrap gap-1">
        {links.map((l) => {
          const active = l.href === links[0].href ? pathname === l.href : pathname.startsWith(l.href);
          return (
            <li key={l.href}>
              <Link href={l.href} className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${active ? "bg-brand-600 text-white" : "text-brand-700 hover:bg-brand-100"}`}>{l.label}</Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
