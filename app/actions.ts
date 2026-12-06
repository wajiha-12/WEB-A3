"use server";

import { signIn, signOut } from "@/auth";
import { verifyCredentials } from "@/lib/credentials";
import { getBootstrap } from "@/lib/queries";
import { getCurrentUser } from "@/lib/session";
import type { BootstrapData, Result } from "@/lib/server-types";
import * as svc from "@/lib/services";
import type { Appointment } from "@/types";

// Server Actions are what the forms call. Each one checks the session and role
// on the server (inside the service) and returns { ok, message }.
// Anything unexpected becomes a plain message, never a stack trace.

interface ActionOut<T = undefined> {
  ok: boolean;
  message: string;
  data?: T;
}

const FALLBACK = "Something went wrong. Please try again.";

async function run<T>(fn: (viewer: Awaited<ReturnType<typeof getCurrentUser>>) => Promise<Result<T>>): Promise<ActionOut<T>> {
  try {
    const r = await fn(await getCurrentUser());
    return r.ok ? { ok: true, message: r.message, data: r.data } : { ok: false, message: r.message };
  } catch (error) {
    console.error("Action error:", error);
    return { ok: false, message: FALLBACK };
  }
}

/* ---------- session ---------- */

export async function loginAction(email: string, password: string): Promise<ActionOut<BootstrapData>> {
  try {
    const check = await verifyCredentials(String(email), String(password));
    if (check.ok === false) return { ok: false, message: check.message };
    await signIn("credentials", { email, password, redirect: false });
    return { ok: true, message: `Welcome ${check.user.name}!`, data: await getBootstrap(check.user) };
  } catch (error) {
    console.error("Login error:", error);
    return { ok: false, message: FALLBACK };
  }
}

export async function signupAction(input: { name: string; email: string; password: string; dateOfBirth: string }) {
  return run(() => svc.registerUser(input));
}

export async function logoutAction(): Promise<void> {
  await signOut({ redirect: false });
}

export async function bootstrapAction(): Promise<BootstrapData> {
  return getBootstrap(await getCurrentUser());
}

/* ---------- pets ---------- */

export async function addPetAction(input: unknown) { return run((v) => svc.createPet(v, input)); }
export async function updatePetAction(id: string, input: unknown) { return run((v) => svc.updatePet(v, id, input)); }
export async function removePetAction(id: string) { return run((v) => svc.deletePet(v, id)); }
export async function adoptPetAction(petId: string, phone: string, address: string) {
  return run((v) => svc.adoptPet(v, petId, { phone, address }));
}

/* ---------- vets and customers ---------- */

export async function addVetAction(input: unknown) { return run((v) => svc.createVet(v, input)); }
export async function deactivateVetAction(id: string) { return run((v) => svc.deactivateVet(v, id)); }
export async function updateVetAction(id: string, changes: unknown) { return run((v) => svc.updateVet(v, id, changes)); }
export async function toggleBanAction(id: string) { return run((v) => svc.toggleBan(v, id)); }
export async function updateCustomerAction(id: string, changes: unknown) { return run((v) => svc.updateCustomer(v, id, changes)); }

/* ---------- appointments ---------- */

export async function bookAppointmentAction(input: unknown): Promise<ActionOut<Appointment>> {
  return run((v) => svc.createAppointment(v, input));
}
export async function cancelAppointmentAction(id: string) { return run((v) => svc.changeAppointment(v, id, { action: "cancel" })); }
export async function rescheduleAppointmentAction(id: string, date: string, startTime: string, endTime: string) {
  return run((v) => svc.changeAppointment(v, id, { action: "reschedule", date, startTime, endTime }));
}
export async function decideAppointmentAction(id: string, status: "Approved" | "Rejected") {
  return run((v) => svc.changeAppointment(v, id, { action: status === "Approved" ? "approve" : "reject" }));
}
export async function completeAppointmentAction(id: string, notes: string) {
  return run((v) => svc.changeAppointment(v, id, { action: "complete", notes }));
}
