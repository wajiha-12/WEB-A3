import type { Account, Customer } from "@/types";

export const initialCustomers: Customer[] = [
  { id: "u1", name: "Sara Ahmed", email: "sara@example.com", dateOfBirth: "1998-04-12", phoneNumber: "0311 1234567", address: "House 12, Street 4, Satellite Town, Rawalpindi", banned: false },
  { id: "u2", name: "Hamza Ali", email: "hamza@example.com", dateOfBirth: "1995-08-30", phoneNumber: "0312 2345678", address: "Flat 5, F-8 Markaz, Islamabad", banned: false },
  { id: "u3", name: "Mariam Noor", email: "mariam@example.com", dateOfBirth: "2000-01-21", phoneNumber: "0313 3456789", address: "Gulberg III, Lahore", banned: false },
  { id: "u4", name: "Omar Farooq", email: "omar@example.com", dateOfBirth: "1990-11-05", phoneNumber: "0314 4567890", address: "Bahria Town Phase 4, Rawalpindi", banned: true },
  { id: "u5", name: "Fatima Zahra", email: "fatima@example.com", dateOfBirth: "1999-06-17", phoneNumber: "0315 5678901", address: "DHA Phase 2, Islamabad", banned: false },
  { id: "u6", name: "Ali Raza", email: "ali@example.com", dateOfBirth: "1993-02-09", phoneNumber: "0316 6789012", address: "Johar Town, Lahore", banned: false },
];

export const initialAccounts: Account[] = [
  { email: "admin@furever.com", password: "admin123", role: "admin", refId: "admin" },
  { email: "wajihaa@furever.com", password: "vet12345", role: "vet", refId: "v1" },
  { email: "hanaa@furever.com", password: "vet12345", role: "vet", refId: "v2" },
  { email: "afnan@furever.com", password: "vet12345", role: "vet", refId: "v3" },
  { email: "sara@example.com", password: "user1234", role: "user", refId: "u1" },
  { email: "hamza@example.com", password: "user1234", role: "user", refId: "u2" },
  { email: "omar@example.com", password: "user1234", role: "user", refId: "u4" },
];

