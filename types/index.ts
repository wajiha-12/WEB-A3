export type Role = "user" | "vet" | "admin";

export interface SessionUser {
  id: string; //customer id, vet id or admin
  name: string;
  email: string;
  role: Role;
}

export interface Account {
  email: string;
  password: string;
  role: Role;
  refId: string; //id of the customer/vet this account belongs to
}

export type Species = "Dog" | "Cat" | "Rabbit" | "Bird";
export type PetStatus = "Available" | "Pending" | "Adopted";

export interface Pet {
  id: string;
  name: string;
  species: Species;
  breed: string;
  age: number;
  status: PetStatus;
  image: string;
  description: string;
  adoptedBy?: string; // customer id
  adoptionDate?: string; // YYYY-MM-DD
}

export interface Vet {
  id: string;
  name: string;
  email: string;
  speciality: string;
  experienceYears: number;
  bio: string;
  phoneNumber: string;
  status: "Active" | "Inactive";
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  dateOfBirth: string;
  phoneNumber: string;
  address: string;
  banned: boolean;
}

export type AppointmentStatus = "Pending" | "Approved" | "Rejected" | "Canceled" | "Done";

export interface Appointment {
  id: string;
  userId: string;
  userName: string;
  vetId: string;
  petId: string;
  petName: string;
  date: string;
  startTime: string;
  endTime: string;
  reason: string;
  medicalHistory: string;
  notes: string;
  status: AppointmentStatus;
}

export type NewAppointment = Omit<Appointment, "id" | "status" | "notes">;

export interface ActionResult {
  ok: boolean;
  message: string;
}
