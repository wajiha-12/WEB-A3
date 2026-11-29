import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PetDetail from "@/components/PetDetail";
import { initialPets } from "@/data/pets";
import { getPetById } from "@/lib/utils";

interface PageProps {
  params: Promise<{ id: string }>;
}

// Pets created while the app is running (ids start with "new-") only exist in
// client state, so the server cannot check them. Every other id must be a seed pet.
const isRuntimePet = (id: string) => id.startsWith("new-");

export function generateStaticParams() {
  return initialPets.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const pet = getPetById(id);
  if (!pet) return { title: isRuntimePet(id) ? "Pet details" : "Pet not found" };
  return { title: pet.name, description: `${pet.name} is a ${pet.age}-year-old ${pet.breed}. ${pet.description}` };
}

export default async function PetDetailPage({ params }: PageProps) {
  const { id } = await params;
  if (!getPetById(id) && !isRuntimePet(id)) notFound();
  return <PetDetail id={id} />;
}
