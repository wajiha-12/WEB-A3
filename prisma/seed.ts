import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { initialAppointments } from "../data/appointments";
import { initialCustomers } from "../data/customers";
import { initialPets } from "../data/pets";
import { initialVets, specialities } from "../data/vets";

// Fills an empty database with the demo data the front end was built with.
// Running it again wipes the collections first, so it is safe to repeat.
// Test logins:  admin@furever.com / Admin@123   vets / Vet@1234   customers / User@1234

const prisma = new PrismaClient();

async function main() {
  await prisma.appointment.deleteMany();
  await prisma.pet.deleteMany();
  await prisma.vetProfile.deleteMany();
  await prisma.customerProfile.deleteMany();
  await prisma.speciality.deleteMany();
  await prisma.user.deleteMany();

  const [adminHash, vetHash, userHash] = await Promise.all([
    bcrypt.hash("Admin@123", 10), bcrypt.hash("Vet@1234", 10), bcrypt.hash("User@1234", 10),
  ]);

  await prisma.user.create({ data: { email: "admin@furever.com", name: "Admin", role: "ADMIN", passwordHash: adminHash } });

  const specialityIds = new Map<string, string>();
  for (const name of specialities) {
    specialityIds.set(name, (await prisma.speciality.create({ data: { name } })).id);
  }

  // old demo ids (v1, u1, "5"...) -> real database ids
  const ids = new Map<string, string>();

  for (const v of initialVets) {
    const user = await prisma.user.create({
      data: {
        email: v.email, name: v.name, role: "VET", passwordHash: vetHash,
        vetProfile: {
          create: {
            experienceYears: v.experienceYears, bio: v.bio, phoneNumber: v.phoneNumber, active: v.status === "Active",
            specialities: { connect: { id: specialityIds.get(v.speciality)! } },
          },
        },
      },
    });
    ids.set(v.id, user.id);
  }

  for (const c of initialCustomers) {
    const user = await prisma.user.create({
      data: {
        email: c.email, name: c.name, role: "CUSTOMER", passwordHash: userHash,
        customerProfile: { create: { dateOfBirth: c.dateOfBirth, phoneNumber: c.phoneNumber, address: c.address, banned: c.banned } },
      },
    });
    ids.set(c.id, user.id);
  }

  for (const p of initialPets) {
    const pet = await prisma.pet.create({
      data: {
        name: p.name, species: p.species, breed: p.breed, age: p.age, status: p.status, image: p.image,
        description: p.description, adoptionDate: p.adoptionDate ?? null,
        adoptedById: p.adoptedBy ? ids.get(p.adoptedBy) : null,
      },
    });
    ids.set(p.id, pet.id);
  }

  for (const a of initialAppointments) {
    await prisma.appointment.create({
      data: {
        customerId: ids.get(a.userId)!, vetId: ids.get(a.vetId)!, petId: ids.get(a.petId)!,
        date: a.date, startTime: a.startTime, endTime: a.endTime, reason: a.reason,
        medicalHistory: a.medicalHistory, notes: a.notes, status: a.status,
      },
    });
  }

  const [users, pets, appointments] = await Promise.all([prisma.user.count(), prisma.pet.count(), prisma.appointment.count()]);
  console.log(`Seeded ${users} users, ${pets} pets and ${appointments} appointments.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
