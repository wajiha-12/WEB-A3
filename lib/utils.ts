import type { Appointment, AppointmentStatus, Pet } from "@/types";
import { initialPets } from "@/data/pets";

export function getPetById(id: string): Pet | undefined {
  return initialPets.find((p) => p.id === id);
}

export function formatDate(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function todayISO(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isValidPhone(value: string): boolean {
  return /^[0-9+\-\s]{10,15}$/.test(value);
}

//two time ranges on the same day overlap when each starts before the other ends
export function overlaps(aStart: string, aEnd: string, bStart: string, bEnd: string): boolean {
  return aStart < bEnd && bStart < aEnd;
}

export const activeStatuses: AppointmentStatus[] = ["Pending", "Approved"];

export function isBlockingAppointment(a: Appointment, date: string, start: string, end: string): boolean {
  return activeStatuses.includes(a.status) && a.date === date && overlaps(a.startTime, a.endTime, start, end);
}

export function defaultPetImage(species: string): string {
  return `/pets/default-${species.toLowerCase()}.svg`;
}
