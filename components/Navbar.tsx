"use client";



import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/context/AppContext";

const dashboardFor = { user: "/customer", vet: "/vet", admin: "/admin" } as const;

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { user, logout } = useApp();

  const links = [
    { href: "/", label: "Home" },
    { href: "/adopt", label: "Adopt" },
    { href: "/about", label: "About" },
    ...(user ? [{ href: dashboardFor[user.role], label: "My dashboard" }] : []),
  ];

  const linkCls = (href: string) =>
    `rounded-md px-3 py-2 text-sm font-medium transition-colors ${(href === "/" ? pathname === "/" : pathname.startsWith(href)) ? "bg-white/20 text-sun" : "text-white hover:bg-white/10"}`;

  return (
    <header className="sticky top-0 z-40 bg-brand-900 shadow-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3" aria-label="Main">
        <Link href="/" className="text-xl font-bold tracking-wide text-white">🐾 FurEver</Link>
        <button type="button" className="rounded p-2 text-white md:hidden" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>
          {open ? "✕" : "☰"}
        </button>
        
        <div className={`${open ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-1 bg-brand-900 p-4 md:static md:flex md:w-auto md:flex-row md:items-center md:p-0`}>
          {links.map((l) => <Link key={l.href} href={l.href} className={linkCls(l.href)} onClick={() => setOpen(false)}>{l.label}</Link>)}
          {user ? (
            <button type="button" onClick={() => { logout(); setOpen(false); router.push("/"); }} className="rounded-md bg-sun px-3 py-2 text-left text-sm font-semibold text-brand-900">
              Log out ({user.name.split(" ").slice(-1)[0]})
            </button>
          ) : (
            <>
              <Link href="/login" onClick={() => setOpen(false)} className="rounded-md px-3 py-2 text-sm font-medium text-white hover:bg-white/10">Log in</Link>
              <Link href="/signup" onClick={() => setOpen(false)} className="rounded-md bg-sun px-3 py-2 text-sm font-semibold text-brand-900">Sign up</Link>
            </>
            
          )}
        </div>

      </nav>
    </header>
  );
}
