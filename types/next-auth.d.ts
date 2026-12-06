import type { DefaultSession } from "next-auth";

export type DbRole = "CUSTOMER" | "VET" | "ADMIN";

declare module "next-auth" {
  interface Session {
    user: { id: string; role: DbRole } & DefaultSession["user"];
  }
  interface User {
    role?: DbRole;
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    uid?: string;
    role?: DbRole;
  }
}
