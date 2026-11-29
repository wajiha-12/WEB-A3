"use client";


import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { initialAppointments } from "@/data/appointments";
import { initialAccounts, initialCustomers } from "@/data/customers";
import { initialPets } from "@/data/pets";
import { initialVets } from "@/data/vets";
import { activeStatuses, defaultPetImage, isBlockingAppointment, todayISO } from "@/lib/utils";
import type {
  Account, ActionResult, Appointment, Customer, NewAppointment, Pet, PetStatus, SessionUser, Species, Vet,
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

interface AppContextValue {
  user: SessionUser | null;
  login: (email: string, password: string) => ActionResult & { user?: SessionUser };
  signup: (data: { 
            name: string; 
            email: string; 
            password: string; 
            dateOfBirth: string }) => ActionResult;
  
  logout: () => void;

  pets: Pet[];
  addPet: (input: PetInput) => Pet;
  updatePet: (id: string, input: PetInput) => void;
  removePet: (id: string) => void;
  adoptPet: (petId: string, phone: string, address: string) => ActionResult;

  vets: Vet[];
  addVet: (input: VetInput) => ActionResult;
  deactivateVet: (id: string) => ActionResult;
  updateVet: (id: string, changes: Partial<Vet>) => void;
  getAvailableVets: (date: string, start: string, end: string) => Vet[];

  customers: Customer[];
  toggleBan: (id: string) => void;
  updateCustomer: (id: string, changes: Partial<Customer>) => void;

  appointments: Appointment[];
  bookAppointment: (data: NewAppointment) => Appointment;
  cancelAppointment: (id: string) => void;
  rescheduleAppointment: (id: string, date: string, start: string, end: string) => ActionResult;
  decideAppointment: (id: string, status: "Approved" | "Rejected") => void;
  completeAppointment: (id: string, notes: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [accounts, setAccounts] = useState<Account[]>(initialAccounts);
  const [pets, setPets] = useState<Pet[]>(initialPets);
  const [vets, setVets] = useState<Vet[]>(initialVets);
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);

  /* ---------- auth ---------- */
  const login: AppContextValue["login"] = useCallback((email, password) => {
    const account = accounts.find((a) => a.email.toLowerCase() === email.trim().toLowerCase());
    if (!account || account.password !== password) return { ok: false, message: "Email or password is incorrect." };

    let session: SessionUser;
    if (account.role === "admin") {
      session = { id: "admin", name: "Admin", email: account.email, role: "admin" };
    } 
    
    else if (account.role === "vet") {
      const vet = vets.find((v) => v.id === account.refId);
      
      if (!vet || vet.status === "Inactive") 
        return { ok: false, message: "This vet account has been deactivated." };
      
      session = { id: vet.id, name: vet.name, email: vet.email, role: "vet" };
    } 
    
    else {
      const customer = customers.find((c) => c.id === account.refId);
      if (!customer) 
        return { ok: false, message: "Account not found." };
      
      if (customer.banned) 
        return { ok: false, message: "This account has been banned. Contact support." };
      
      session = { id: customer.id, name: customer.name, email: customer.email, role: "user" };
    }
    setUser(session);
    
    return { ok: true, message: `Welcome ${session.name}!`, user: session };
  }, [accounts, vets, customers]);

  const signup: AppContextValue["signup"] = useCallback(({ name, email, password, dateOfBirth }) => {
    if (accounts.some((a) => a.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, message: "An account with this email already exists." };
    }

    const id = `u${Date.now()}`;
    setCustomers((prev) => [...prev, { id, name, email, dateOfBirth, phoneNumber: "", address: "", banned: false }]);
    setAccounts((prev) => [...prev, { email, password, role: "user", refId: id }]);
    return { ok: true, message: "Signup successful! Please log in." };
  }, [accounts]);

  const logout = useCallback(() => setUser(null), []);

  /* ---------- pets ---------- */
  const addPet = useCallback((input: PetInput): Pet => {
    const pet: Pet = { ...input, id: `new-${Date.now()}`, image: defaultPetImage(input.species) };
    setPets((prev) => [pet, ...prev]);
    return pet;
  }, []);

  const updatePet = useCallback((id: string, input: PetInput) => {
    setPets((prev) => prev.map((p) => (p.id === id ? { ...p, ...input, image: p.image.includes("default-") ? defaultPetImage(input.species) : p.image } : p)));
  }, []);

  const removePet = useCallback((id: string) => setPets((prev) => prev.filter((p) => p.id !== id)), []);

  
  const adoptPet: AppContextValue["adoptPet"] = useCallback((petId, phone, address) => {
    if (!user || user.role !== "user") 
      return { ok: false, message: "Please log in as a customer to adopt a pet." };
    
    const pet = pets.find((p) => p.id === petId);
    
    if (!pet || pet.status !== "Available") 
      return { ok: false, message: "This pet is no longer available." };
    
    setPets((prev) => prev.map((p) => (p.id === petId ? { ...p, status: "Adopted", adoptedBy: user.id, adoptionDate: todayISO() } : p)));
    setCustomers((prev) => prev.map((c) => (c.id === user.id ? { ...c, phoneNumber: phone, address } : c)));
    
    return { ok: true, message: `${pet.name} is now yours. Congratulations!` };
  }, [user, pets]);

  /* ---------- vets ---------- */
  const addVet: AppContextValue["addVet"] = useCallback((input) => {
    if (accounts.some((a) => a.email.toLowerCase() === input.email.toLowerCase())) {
      return { ok: false, message: "A user with this email already exists." };
    }
    const id = `v${Date.now()}`;
    const { password, ...rest } = input;
    setVets((prev) => [...prev, { ...rest, id, status: "Active" }]);
    setAccounts((prev) => [...prev, { email: input.email, password, role: "vet", refId: id }]);
    return { ok: true, message: `${input.name} was added.` };
  }, [accounts]);

  const deactivateVet: AppContextValue["deactivateVet"] = useCallback((id) => {
    if (appointments.some((a) => a.vetId === id && activeStatuses.includes(a.status))) {
      return { ok: false, message: "This vet has pending or approved appointments." };
   
    }
    setVets((prev) => prev.map((v) => (v.id === id ? { ...v, status: "Inactive" } : v)));
    
    return { ok: true, message: "Vet successfully deactivated." };
  
  }, [appointments]);

  const updateVet = useCallback((id: string, changes: Partial<Vet>) => {
    setVets((prev) => prev.map((v) => (v.id === id ? { ...v, ...changes } : v)));
    if (changes.name) setUser((u) => (u && u.id === id ? { ...u, name: changes.name as string } : u));
  }, []);

  const getAvailableVets = useCallback((date: string, start: string, end: string) =>
    vets.filter((v) => v.status === "Active" && !appointments.some((a) => a.vetId === v.id && isBlockingAppointment(a, date, start, end))),
  [vets, appointments]);

  /* ---------- customers ---------- */
  const toggleBan = useCallback((id: string) => {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, banned: !c.banned } : c)));
  }, []);

  const updateCustomer = useCallback((id: string, changes: Partial<Customer>) => {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, ...changes } : c)));
    if (changes.name) setUser((u) => (u && u.id === id ? { ...u, name: changes.name as string } : u));
  }, []);

  /* ---------- appointments ---------- */
  const bookAppointment = useCallback((data: NewAppointment): Appointment => {
    const appt: Appointment = { ...data, id: `a${Date.now()}`, status: "Pending", notes: "" };
    setAppointments((prev) => [appt, ...prev]);
    
    return appt;
  }, []);

  const setStatus = (id: string, status: Appointment["status"], extra: Partial<Appointment> = {}) =>
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status, ...extra } : a)));

  const cancelAppointment = useCallback((id: string) => setStatus(id, "Canceled"), []);
  const decideAppointment = useCallback((id: string, status: "Approved" | "Rejected") => setStatus(id, status), []);
  const completeAppointment = useCallback((id: string, notes: string) => setStatus(id, "Done", { notes }), []);

  const rescheduleAppointment: AppContextValue["rescheduleAppointment"] = useCallback((id, date, start, end) => {
    const current = appointments.find((a) => a.id === id);
    if (!current) return { ok: false, message: "Appointment not found." };
    const clash = appointments.some((a) => a.id !== id && a.vetId === current.vetId && isBlockingAppointment(a, date, start, end));
    if (clash) return { ok: false, message: "The vet is already booked at that time. Choose another slot." };
    setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, date, startTime: start, endTime: end } : a)));
    return { ok: true, message: "Appointment rescheduled." };
  }, [appointments]);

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
