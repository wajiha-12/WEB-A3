import { route } from "@/lib/api";
import { adoptPet } from "@/lib/services";

// POST /api/pets/:id/adopt  { phone, address }   (customer only)
export const POST = route(async ({ viewer, params, body }) => adoptPet(viewer, params.id, await body()));
