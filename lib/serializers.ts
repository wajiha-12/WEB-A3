import type { Prisma } from "@prisma/client";
import type { Appointment, Customer, Pet, SessionUser, Vet } from "@/types";
import type { DbRole, Viewer } from "@/lib/server-types";

// Turns database rows into the exact shapes the front end already uses.
// Password hashes are never selected or copied here.

export const vetInclude = { vetProfile: { include: { specialities: true } } } satisfies Prisma.UserInclude;
export const customerInclude = { customerProfile: true } satisfies Prisma.UserInclude;
export const appointmentInclude = {
  customer: { select: { name: true } },
  pet: { select: { name: true } },
} satisfies Prisma.AppointmentInclude;

type VetRow = Prisma.UserGetPayload<{ include: typeof vetInclude }>;
type CustomerRow = Prisma.UserGetPayload<{ include: typeof customerInclude }>;
type AppointmentRow = Prisma.AppointmentGetPayload<{ include: typeof appointmentInclude }>;

export const roleForClient = (role: DbRole): SessionUser["role"] =>
  role === "ADMIN" ? "admin" : role === "VET" ? "vet" : "user";

export const toSessionUser = (v: Viewer): SessionUser => ({ id: v.id, name: v.name, email: v.email, role: roleForClient(v.role) });

export function toPet(p: Prisma.PetGetPayload<object>, viewer: Viewer | null): Pet {
  // Only the owner and admins can see who adopted a pet.
  const canSeeOwner = viewer && (viewer.role === "ADMIN" || viewer.id === p.adoptedById);
  return {
    id: p.id, name: p.name, species: p.species, breed: p.breed, age: p.age, status: p.status,
    image: p.image, description: p.description,
    ...(canSeeOwner && p.adoptedById ? { adoptedBy: p.adoptedById } : {}),
    ...(p.adoptionDate ? { adoptionDate: p.adoptionDate } : {}),
  };
}

export const toVet = (u: VetRow): Vet => ({
  id: u.id, name: u.name, email: u.email,
  speciality: u.vetProfile?.specialities[0]?.name ?? "",
  experienceYears: u.vetProfile?.experienceYears ?? 0,
  bio: u.vetProfile?.bio ?? "",
  phoneNumber: u.vetProfile?.phoneNumber ?? "",
  status: u.vetProfile?.active === false ? "Inactive" : "Active",
});

export const toCustomer = (u: CustomerRow): Customer => ({
  id: u.id, name: u.name, email: u.email,
  dateOfBirth: u.customerProfile?.dateOfBirth ?? "",
  phoneNumber: u.customerProfile?.phoneNumber ?? "",
  address: u.customerProfile?.address ?? "",
  banned: u.customerProfile?.banned ?? false,
});

export const toAppointment = (a: AppointmentRow): Appointment => ({
  id: a.id, userId: a.customerId, userName: a.customer.name, vetId: a.vetId,
  petId: a.petId, petName: a.pet.name, date: a.date, startTime: a.startTime, endTime: a.endTime,
  reason: a.reason, medicalHistory: a.medicalHistory, notes: a.notes, status: a.status,
});
