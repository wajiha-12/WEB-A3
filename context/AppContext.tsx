"use client";


import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import {
  addPetAction, addVetAction, adoptPetAction, bookAppointmentAction, bootstrapAction, cancelAppointmentAction,
  completeAppointmentAction, deactivateVetAction, decideAppointmentAction, loginAction, logoutAction,
  removePetAction, rescheduleAppointmentAction, signupAction, toggleBanAction, updateCustomerAction,
  updatePetAction, updateVetAction,
} from "@/app/actions";
import type { BootstrapData, BusySlot } from "@/lib/server-types";
import { defaultPetImage, overlaps } from "@/lib/utils";
import type {
  ActionResult, Appointment, Customer, NewAppointment, Pet, PetStatus, SessionUser, Species, Vet,
} from "@/types";

export interface PetInput {
  name: string; 
  species: Species; 
  breed: string; 
  age: number; 
  status: PetStatus; 
  description: string;
}


export interface VetInput {
  name: string; 
  email: string; 
  password: string; 
  speciality: string; 
  experienceYears: number; 
  bio: string; 
  phoneNumber: string;
}

// The data lives in the database now. These calls go to Server Actions, which
// check the session and the rules again on the server. Calls whose answer the
// screen needs (login, adopt, book...) return a Promise; the rest update the
// screen straight away and then re-sync with the server.
interface AppContextValue {
  user: SessionUser | null;
  login: (email: string, password: string) => Promise<ActionResult & { user?: SessionUser }>;
  signup: (data: { 
            name: string; 
            email: string; 
            password: string; 
            dateOfBirth: string }) => Promise<ActionResult>;
  
  logout: () => void;

  pets: Pet[];
  addPet: (input: PetInput) => Promise<ActionResult>;
  updatePet: (id: string, input: PetInput) => void;
  removePet: (id: string) => void;
  adoptPet: (petId: string, phone: string, address: string) => Promise<ActionResult>;

  vets: Vet[];
  addVet: (input: VetInput) => Promise<ActionResult>;
  deactivateVet: (id: string) => Promise<ActionResult>;
  updateVet: (id: string, changes: Partial<Vet>) => void;
  getAvailableVets: (date: string, start: string, end: string) => Vet[];

  customers: Customer[];
  toggleBan: (id: string) => void;
  updateCustomer: (id: string, changes: Partial<Customer>) => void;

