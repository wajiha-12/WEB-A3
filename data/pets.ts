import type { Pet } from "@/types";

export const initialPets: Pet[] = [
  { id: "1", name: "Bruno", species: "Dog", breed: "Labrador Retriever", age: 3, status: "Available", image: "/pets/pet-1.svg", description: "Bruno is a goofy, food-motivated Lab who greets everyone like an old friend. He knows sit, paw and stay." },
  { id: "2", name: "Luna", species: "Cat", breed: "Persian", age: 2, status: "Available", image: "/pets/pet-2.svg", description: "Luna is a calm lap cat who loves window sunbathing and a gentle brush every evening." },
  { id: "3", name: "Max", species: "Dog", breed: "German Shepherd", age: 4, status: "Available", image: "/pets/pet-3.svg", description: "Max is loyal and clever, and does best with an owner who enjoys long walks and training games." },
  { id: "4", name: "Bella", species: "Dog", breed: "Golden Retriever", age: 1, status: "Available", image: "/pets/pet-4.svg", description: "Bella is a playful puppy-at-heart who loves fetch, water and meeting new people." },
  { id: "5", name: "Oliver", species: "Cat", breed: "Siamese", age: 5, status: "Adopted", image: "/pets/pet-5.svg", description: "Oliver is a chatty Siamese who found his forever home last month.", adoptedBy: "u1", adoptionDate: "2026-10-12" },
  { id: "6", name: "Coco", species: "Rabbit", breed: "Holland Lop", age: 1, status: "Available", image: "/pets/pet-6.svg", description: "Coco is a floppy-eared bunny who loves fresh greens and being talked to softly." },
  { id: "7", name: "Rocky", species: "Dog", breed: "Beagle", age: 2, status: "Available", image: "/pets/pet-7.svg", description: "Rocky follows his nose everywhere. A secure garden and plenty of sniff walks make him happy." },
  { id: "8", name: "Misty", species: "Cat", breed: "Maine Coon", age: 3, status: "Available", image: "/pets/pet-8.svg", description: "Misty is a gentle giant with a fluffy tail and a soft chirp instead of a meow." },
  { id: "9", name: "Kiwi", species: "Bird", breed: "Budgerigar", age: 1, status: "Available", image: "/pets/pet-9.svg", description: "Kiwi whistles every morning and is learning to say his first words." },
  { id: "10", name: "Daisy", species: "Dog", breed: "Pomeranian", age: 2, status: "Adopted", image: "/pets/pet-10.svg", description: "Daisy has joined a family with a big backyard and lots of cuddles.", adoptedBy: "u1", adoptionDate: "2026-09-20" },
  { id: "11", name: "Simba", species: "Cat", breed: "Ginger Tabby", age: 1, status: "Available", image: "/pets/pet-11.svg", description: "Simba is a bold kitten who climbs everything and purrs at the slightest attention." },
  { id: "12", name: "Snowy", species: "Rabbit", breed: "Angora", age: 2, status: "Pending", image: "/pets/pet-12.svg", description: "Snowy has a cloud-soft coat and needs gentle grooming a few times a week." },
  { id: "13", name: "Charlie", species: "Dog", breed: "Bulldog", age: 6, status: "Available", image: "/pets/pet-13.svg", description: "Charlie is a relaxed senior who enjoys short strolls and long naps on the sofa." },
  { id: "14", name: "Mango", species: "Bird", breed: "Cockatiel", age: 2, status: "Available", image: "/pets/pet-14.svg", description: "Mango loves to perch on a shoulder and hum along to music." },
  { id: "15", name: "Shadow", species: "Cat", breed: "Bombay", age: 4, status: "Adopted", image: "/pets/pet-15.svg", description: "Shadow settled into his new home within a day and now rules the sofa.", adoptedBy: "u2", adoptionDate: "2026-11-01" },
  { id: "16", name: "Zoe", species: "Dog", breed: "Siberian Husky", age: 2, status: "Available", image: "/pets/pet-16.svg", description: "Zoe has endless energy and a talkative personality. She needs an active home with a secure yard." },
];
