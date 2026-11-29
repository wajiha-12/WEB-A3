"use client";

//counts are derived from live shared state, so they change when appointments, pets or vets are updated elsewhere in the app

import { useApp } from "@/context/AppContext";

interface StatCardsProps {
  role: "user" | "vet" | "admin";
}

export default function StatCards({ role }: StatCardsProps) {
  const { user, pets, vets, customers, appointments } = useApp();
  const mine = appointments.filter((a) => (role === "vet" ? a.vetId === user?.id : a.userId === user?.id));

  const stats: { label: string; value: number }[] =
    role === "admin"
      ? [
          { label: "Pets in system", value: pets.length },
          { label: "Available to adopt", value: pets.filter((p) => p.status === "Available").length },
          { label: "Active vets", value: vets.filter((v) => v.status === "Active").length },
          { label: "Customers", value: customers.length },
        ]
      : role === "vet"
        ? [
            { label: "Waiting for approval", value: mine.filter((a) => a.status === "Pending").length },
            { label: "Approved", value: mine.filter((a) => a.status === "Approved").length },
            { label: "Completed", value: mine.filter((a) => a.status === "Done").length },
          ]
        : [
            { label: "My adopted pets", value: pets.filter((p) => p.adoptedBy === user?.id).length },
            { label: "Upcoming appointments", value: mine.filter((a) => a.status === "Pending" || a.status === "Approved").length },
            { label: "Completed visits", value: mine.filter((a) => a.status === "Done").length },
          ];

  return (
    <dl className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="rounded-2xl bg-brand-900 p-5 text-white">
          <dd className="text-3xl font-bold text-sun">{s.value}</dd>
          <dt className="mt-1 text-sm text-brand-100">{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}
