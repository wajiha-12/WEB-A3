import bcrypt from "bcryptjs";
import { Prisma, type AppointmentStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { defaultPetImage, todayISO } from "@/lib/utils";
import { ok, fail, type Fail, type Ok, type Result, type Viewer, type DbRole } from "@/lib/server-types";
import {
  adoptSchema, appointmentActionSchema, appointmentCreateSchema, appointmentQuerySchema, customerUpdateSchema,
  objectId, parse, petInputSchema, petQuerySchema, petUpdateSchema, registerSchema,
  vetInputSchema, vetUpdateSchema,
} from "@/lib/validation";
import {
  appointmentInclude, customerInclude, toAppointment, toCustomer, toPet, toVet, vetInclude,
} from "@/lib/serializers";

// All business rules live here. Route Handlers and Server Actions only call
// these functions, so a rule cannot be skipped by using the other entry point.

const ACTIVE: AppointmentStatus[] = ["Pending", "Approved"];

/* ---------- small helpers ---------- */

// null when allowed, otherwise the right failure (401 not logged in, 403 wrong role).
function requireRole(viewer: Viewer | null, ...roles: DbRole[]): Fail | null {
  if (!viewer) return fail(401, "Please log in to continue.");
  if (!roles.includes(viewer.role)) return fail(403, "You do not have permission to do this.");
  return null;
}

const badId = (id: string) => !objectId.safeParse(id).success;

const isUniqueError = (e: unknown) => e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002";

// Does the vet already have an active appointment overlapping this slot?
async function vetIsBusy(vetId: string, date: string, start: string, end: string, ignoreId?: string) {
  const clash = await prisma.appointment.findFirst({
    where: {
      vetId, date, status: { in: ACTIVE },
      startTime: { lt: end }, endTime: { gt: start },
      ...(ignoreId ? { id: { not: ignoreId } } : {}),
    },
    select: { id: true },
  });
  return clash !== null;
}

/* ---------- accounts ---------- */

export async function registerUser(input: unknown): Promise<Result<{ id: string }>> {
  const p = parse(registerSchema, input);
  if (p.ok === false) return p;
  const { name, email, password, dateOfBirth } = p.data;
  if (await prisma.user.findUnique({ where: { email }, select: { id: true } })) {
    return fail(409, "An account with this email already exists.");
  }
  try {
    const user = await prisma.user.create({
      data: {
        name, email, role: "CUSTOMER",
        passwordHash: await bcrypt.hash(password, 10),
        customerProfile: { create: { dateOfBirth } },
      },
      select: { id: true },
    });
    return ok({ id: user.id }, "Signup successful! Please log in.", 201);
  } catch (e) {
    if (isUniqueError(e)) return fail(409, "An account with this email already exists.");
    throw e;
  }
}

/* ---------- pets ---------- */

export async function listPets(viewer: Viewer | null, query: unknown) {
  const p = parse(petQuerySchema, query);
  if (p.ok === false) return p;
  const { q, species, status, sort, page, limit } = p.data;

  const where: Prisma.PetWhereInput = {
    ...(species ? { species } : {}),
    ...(status ? { status } : {}),
    ...(q ? { OR: [
      { name: { contains: q, mode: "insensitive" } },
      { breed: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
    ] } : {}),
  };
  const orderBy: Prisma.PetOrderByWithRelationInput =
    sort === "-name" ? { name: "desc" } : sort === "age" ? { age: "asc" } : sort === "-age" ? { age: "desc" }
    : sort === "newest" ? { createdAt: "desc" } : { name: "asc" };

  const [rows, total] = await Promise.all([
    prisma.pet.findMany({ where, orderBy, skip: (page - 1) * limit, take: limit }),
    prisma.pet.count({ where }),
  ]);
  return ok({ items: rows.map((r) => toPet(r, viewer)), total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) });
}

export async function getPet(viewer: Viewer | null, id: string) {
  if (badId(id)) return fail(400, "Invalid pet id.");
  const pet = await prisma.pet.findUnique({ where: { id } });
  return pet ? ok(toPet(pet, viewer)) : fail(404, "Pet not found.");
}

// Admins add pets directly. A customer's pet is a rehoming request, so it
// always starts as Pending and is linked to the customer who sent it.
export async function createPet(viewer: Viewer | null, input: unknown) {
  const denied = requireRole(viewer, "ADMIN", "CUSTOMER");
  if (denied) return denied;
  const p = parse(petInputSchema, input);
  if (p.ok === false) return p;
  const isAdmin = viewer!.role === "ADMIN";
  const pet = await prisma.pet.create({
    data: {
      ...p.data,
      status: isAdmin ? p.data.status : "Pending",
      image: defaultPetImage(p.data.species),
      rehomedById: isAdmin ? null : viewer!.id,
    },
  });
  return ok(toPet(pet, viewer), `${pet.name} was added.`, 201);
}

export async function updatePet(viewer: Viewer | null, id: string, input: unknown) {
  const denied = requireRole(viewer, "ADMIN");
  if (denied) return denied;
  if (badId(id)) return fail(400, "Invalid pet id.");
  const p = parse(petUpdateSchema, input);
  if (p.ok === false) return p;
  const current = await prisma.pet.findUnique({ where: { id } });
  if (!current) return fail(404, "Pet not found.");

  const species = p.data.species ?? current.species;
  const pet = await prisma.pet.update({
    where: { id },
    data: {
      ...p.data,
      // an adopted pet stays adopted; photos that are only placeholders follow the species
      status: current.status === "Adopted" ? "Adopted" : p.data.status ?? current.status,
      image: current.image.includes("default-") ? defaultPetImage(species) : current.image,
    },
  });
  return ok(toPet(pet, viewer), "Pet updated.");
}

export async function deletePet(viewer: Viewer | null, id: string) {
  const denied = requireRole(viewer, "ADMIN");
  if (denied) return denied;
  if (badId(id)) return fail(400, "Invalid pet id.");
  if (!(await prisma.pet.findUnique({ where: { id }, select: { id: true } }))) return fail(404, "Pet not found.");
  await prisma.pet.delete({ where: { id } }); // its appointments are removed with it
  return ok({ id }, "Pet removed.");
}

export async function adoptPet(viewer: Viewer | null, petId: string, input: unknown) {
  const denied = requireRole(viewer, "CUSTOMER");
  if (denied) return denied;
  if (badId(petId)) return fail(400, "Invalid pet id.");
  const p = parse(adoptSchema, input);
  if (p.ok === false) return p;

  const pet = await prisma.pet.findUnique({ where: { id: petId } });
  if (!pet) return fail(404, "Pet not found.");

  // Claim the pet only if it is still Available. updateMany is one atomic
  // operation, so two customers cannot both adopt the same pet.
  const claimed = await prisma.pet.updateMany({
    where: { id: petId, status: "Available" },
    data: { status: "Adopted", adoptedById: viewer!.id, adoptionDate: todayISO() },
  });
  if (claimed.count === 0) return fail(409, "This pet is no longer available.");

  await prisma.customerProfile.update({
    where: { userId: viewer!.id },
    data: { phoneNumber: p.data.phone, address: p.data.address },
  });
  return ok({ id: petId }, `${pet.name} is now yours. Congratulations!`);
}

/* ---------- vets ---------- */

export async function listVets() {
  const rows = await prisma.user.findMany({ where: { role: "VET" }, include: vetInclude, orderBy: { createdAt: "asc" } });
  return ok(rows.map(toVet));
}

export async function getVet(id: string) {
  if (badId(id)) return fail(400, "Invalid vet id.");
  const row = await prisma.user.findFirst({ where: { id, role: "VET" }, include: vetInclude });
  return row ? ok(toVet(row)) : fail(404, "Vet not found.");
}

export async function createVet(viewer: Viewer | null, input: unknown) {
  const denied = requireRole(viewer, "ADMIN");
  if (denied) return denied;
  const p = parse(vetInputSchema, input);
  if (p.ok === false) return p;
  const { name, email, password, speciality, experienceYears, bio, phoneNumber } = p.data;

  if (await prisma.user.findUnique({ where: { email }, select: { id: true } })) {
    return fail(409, "A user with this email already exists.");
  }
  try {
    const sp = await prisma.speciality.upsert({ where: { name: speciality }, update: {}, create: { name: speciality } });
    const row = await prisma.user.create({
      data: {
        name, email, role: "VET",
        passwordHash: await bcrypt.hash(password, 10),
        vetProfile: { create: { experienceYears, bio, phoneNumber, specialities: { connect: { id: sp.id } } } },
      },
      include: vetInclude,
    });
    return ok(toVet(row), `${name} was added.`, 201);
  } catch (e) {
    if (isUniqueError(e)) return fail(409, "A user with this email already exists.");
    throw e;
  }
}

export async function updateVet(viewer: Viewer | null, id: string, input: unknown) {
  const denied = requireRole(viewer, "ADMIN", "VET");
  if (denied) return denied;
  if (badId(id)) return fail(400, "Invalid vet id.");
  // a vet can only edit their own profile
  if (viewer!.role === "VET" && viewer!.id !== id) return fail(403, "You can only edit your own profile.");
  const p = parse(vetUpdateSchema, input);
  if (p.ok === false) return p;
  if (!(await prisma.user.findFirst({ where: { id, role: "VET" }, select: { id: true } }))) return fail(404, "Vet not found.");

  const { name, speciality, experienceYears, bio, phoneNumber } = p.data;
  const sp = speciality ? await prisma.speciality.upsert({ where: { name: speciality }, update: {}, create: { name: speciality } }) : null;
  const row = await prisma.user.update({
    where: { id },
    data: {
      ...(name ? { name } : {}),
      vetProfile: { update: {
        ...(experienceYears !== undefined ? { experienceYears } : {}),
        ...(bio !== undefined ? { bio } : {}),
        ...(phoneNumber !== undefined ? { phoneNumber } : {}),
        ...(sp ? { specialities: { set: [{ id: sp.id }] } } : {}),
      } },
    },
    include: vetInclude,
  });
  return ok(toVet(row), "Profile saved.");
}

export async function deactivateVet(viewer: Viewer | null, id: string) {
  const denied = requireRole(viewer, "ADMIN");
  if (denied) return denied;
  if (badId(id)) return fail(400, "Invalid vet id.");
  if (!(await prisma.user.findFirst({ where: { id, role: "VET" }, select: { id: true } }))) return fail(404, "Vet not found.");
  if (await prisma.appointment.count({ where: { vetId: id, status: { in: ACTIVE } } }) > 0) {
    return fail(409, "This vet has pending or approved appointments.");
  }
  await prisma.vetProfile.update({ where: { userId: id }, data: { active: false } });
  return ok({ id }, "Vet successfully deactivated.");
}

/* ---------- customers ---------- */

export async function listCustomers(viewer: Viewer | null) {
  const denied = requireRole(viewer, "ADMIN");
  if (denied) return denied;
  const rows = await prisma.user.findMany({ where: { role: "CUSTOMER" }, include: customerInclude, orderBy: { createdAt: "asc" } });
  return ok(rows.map(toCustomer));
}

export async function getCustomer(viewer: Viewer | null, id: string) {
  const denied = requireRole(viewer, "ADMIN", "CUSTOMER");
  if (denied) return denied;
  if (badId(id)) return fail(400, "Invalid customer id.");
  if (viewer!.role === "CUSTOMER" && viewer!.id !== id) return fail(403, "You can only view your own profile.");
  const row = await prisma.user.findFirst({ where: { id, role: "CUSTOMER" }, include: customerInclude });
  return row ? ok(toCustomer(row)) : fail(404, "Customer not found.");
}

// A customer edits their own details. Only an admin may change `banned`.
export async function updateCustomer(viewer: Viewer | null, id: string, input: unknown) {
  const denied = requireRole(viewer, "ADMIN", "CUSTOMER");
  if (denied) return denied;
  if (badId(id)) return fail(400, "Invalid customer id.");
  if (viewer!.role === "CUSTOMER" && viewer!.id !== id) return fail(403, "You can only edit your own profile.");
  const p = parse(customerUpdateSchema, input);
  if (p.ok === false) return p;
  if (p.data.banned !== undefined && viewer!.role !== "ADMIN") return fail(403, "Only an admin can ban or unban a customer.");
  if (!(await prisma.user.findFirst({ where: { id, role: "CUSTOMER" }, select: { id: true } }))) return fail(404, "Customer not found.");

  const { name, banned, ...profile } = p.data;
  const row = await prisma.user.update({
    where: { id },
    data: { ...(name ? { name } : {}), customerProfile: { update: { ...profile, ...(banned !== undefined ? { banned } : {}) } } },
    include: customerInclude,
  });
  return ok(toCustomer(row), "Profile saved.");
}

export async function toggleBan(viewer: Viewer | null, id: string) {
  const denied = requireRole(viewer, "ADMIN");
  if (denied) return denied;
  if (badId(id)) return fail(400, "Invalid customer id.");
  const row = await prisma.user.findFirst({ where: { id, role: "CUSTOMER" }, include: customerInclude });
  if (!row) return fail(404, "Customer not found.");
  return updateCustomer(viewer, id, { banned: !row.customerProfile?.banned });
}

/* ---------- appointments ---------- */

function appointmentScope(viewer: Viewer): Prisma.AppointmentWhereInput {
  return viewer.role === "ADMIN" ? {} : viewer.role === "VET" ? { vetId: viewer.id } : { customerId: viewer.id };
}

export async function listAppointments(viewer: Viewer | null, query: unknown) {
  const denied = requireRole(viewer, "CUSTOMER", "VET", "ADMIN");
  if (denied) return denied;
  const p = parse(appointmentQuerySchema, query);
  if (p.ok === false) return p;
  const { status, page, limit } = p.data;
  const where: Prisma.AppointmentWhereInput = { ...appointmentScope(viewer!), ...(status ? { status } : {}) };
  const [rows, total] = await Promise.all([
    prisma.appointment.findMany({ where, include: appointmentInclude, orderBy: [{ date: "asc" }, { startTime: "asc" }], skip: (page - 1) * limit, take: limit }),
    prisma.appointment.count({ where }),
  ]);
  return ok({ items: rows.map(toAppointment), total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) });
}

