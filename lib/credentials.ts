import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import type { DbRole } from "@/lib/server-types";

export type CredentialCheck =
  | { ok: true; user: { id: string; name: string; email: string; role: DbRole } }
  | { ok: false; message: string };

// Checks an email and password. Used by the login action and by the
// Credentials provider, so both give the same answer.
export async function verifyCredentials(email: string, password: string): Promise<CredentialCheck> {
  const user = await prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() },
    include: { customerProfile: true, vetProfile: true },
  });
  const wrong = { ok: false, message: "Email or password is incorrect." } as const;
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) return wrong;

  if (user.role === "CUSTOMER" && user.customerProfile?.banned) {
    return { ok: false, message: "This account has been banned. Contact support." };
  }
  if (user.role === "VET" && !user.vetProfile?.active) {
    return { ok: false, message: "This vet account has been deactivated." };
  }
  return { ok: true, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
}
