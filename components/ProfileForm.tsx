"use client";


import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import FormField from "@/components/FormField";
import { useApp } from "@/context/AppContext";
import { specialities } from "@/data/vets";
import { isValidPhone } from "@/lib/utils";

interface ProfileFormProps {
  role: "user" | "vet";
}

export default function ProfileForm({ role }: ProfileFormProps) {
  const { user, customers, vets, updateCustomer, updateVet } = useApp();
  const customer = customers.find((c) => c.id === user?.id);
  const vet = vets.find((v) => v.id === user?.id);

  const [name, setName] = useState((role === "vet" ? vet?.name : customer?.name) ?? "");
  const [phone, setPhone] = useState((role === "vet" ? vet?.phoneNumber : customer?.phoneNumber) ?? "");
  const [address, setAddress] = useState(customer?.address ?? "");
  const [dob, setDob] = useState(customer?.dateOfBirth ?? "");
  const [speciality, setSpeciality] = useState(vet?.speciality ?? "");
  const [experience, setExperience] = useState(String(vet?.experienceYears ?? ""));
  const [bio, setBio] = useState(vet?.bio ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
   
    const err: Record<string, string> = {};
    
    if (name.trim().length < 2) 
      err.name = "Enter your name.";
    
    if (phone && !isValidPhone(phone)) 
      err.phone = "Enter a phone number with 10 to 15 digits.";
    
    if (role === "user" && address && address.trim().length < 8) 
      err.address = "Enter your full address.";
    
    if (role === "vet") {
    
      if (!speciality) 
        err.speciality = "Choose a speciality.";
    
      const n = Number(experience);
    
      if (experience === "" || Number.isNaN(n) || n < 0 || n > 50) 
        err.experience = "Enter years between 0 and 50.";
    
      if (bio.trim().length < 10) 
        err.bio = "Add a short bio (10+ characters).";
    
    }
    
    setErrors(err);
    setSaved(false);
    
    if (Object.keys(err).length > 0 || !user) 
      return;
    
    if (role === "vet") 
      updateVet(user.id, { name: name.trim(), phoneNumber: phone, speciality, experienceYears: Number(experience), bio: bio.trim() });
    
    else 
      updateCustomer(user.id, { name: name.trim(), phoneNumber: phone, address: address.trim(), dateOfBirth: dob });
    
    setSaved(true);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
      {saved && <p role="status" className="rounded-lg bg-[#eef8f1] p-3 text-sm text-leaf">Profile saved.</p>}
     
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="p-name" label="Full name" value={name} onChange={setName} error={errors.name} />
        <FormField id="p-email" label="Email" value={user?.email ?? ""} onChange={() => {}} disabled hint="Email cannot be changed." />
        <FormField id="p-phone" label="Phone number" type="tel" value={phone} onChange={setPhone} error={errors.phone} />
        {role === "user" ? (
          <>
            <FormField id="p-dob" label="Date of birth" type="date" value={dob} onChange={setDob} />
            <div className="sm:col-span-2"><FormField id="p-address" label="Address" value={address} onChange={setAddress} error={errors.address} /></div>
          </>
        ) : (
          <>
            <FormField id="p-spec" label="Speciality" as="select" options={specialities.map((s) => ({ value: s, label: s }))} value={speciality} onChange={setSpeciality} error={errors.speciality} />
            <FormField id="p-exp" label="Experience (years)" type="number" min="0" max="50" value={experience} onChange={setExperience} error={errors.experience} />
          </>
        )}
      </div>
      
      {role === "vet" && <FormField id="p-bio" label="Bio" as="textarea" value={bio} onChange={setBio} error={errors.bio} />}
      <Button type="submit">Save profile</Button>
    </form>
  );
}