// Loads one appointment and makes sure this person may touch it.
// Customers see their own, vets see theirs, admins see all.
async function ownedAppointment(viewer: Viewer, id: string) {
  if (badId(id)) return fail(400, "Invalid appointment id.");
  const appt = await prisma.appointment.findUnique({ where: { id }, include: appointmentInclude });
  if (!appt) return fail(404, "Appointment not found.");
  const allowed = viewer.role === "ADMIN" || appt.customerId === viewer.id || appt.vetId === viewer.id;
  return allowed ? appt : fail(403, "You can only access your own appointments.");
}

export async function getAppointment(viewer: Viewer | null, id: string) {
  const denied = requireRole(viewer, "CUSTOMER", "VET", "ADMIN");
  if (denied) return denied;
  const appt = await ownedAppointment(viewer!, id);
  return "ok" in appt ? appt : ok(toAppointment(appt));
}

export async function createAppointment(viewer: Viewer | null, input: unknown) {
  const denied = requireRole(viewer, "CUSTOMER");
  if (denied) return denied;
  const p = parse(appointmentCreateSchema, input);
  if (p.ok === false) return p;
  const { petId, vetId, date, startTime, endTime, reason, medicalHistory } = p.data;

  const pet = await prisma.pet.findUnique({ where: { id: petId } });
  if (!pet) return fail(404, "Pet not found.");
  if (pet.adoptedById !== viewer!.id) return fail(403, "You can only book for pets you adopted.");
  const vet = await prisma.user.findFirst({ where: { id: vetId, role: "VET", vetProfile: { is: { active: true } } }, select: { id: true } });
  if (!vet) return fail(404, "Vet not found.");
  if (await vetIsBusy(vetId, date, startTime, endTime)) return fail(409, "That vet was just booked at this time. Go back and choose another slot.");

  const row = await prisma.appointment.create({
    data: { customerId: viewer!.id, vetId, petId, date, startTime, endTime, reason, medicalHistory },
    include: appointmentInclude,
  });
  return ok(toAppointment(row), "Appointment requested.", 201);
}

