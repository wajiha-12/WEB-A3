"use client";


import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import FormField from "@/components/FormField";
import Modal from "@/components/Modal";
import StatusBadge from "@/components/StatusBadge";
import { useApp } from "@/context/AppContext";
import { formatDate, isValidPhone } from "@/lib/utils";

interface PetDetailProps {
  id: string;
}

export default function PetDetail({ id }: PetDetailProps) {
  const { pets, user, adoptPet } = useApp();
  const pet = pets.find((p) => p.id === id);
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [errors, setErrors] = useState<{ phone?: string; address?: string; form?: string }>({});
  const [success, setSuccess] = useState("");

  if (!pet) {
    return (
      <div className="rounded-2xl border border-dashed border-brand-200 p-10 text-center">
        <p className="mb-4 text-brand-700">This pet is no longer in the system.</p>
        <Button href="/adopt">Back to all pets</Button>
      </div>
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!isValidPhone(phone)) 
      next.phone = "Enter a phone number with 10 to 15 digits.";
    
    if (address.trim().length < 8) 
      next.address = "Enter your full address (at least 8 characters).";
    
    if (Object.keys(next).length > 0) 
      return setErrors(next);
    
    const result = await adoptPet(pet!.id, phone, address.trim());
    
    if (!result.ok) 
      return setErrors({ form: result.message });
    
    setErrors({});
    setSuccess(result.message);
  }

  function close() { setOpen(false); }

  const isMine = user && pet.adoptedBy === user.id;

  return (
    <div>
      <Link href="/adopt" className="mb-6 inline-block text-sm font-medium text-brand-600 hover:underline">← Back to all pets</Link>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image src={pet.image} alt={`${pet.name}, a ${pet.breed}`} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
       
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h1 className="text-3xl font-bold text-brand-900">{pet.name}</h1>
            <StatusBadge status={pet.status} />
          </div>
       
          <p className="text-brand-900/80">{pet.description}</p>
       
          <dl className="grid grid-cols-2 gap-3 rounded-xl bg-brand-50 p-4 text-sm">
            <div><dt className="font-medium text-brand-700">Species</dt><dd>{pet.species}</dd></div>
            <div><dt className="font-medium text-brand-700">Breed</dt><dd>{pet.breed}</dd></div>
            <div><dt className="font-medium text-brand-700">Age</dt><dd>{pet.age} {pet.age === 1 ? "year" : "years"}</dd></div>
            {pet.adoptionDate && <div><dt className="font-medium text-brand-700">Adopted on</dt><dd>{formatDate(pet.adoptionDate)}</dd></div>}
          </dl>

          {isMine ? (
            <div className="space-y-3">
              <p className="rounded-lg bg-[#d4edda] p-3 text-sm text-[#155724]">{pet.name} is part of your family.</p>
              <Button href="/book-appt">Book a vet visit for {pet.name}</Button>
            </div>
          ) : pet.status !== "Available" ? (
            <p className="rounded-lg bg-brand-100 p-3 text-sm text-brand-700">{pet.name} is not available for adoption right now.</p>
          ) : !user ? (
            <Button href="/login">Log in to adopt {pet.name}</Button>
          ) : user.role !== "user" ? (
            <p className="rounded-lg bg-brand-100 p-3 text-sm text-brand-700">Only customer accounts can adopt pets.</p>
          ) : (
            <Button onClick={() => setOpen(true)}>Adopt {pet.name}</Button>
          )}
        </div>
      </div>

      <Modal open={open} title={success ? "Adoption confirmed" : `Adopt ${pet.name}`} onClose={close}>
        {success ? (
          <div className="space-y-4">
            <p className="text-brand-900/80">{success}</p>
            <div className="flex gap-3"><Button href="/adopted-pets">View my pets</Button><Button variant="secondary" onClick={close}>Close</Button></div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <FormField id="adopt-phone" label="Phone number" type="tel" value={phone} onChange={setPhone} error={errors.phone} placeholder="0300 1234567" />
            <FormField id="adopt-address" label="Address" value={address} onChange={setAddress} error={errors.address} />
            {errors.form && <p role="alert" className="text-sm text-berry">{errors.form}</p>}
            <Button type="submit" fullWidth>Confirm adoption</Button>
          </form>
        )}
      
      </Modal>
    </div>
  );
}
