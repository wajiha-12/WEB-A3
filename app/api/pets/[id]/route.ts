import { route } from "@/lib/api";
import { deletePet, getPet, updatePet } from "@/lib/services";

export const GET = route(({ viewer, params }) => getPet(viewer, params.id));

// PUT and PATCH both accept any of the pet fields   (admin only)
const update = route(async ({ viewer, params, body }) => updatePet(viewer, params.id, await body()));
export const PUT = update;
export const PATCH = update;

export const DELETE = route(({ viewer, params }) => deletePet(viewer, params.id));
