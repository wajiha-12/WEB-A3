import type { Vet } from "@/types";

export const initialVets: Vet[] = [
  { id: "v1", name: "Dr. Ayesha Khan", email: "ayesha@furever.com", speciality: "General Practice", experienceYears: 9, bio: "Handles check-ups, vaccinations and everyday health questions for dogs and cats.", phoneNumber: "0300 1112233", status: "Active" },
  { id: "v2", name: "Dr. Bilal Ahmed", email: "bilal@furever.com", speciality: "Surgery", experienceYears: 12, bio: "Performs routine and emergency surgeries and guides pets through recovery.", phoneNumber: "0301 2223344", status: "Active" },
  { id: "v3", name: "Dr. Sana Malik", email: "sana@furever.com", speciality: "Exotic Pets", experienceYears: 7, bio: "Cares for rabbits, birds and other small companions.", phoneNumber: "0302 3334455", status: "Active" },
  { id: "v4", name: "Dr. Usman Raza", email: "usman@furever.com", speciality: "Dermatology", experienceYears: 6, bio: "Treats skin allergies, coat problems and parasite issues.", phoneNumber: "0303 4445566", status: "Active" },
  { id: "v5", name: "Dr. Hina Farooq", email: "hina@furever.com", speciality: "Nutrition", experienceYears: 8, bio: "Builds diet and exercise plans for puppies, kittens and senior pets.", phoneNumber: "0304 5556677", status: "Active" },
  { id: "v6", name: "Dr. Kamran Shah", email: "kamran@furever.com", speciality: "General Practice", experienceYears: 15, bio: "Veteran vet who is currently on leave.", phoneNumber: "0305 6667788", status: "Inactive" },
];

export const specialities = ["General Practice", "Surgery", "Exotic Pets", "Dermatology", "Nutrition", "Dentistry"];
