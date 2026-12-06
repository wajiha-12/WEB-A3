import { route } from "@/lib/api";
import { fail, ok } from "@/lib/server-types";
import { toSessionUser } from "@/lib/serializers";

export const GET = route(async ({ viewer }) => (viewer ? ok(toSessionUser(viewer)) : fail(401, "Please log in to continue.")));
