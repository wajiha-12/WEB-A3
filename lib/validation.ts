import { z } from "zod";
import { fail, type Fail } from "@/lib/server-types";

// These rules mirror the checks the forms already do in the browser.
// The server repeats them because the browser cannot be trusted.

export const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid id.");

const phone = z.string().trim().regex(/^[0-9+\-\s]{10,15}$/, "Enter a phone number with 10 to 15 digits.");
const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email, like name@example.com."));
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Time must look like 14:30.");
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must look like 2026-12-31.");

const pad = (n: number) => String(n).padStart(2, "0");
// The server clock may sit in another time zone, so allow yesterday's date too.
const yesterdayISO = () => {
  const d = new Date(Date.now() - 24 * 60 * 60 * 1000);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(80),
  email,
  password: z.string().min(6, "Password must be at least 6 characters.").max(72),
  dateOfBirth: day.refine((d) => d < todayISO(), "Date of birth must be in the past."),
});

export const petInputSchema = z.object({
  name: z.string().trim().min(2, "Enter the pet's name.").max(60),
  species: z.enum(["Dog", "Cat", "Rabbit", "Bird"], "Choose a species."),
  breed: z.string().trim().min(2, "Enter the breed.").max(60),
  age: z.number("Enter an age between 0 and 30.").int("Enter an age between 0 and 30.").min(0, "Enter an age between 0 and 30.").max(30, "Enter an age between 0 and 30."),
  status: z.enum(["Available", "Pending"], "Choose a status."),
  description: z.string().trim().min(10, "Add a short description (10+ characters).").max(1000),
});
export const petUpdateSchema = petInputSchema.partial();

export const petQuerySchema = z.object({
  q: z.string().trim().max(100).optional(),
  species: z.enum(["Dog", "Cat", "Rabbit", "Bird"]).optional(),
  status: z.enum(["Available", "Pending", "Adopted"]).optional(),
  sort: z.enum(["name", "-name", "age", "-age", "newest"]).default("name"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

export const adoptSchema = z.object({
  phone,
  address: z.string().trim().min(8, "Enter your full address (at least 8 characters).").max(200),
});

export const vetInputSchema = z.object({
  name: z.string().trim().min(2, "Enter the vet's name.").max(80),
  email,
  password: z.string().min(6, "Password must be at least 6 characters").max(72),
  speciality: z.string().trim().min(1, "Choose a speciality.").max(60),
  experienceYears: z.number().int().min(0).max(50, "Enter years between 0 and 50."),
  phoneNumber: phone,
  bio: z.string().trim().min(10, "Add a short bio (10+ characters).").max(500),
});
export const vetUpdateSchema = vetInputSchema.omit({ email: true, password: true }).partial();

export const customerUpdateSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80).optional(),
  phoneNumber: z.union([phone, z.literal("")]).optional(),
  address: z.union([z.string().trim().min(8, "Enter your full address."), z.literal("")]).optional(),
  dateOfBirth: day.optional(),
  banned: z.boolean().optional(), // admin only, checked in the service
});

const slot = {
  date: day.refine((d) => d >= yesterdayISO(), "Pick today or a future date."),
  startTime: time,
  endTime: time,
};
const endAfterStart = (v: { startTime: string; endTime: string }) => v.startTime < v.endTime;
const endMsg = { message: "End time must be after the start time.", path: ["endTime"] };

export const appointmentCreateSchema = z
  .object({
    petId: objectId,
    vetId: objectId,
    ...slot,
    reason: z.string().trim().min(10, "Describe the reason in at least 10 characters.").max(500),
    medicalHistory: z.string().trim().max(1000).default(""),
  })
  .refine(endAfterStart, endMsg);

export const rescheduleSchema = z.object(slot).refine(endAfterStart, endMsg);

export const appointmentActionSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("cancel") }),
  z.object({ action: z.literal("reschedule"), ...slot }),
  z.object({ action: z.literal("approve") }),
  z.object({ action: z.literal("reject") }),
  z.object({ action: z.literal("complete"), notes: z.string().trim().min(5, "Write notes of at least 5 characters before marking done.").max(1000) }),
]);

export const appointmentQuerySchema = z.object({
  status: z.enum(["Pending", "Approved", "Rejected", "Canceled", "Done"]).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

// Returns the cleaned data or a ready-made 400 failure with the first problem.
export function parse<S extends z.ZodType>(schema: S, input: unknown): { ok: true; data: z.output<S> } | Fail {
  const r = schema.safeParse(input);
  if (r.success) return { ok: true, data: r.data };
  const issue = r.error.issues[0];
  // Zod's default wording for a missing field is technical, so say it plainly.
  if (issue?.code === "invalid_type" && issue.message.includes("received undefined")) {
    return fail(400, `${issue.path.join(".") || "Request body"} is required.`);
  }
  return fail(400, issue?.message ?? "Invalid input.");
}
