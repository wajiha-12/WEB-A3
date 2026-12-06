"use client";


import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import FormField from "@/components/FormField";
import { useApp } from "@/context/AppContext";
import { specialities } from "@/data/vets";
import { isValidEmail, isValidPhone } from "@/lib/utils";

interface State { name: string; email: string; password: string; speciality: string; experienceYears: string; phoneNumber: string; bio: string }
type Errors = Partial<Record<keyof State, string>>;
const blank: State = { name: "", email: "", password: "", speciality: "", experienceYears: "", phoneNumber: "", bio: "" };

export default function VetForm() {
  const { addVet } = useApp();
  const [form, setForm] = useState<State>(blank);
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState("");
  const set = (k: keyof State) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const err: Errors = {};
    
    if (form.name.trim().length < 3) 
      err.name = "Enter vet's full name";
    
    if (!isValidEmail(form.email)) 
      err.email = "Enter email";
    
    if (form.password.length < 6) 
      err.password = "Password must be at least 6 characters";
    
    if (!form.speciality) 
      err.speciality = "Choose a speciality.";
    
    const exp = Number(form.experienceYears);
    
    if (form.experienceYears === "" || Number.isNaN(exp) || exp < 0 || exp > 50) 
      err.experienceYears = "Enter years of experience between 0 and 50";
    
    if (!isValidPhone(form.phoneNumber)) 
      err.phoneNumber = "Enter phone number";
    
    if (form.bio.trim().length < 10) 
      err.bio = "Add a short bio";
    
    setErrors(err);
    
    if (Object.keys(err).length > 0) 
      return;

    
    const result = await addVet({ ...form, name: form.name.trim().startsWith("Dr.") ? form.name.trim() : `Dr. ${form.name.trim()}`, experienceYears: exp, bio: form.bio.trim() });
    
    if (!result.ok) 
      return setErrors({ email: result.message });
    
    setNotice(result.message);
    setForm(blank);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
      {notice && <p role="status" className="rounded-lg bg-[#eef8f1] p-3 text-sm text-leaf">{notice} They can now log in with the email and password you set.</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="vet-name" label="Vet name" value={form.name} onChange={set("name")} error={errors.name} />
        <FormField id="vet-email" label="Email" type="email" value={form.email} onChange={set("email")} error={errors.email} />
        <FormField id="vet-password" label="Password" type="password" value={form.password} onChange={set("password")} error={errors.password} />
        <FormField id="vet-speciality" label="Speciality" as="select" options={specialities.map((s) => ({ value: s, label: s }))} value={form.speciality} onChange={set("speciality")} error={errors.speciality} />
        <FormField id="vet-exp" label="Experience (years)" type="number" min="0" max="50" value={form.experienceYears} onChange={set("experienceYears")} error={errors.experienceYears} />
        <FormField id="vet-phone" label="Phone number" type="tel" value={form.phoneNumber} onChange={set("phoneNumber")} error={errors.phoneNumber} />
      </div>
      <FormField id="vet-bio" label="Bio" as="textarea" value={form.bio} onChange={set("bio")} error={errors.bio} />
      <Button type="submit">Add vet ♡</Button>
    </form>
  );
}
