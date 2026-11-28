import type { Appointment } from "@/types";

export const initialAppointments: Appointment[] = [
  { id: "a1", userId: "u1", userName: "Sara", vetId: "v1", petId: "5", petName: "Oliver", date: "2026-12-03", startTime: "10:00", endTime: "10:30", reason: "Annual vaccination", medicalHistory: "", notes: "", status: "Pending" },
  { id: "a2", userId: "u1", userName: "Sara", vetId: "v2", petId: "10", petName: "Daisy", date: "2026-12-05", startTime: "14:00", endTime: "14:30", reason: "Limping on the front left paw", medicalHistory: "Minor sprain last year", notes: "", status: "Approved" },
  { id: "a3", userId: "u1", userName: "Sara", vetId: "v1", petId: "5", petName: "Oliver", date: "2026-11-10", startTime: "09:00", endTime: "09:30", reason: "Welcome check-up", medicalHistory: "", notes: "Healthy. Vaccines up to date. Weight 4.2 kg.", status: "Done" },
  { id: "a4", userId: "u2", userName: "Ali", vetId: "v1", petId: "15", petName: "Shadow", date: "2026-12-04", startTime: "11:00", endTime: "11:30", reason: "Dental check", medicalHistory: "", notes: "", status: "Pending" },
  { id: "a5", userId: "u3", userName: "Hanaa", vetId: "v3", petId: "15", petName: "Shadow", date: "2026-12-08", startTime: "15:00", endTime: "15:30", reason: "Follow-up on skin rash", medicalHistory: "Allergic to some shampoos", notes: "", status: "Approved" },
  { id: "a6", userId: "u1", userName: "Sara", vetId: "v1", petId: "10", petName: "Daisy", date: "2026-11-02", startTime: "16:00", endTime: "16:30", reason: "Deworming", medicalHistory: "", notes: "Deworming done. Next dose in three months.", status: "Done" },
];
