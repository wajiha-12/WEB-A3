import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PetDetail from "@/components/PetDetail";
import { prisma } from "@/lib/prisma";

interface PageProps {
  params: Promise<{ id: string }>;
}

// Server Component: looks the pet up in the database. A malformed or unknown id shows the not found page.
async function findPet(id: string) {
  if (!/^[a-f\d]{24}$/i.test(id)) return null;
  return prisma.pet.findUnique({ where: { id }, select: { name: true, age: true, breed: true, description: true } });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const pet = await findPet(id);
  if (!pet) return { title: "Pet not found" };
  return { title: pet.name, description: `${pet.name} is a ${pet.age}-year-old ${pet.breed}. ${pet.description}` };
}

export default async function PetDetailPage({ params }: PageProps) {
  const { id } = await params;
  if (!(await findPet(id))) notFound();
  return <PetDetail id={id} />;
}
