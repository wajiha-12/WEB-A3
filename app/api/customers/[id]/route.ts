import { route } from "@/lib/api";
import { getCustomer, updateCustomer } from "@/lib/services";

export const GET = route(({ viewer, params }) => getCustomer(viewer, params.id));
export const PATCH = route(async ({ viewer, params, body }) => updateCustomer(viewer, params.id, await body()));
