import { prisma } from "@/lib/prisma";
import type { AppointmentStatus } from "@prisma/client";
import type { BootstrapData, Viewer } from "@/lib/server-types";
import { appointmentInclude, customerInclude, toAppointment, toCustomer, toPet, toSessionUser, toVet, vetInclude } from "@/lib/serializers";

const ACTIVE: AppointmentStatus[] = ["Pending", "Approved"];

// Everything the pages need, already limited to what this viewer may see:
//   everyone: pets and vets          customer: own profile and own appointments
//   vet: own appointments            admin: all customers and all appointments
export async function getBootstrap(viewer: Viewer | null): Promise<BootstrapData> {
  const role = viewer?.role;
  const [pets, vets, customers, appointments, busy] = await Promise.all([
    prisma.pet.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.user.findMany({ where: { role: "VET" }, include: vetInclude, orderBy: { createdAt: "asc" } }),
    role === "ADMIN"
      ? prisma.user.findMany({ where: { role: "CUSTOMER" }, include: customerInclude, orderBy: { createdAt: "asc" } })
      : role === "CUSTOMER"
        ? prisma.user.findMany({ where: { id: viewer!.id }, include: customerInclude })
        : Promise.resolve([]),
    viewer
      ? prisma.appointment.findMany({
          where: role === "ADMIN" ? {} : role === "VET" ? { vetId: viewer.id } : { customerId: viewer.id },
          include: appointmentInclude,
          orderBy: [{ date: "asc" }, { startTime: "asc" }],
        })
      : Promise.resolve([]),
    // Only vet and time, no names, so booking can show free slots without exposing other people.
    prisma.appointment.findMany({ where: { status: { in: ACTIVE } }, select: { vetId: true, date: true, startTime: true, endTime: true } }),
  ]);

  return {
    user: viewer ? toSessionUser(viewer) : null,
    pets: pets.map((p) => toPet(p, viewer)),
    vets: vets.map(toVet),
    customers: customers.map(toCustomer),
    appointments: appointments.map(toAppointment),
    busy,
  };
}
