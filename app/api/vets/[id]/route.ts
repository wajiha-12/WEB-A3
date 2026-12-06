import { route } from "@/lib/api";
import { deactivateVet, getVet, updateVet } from "@/lib/services";

export const GET = route(({ params }) => getVet(params.id));
export const PATCH = route(async ({ viewer, params, body }) => updateVet(viewer, params.id, await body()));

// DELETE deactivates the vet (the record is kept for past appointments)
export const DELETE = route(({ viewer, params }) => deactivateVet(viewer, params.id));