  appointments: Appointment[];
  bookAppointment: (data: NewAppointment) => Promise<ActionResult & { appointment?: Appointment }>;
  cancelAppointment: (id: string) => void;
  rescheduleAppointment: (id: string, date: string, start: string, end: string) => Promise<ActionResult>;
  decideAppointment: (id: string, status: "Approved" | "Rejected") => void;
  completeAppointment: (id: string, notes: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const FALLBACK = "Something went wrong. Please try again.";

// Turns a thrown error (for example no network) into a normal failed result.
async function safe<T extends { ok: boolean; message: string }>(call: () => Promise<T>): Promise<T | { ok: false; message: string }> {
  try {
    return await call();
  } catch {
    return { ok: false, message: FALLBACK };
  }
}

export function AppProvider({ children, initial }: { children: ReactNode; initial: BootstrapData }) {
  const [user, setUser] = useState<SessionUser | null>(initial.user);
  const [pets, setPets] = useState<Pet[]>(initial.pets);
  const [vets, setVets] = useState<Vet[]>(initial.vets);
  const [customers, setCustomers] = useState<Customer[]>(initial.customers);
  const [appointments, setAppointments] = useState<Appointment[]>(initial.appointments);
  const [busy, setBusy] = useState<BusySlot[]>(initial.busy);

  const apply = useCallback((d: BootstrapData) => {
    setUser(d.user);
    setPets(d.pets);
    setVets(d.vets);
    setCustomers(d.customers);
    setAppointments(d.appointments);
    setBusy(d.busy);
  }, []);

  // Reload everything this person is allowed to see from the server.
  const refresh = useCallback(async () => {
    try {
      apply(await bootstrapAction());
    } catch {
      /* keep what is on screen if the network is down */
    }
  }, [apply]);

  // Run a server call in the background, then re-sync so the screen matches the database.
  const background = useCallback((call: Promise<unknown>) => call.catch(() => undefined).finally(refresh), [refresh]);

  /* ---------- auth ---------- */
  const login: AppContextValue["login"] = useCallback(async (email, password) => {
    const result = await safe(() => loginAction(email, password));
    if (!result.ok || !("data" in result) || !result.data) return { ok: false, message: result.message };
    apply(result.data);
    return { ok: true, message: result.message, user: result.data.user ?? undefined };
  }, [apply]);

  const signup: AppContextValue["signup"] = useCallback(async (data) => {
    const result = await safe(() => signupAction(data));
    return { ok: result.ok, message: result.message };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setCustomers([]);
    setAppointments([]);
    setBusy([]);
    background(logoutAction());
  }, [background]);

  /* ---------- pets ---------- */
  const addPet = useCallback(async (input: PetInput): Promise<ActionResult> => {
    const result = await safe(() => addPetAction(input));
    await refresh();
    return { ok: result.ok, message: result.message };
  }, [refresh]);

  const updatePet = useCallback((id: string, input: PetInput) => {
    setPets((prev) => prev.map((p) => (p.id === id ? { ...p, ...input, image: p.image.includes("default-") ? defaultPetImage(input.species) : p.image } : p)));
    background(updatePetAction(id, input));
  }, [background]);

  const removePet = useCallback((id: string) => {
    setPets((prev) => prev.filter((p) => p.id !== id));
    background(removePetAction(id));
  }, [background]);

  const adoptPet: AppContextValue["adoptPet"] = useCallback(async (petId, phone, address) => {
    const result = await safe(() => adoptPetAction(petId, phone, address));
    await refresh();
    return { ok: result.ok, message: result.message };
  }, [refresh]);

  /* ---------- vets ---------- */
  const addVet: AppContextValue["addVet"] = useCallback(async (input) => {
    const result = await safe(() => addVetAction(input));
    if (result.ok) await refresh();
    return { ok: result.ok, message: result.message };
  }, [refresh]);

  const deactivateVet: AppContextValue["deactivateVet"] = useCallback(async (id) => {
    const result = await safe(() => deactivateVetAction(id));
    if (result.ok) await refresh();
    return { ok: result.ok, message: result.message };
  }, [refresh]);

  const updateVet = useCallback((id: string, changes: Partial<Vet>) => {
    setVets((prev) => prev.map((v) => (v.id === id ? { ...v, ...changes } : v)));
    if (changes.name) setUser((u) => (u && u.id === id ? { ...u, name: changes.name as string } : u));
    background(updateVetAction(id, changes));
  }, [background]);

  // Free vets for a slot. `busy` holds every active booking (vet and time only), so a
  // customer can see other people's bookings block a vet without seeing who booked.
  const getAvailableVets = useCallback((date: string, start: string, end: string) =>
    vets.filter((v) => v.status === "Active" && !busy.some((b) => b.vetId === v.id && b.date === date && overlaps(b.startTime, b.endTime, start, end))),
  [vets, busy]);

  /* ---------- customers ---------- */
  const toggleBan = useCallback((id: string) => {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, banned: !c.banned } : c)));
    background(toggleBanAction(id));
  }, [background]);

  const updateCustomer = useCallback((id: string, changes: Partial<Customer>) => {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, ...changes } : c)));
    if (changes.name) setUser((u) => (u && u.id === id ? { ...u, name: changes.name as string } : u));
    background(updateCustomerAction(id, changes));
  }, [background]);

  /* ---------- appointments ---------- */
  const bookAppointment: AppContextValue["bookAppointment"] = useCallback(async (data) => {
    const { vetId, petId, date, startTime, endTime, reason, medicalHistory } = data;
    const result = await safe(() => bookAppointmentAction({ vetId, petId, date, startTime, endTime, reason, medicalHistory }));
    await refresh();
    return { ok: result.ok, message: result.message, appointment: "data" in result ? result.data : undefined };
  }, [refresh]);

  const setStatus = (id: string, status: Appointment["status"], extra: Partial<Appointment> = {}) =>
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status, ...extra } : a)));

  const cancelAppointment = useCallback((id: string) => {
    setStatus(id, "Canceled");
    background(cancelAppointmentAction(id));
  }, [background]);

  const decideAppointment = useCallback((id: string, status: "Approved" | "Rejected") => {
    setStatus(id, status);
    background(decideAppointmentAction(id, status));
  }, [background]);

  const completeAppointment = useCallback((id: string, notes: string) => {
    setStatus(id, "Done", { notes });
    background(completeAppointmentAction(id, notes));
  }, [background]);

  const rescheduleAppointment: AppContextValue["rescheduleAppointment"] = useCallback(async (id, date, start, end) => {
    const result = await safe(() => rescheduleAppointmentAction(id, date, start, end));
    await refresh();
    return { ok: result.ok, message: result.message };
  }, [refresh]);

  const value = useMemo<AppContextValue>(() => ({
    user, login, signup, logout,
    pets, addPet, updatePet, removePet, adoptPet,
    vets, addVet, deactivateVet, updateVet, getAvailableVets,
    customers, toggleBan, updateCustomer,
    appointments, bookAppointment, cancelAppointment, rescheduleAppointment, decideAppointment, completeAppointment,
  }), [user, login, signup, logout, pets, addPet, updatePet, removePet, adoptPet, vets, addVet, deactivateVet, updateVet, getAvailableVets, customers, toggleBan, updateCustomer, appointments, bookAppointment, cancelAppointment, rescheduleAppointment, decideAppointment, completeAppointment]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
