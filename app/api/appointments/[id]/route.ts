import { route } from "@/lib/api";
import { changeAppointment, getAppointment } from "@/lib/services";

export const GET = route(({ viewer, params }) => getAppointment(viewer, params.id));

// PATCH { "action": "cancel" | "reschedule" | "approve" | "reject" | "complete", ... }
export const PATCH = route(async ({ viewer, params, body }) => changeAppointment(viewer, params.id, await body()));
