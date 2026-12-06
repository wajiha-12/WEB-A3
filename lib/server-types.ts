import type { Appointment, Customer, Pet, SessionUser, Vet } from "@/types";

export type DbRole = "CUSTOMER" | "VET" | "ADMIN";

// The logged-in person, loaded fresh from the database on every request.
export interface Viewer {
  id: string;
  name: string;
  email: string;
  role: DbRole;
}

export interface Fail {
  ok: false;
  status: 400 | 401 | 403 | 404 | 409 | 500;
  message: string;
}
export interface Ok<T> {
  ok: true;
  status: 200 | 201;
  data: T;
  message: string;
}
export type Result<T> = Ok<T> | Fail;

export const ok = <T>(data: T, message = "", status: 200 | 201 = 200): Ok<T> => ({ ok: true, status, data, message });
export const fail = (status: Fail["status"], message: string): Fail => ({ ok: false, status, message });

// Free time slots are checked against these (no personal details inside).
export interface BusySlot {
  vetId: string;
  date: string;
  startTime: string;
  endTime: string;
}

// Everything the front end keeps in its context, already filtered for the viewer.
export interface BootstrapData {
  user: SessionUser | null;
  pets: Pet[];
  vets: Vet[];
  customers: Customer[];
  appointments: Appointment[];
  busy: BusySlot[];
}
