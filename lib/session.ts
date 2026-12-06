import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { Viewer } from "@/lib/server-types";

// Who is making this request? The signed session only says which user id it is.
// Role, ban and deactivation are read from the database every time, so a role
// change or a ban takes effect immediately instead of when the session expires.
export async function getCurrentUser(): Promise<Viewer | null> {
  const session = await auth();
  const id = session?.user?.id;
  if (!id || !/^[a-f\d]{24}$/i.test(id)) return null;

  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true, name: true, email: true, role: true,
      customerProfile: { select: { banned: true } },
      vetProfile: { select: { active: true } },
    },
  });
  if (!user) return null;
  if (user.role === "CUSTOMER" && user.customerProfile?.banned) return null;
  if (user.role === "VET" && user.vetProfile?.active === false) return null;
  return { id: user.id, name: user.name, email: user.email, role: user.role };
}
