import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import StatusBadge from "@/components/StatusBadge";
import type { Pet } from "@/types";

interface PetCardProps {
  pet: Pet;
  //compact hides breed and age
  variant?: "default" | "compact";
  //Extra buttons rendered under the card.... Modify/Remove for admins
  actions?: ReactNode;
}

export default function PetCard({ pet, variant = "default", actions }: PetCardProps) {
  const compact= variant === "compact";
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      
      <div className="relative aspect-[4/3] w-full">
        <Image src={pet.image} alt={`${pet.name}, a ${pet.breed}`} fill sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 100vw" className="object-cover" />
      </div>
      
      <div className="flex flex-1 flex-col gap-2 p-4">
       
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-brand-900">{pet.name}</h3>
          <StatusBadge status={pet.status} />
        </div>
       
        <p className="text-sm text-brand-700/80">{compact ? pet.species : `${pet.breed} · ${pet.age} ${pet.age === 1 ? "year" : "years"}`}</p>
       
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Link href={`/adopt/${pet.id}`} className="inline-flex flex-1 justify-center rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700">
            {pet.status === "Available" ? `Meet ${pet.name}` : "View details"}
          </Link>
          {actions}
        
        </div>
      </div>
    </article>
  );
}
