import { route } from "@/lib/api";
import { listCustomers } from "@/lib/services";

export const GET = route(({ viewer }) => listCustomers(viewer));
