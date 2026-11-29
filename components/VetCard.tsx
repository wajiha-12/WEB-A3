import type { ReactNode } from "react";
import StatusBadge from "@/components/StatusBadge";
import type { Vet } from "@/types";

interface VetCardProps {
  vet: Vet;
  actions?: ReactNode;
  showContact?: boolean;
}

export default function VetCard({ vet, actions, showContact = false }: VetCardProps) {
  const initials = vet.name.replace("Dr. ", "").split(" ").map((n) => n[0]).join("");
  return (
    <article className="flex flex-col gap-3 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-4">
        <div aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-100 text-lg font-bold text-brand-700">{initials}</div>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-brand-900">{vet.name}</h3>
          <p className="text-sm text-brand-700/80">{vet.speciality}</p>
        </div>
        <StatusBadge status={vet.status} />
      </div>
      <p className="text-sm text-brand-900/80">{vet.bio}</p>
      <dl className="grid grid-cols-2 gap-2 text-sm text-brand-700">
        <div><dt className="font-medium">Experience</dt><dd>{vet.experienceYears} years</dd></div>
        {showContact && <div><dt className="font-medium">Phone</dt><dd>{vet.phoneNumber}</dd></div>}
        {showContact && <div className="col-span-2"><dt className="font-medium">Email</dt><dd className="break-all">{vet.email}</dd></div>}
      </dl>
      {actions && <div className="mt-auto flex flex-wrap gap-2">{actions}</div>}
    </article>
  );
}
