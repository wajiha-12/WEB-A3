import { route } from "@/lib/api";
import { createAppointment, listAppointments } from "@/lib/services";

// GET /api/appointments?status=&page=&limit=   (your own, or all for an admin)
export const GET = route(({ viewer, query }) => listAppointments(viewer, query));
export const POST = route(async ({ viewer, body }) => createAppointment(viewer, await body()));
