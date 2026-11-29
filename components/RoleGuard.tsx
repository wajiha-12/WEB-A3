"use client";


import type { ReactNode } from "react";
import Button from "@/components/Button";
import { useApp } from "@/context/AppContext";
import type { Role } from "@/types";

interface RoleGuardProps {
  role: Role;
  children: ReactNode;
}

const labels: Record<Role, string> = { user: "a customer", vet: "a vet", admin: "an admin" };

export default function RoleGuard({ role, children }: RoleGuardProps) {
  const { user } = useApp();
  if (user?.role === role) return <>{children}</>;
  return (
    <div className="mx-auto max-w-md rounded-2xl border border-dashed border-brand-200 p-10 text-center">
      <p className="mb-2 text-lg font-semibold text-brand-900">{user ? "This area is not for your account" : "Please log in"}</p>
      <p className="mb-6 text-brand-700">{user ? `You are logged in as ${labels[user.role]}. This page is for ${labels[role]}.` : `Log in as ${labels[role]} to see this page.`}</p>
      <Button href="/login">Go to log in</Button>
    </div>
  );
}
