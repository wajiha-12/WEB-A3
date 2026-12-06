import { route } from "@/lib/api";
import { registerUser } from "@/lib/services";

// POST /api/auth/register  { name, email, password, dateOfBirth }   (public)
export const POST = route(async ({ body }) => registerUser(await body()));
