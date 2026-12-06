import { route } from "@/lib/api";
import { createPet, listPets } from "@/lib/services";

// GET /api/pets?q=&species=&status=&sort=&page=&limit=   (public)
export const GET = route(({ viewer, query }) => listPets(viewer, query));

// POST /api/pets   (admin adds a pet, customer sends a rehoming request)
export const POST = route(async ({ viewer, body }) => createPet(viewer, await body()));