// One entry point for every status change. Who may do what:
//   customer (owner): cancel a Pending or Approved visit, reschedule a Pending one
//   vet (their own): approve or reject a Pending visit, complete an Approved one
export async function changeAppointment(viewer: Viewer | null, id: string, input: unknown) {
  const denied = requireRole(viewer, "CUSTOMER", "VET");
  if (denied) return denied;
  const p = parse(appointmentActionSchema, input);
  if (p.ok === false) return p;
  const appt = await ownedAppointment(viewer!, id);
  if ("ok" in appt) return appt;

  const a = p.data;
  const isOwner = viewer!.role === "CUSTOMER" && appt.customerId === viewer!.id;
  const isTheVet = viewer!.role === "VET" && appt.vetId === viewer!.id;
  const forbidden = fail(403, "You cannot do that to this appointment.");
  const wrongState = (needs: string) => fail(409, `Only ${needs} appointments can be changed this way.`);
  const save = async (data: Prisma.AppointmentUpdateInput, message: string) =>
    ok(toAppointment(await prisma.appointment.update({ where: { id }, data, include: appointmentInclude })), message);

  switch (a.action) {
    case "cancel":
      if (!isOwner) return forbidden;
      if (!ACTIVE.includes(appt.status)) return wrongState("pending or approved");
      return save({ status: "Canceled" }, "Appointment canceled.");
    case "reschedule":
      if (!isOwner) return forbidden;
      if (appt.status !== "Pending") return wrongState("pending");
      if (await vetIsBusy(appt.vetId, a.date, a.startTime, a.endTime, id)) return fail(409, "The vet is already booked at that time. Choose another slot.");
      return save({ date: a.date, startTime: a.startTime, endTime: a.endTime }, "Appointment rescheduled.");
    case "approve":
    case "reject":
      if (!isTheVet) return forbidden;
      if (appt.status !== "Pending") return wrongState("pending");
      return save({ status: a.action === "approve" ? "Approved" : "Rejected" }, a.action === "approve" ? "Appointment approved." : "Appointment rejected.");
    case "complete":
      if (!isTheVet) return forbidden;
      if (appt.status !== "Approved") return wrongState("approved");
      return save({ status: "Done", notes: a.notes }, "Notes saved and appointment marked as done.");
  }
}

