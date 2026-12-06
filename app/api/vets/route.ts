import { route } from "@/lib/api";
import { createVet, listVets } from "@/lib/services";

export const GET = route(() => listVets());
export const POST = route(async ({ viewer, body }) => createVet(viewer, await body()));
