"use client";


import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import FormField from "@/components/FormField";
import { useApp, type PetInput } from "@/context/AppContext";
import type { Pet, PetStatus, Species } from "@/types";

interface PetFormProps {
  mode: "admin" | "rehome" | "edit";
  //the pet being editedd
  initial?: Pet;
  onSaved?: () => void;
}

interface State { name: string; species: string; breed: string; age: string; status: string; description: string }
type Errors = Partial<Record<keyof State, string>>;

const speciesOptions = ["Dog", "Cat", "Rabbit", "Bird"].map((s) => ({ value: s, label: s }));
const statusOptions = ["Available", "Pending"].map((s) => ({ value: s, label: s }));

export default function PetForm({ mode, initial, onSaved }: PetFormProps) {
  const { addPet, updatePet } = useApp();
  const blank: State = { name: "", species: "", breed: "", age: "", status: mode === "rehome" ? "Pending" : "Available", description: "" };
  const [form, setForm] = useState<State>(initial ? { name: initial.name, species: initial.species, breed: initial.breed, age: String(initial.age), status: initial.status === "Adopted" ? "Pending" : initial.status, description: initial.description } : blank);
  const [errors, setErrors] = useState<Errors>({});
  const [savedName, setSavedName] = useState("");
  const set = (k: keyof State) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const err: Errors = {};
   
    if (form.name.trim().length < 2) 
      err.name = "Enter the pet's name.";
    
    if (!form.species) 
      err.species = "Choose a species.";
    
    if (form.breed.trim().length < 2) 
      err.breed = "Enter the breed.";
    
    const age = Number(form.age);
    
    if (form.age === "" || Number.isNaN(age) || age < 0 || age > 30) 
      err.age = "Enter an age between 0 and 30.";
    
    if (!form.status) 
      err.status = "Choose a status.";
    
    if (form.description.trim().length < 10) 
      err.description = mode === "rehome" ? "Tell us a bit about your pet and why you are rehoming (10+ characters)." : "Add a short description (10+ characters).";
    
    setErrors(err);
    
    if (Object.keys(err).length > 0) 
      return;

    const input: PetInput = { 
      name: form.name.trim(), 
      species: form.species as Species,
      breed: form.breed.trim(), 
      age, 
      status: form.status as PetStatus, 
      description: form.description.trim() 
    };
    
    if (mode === "edit" && initial) { 
      updatePet(initial.id, input); 
      onSaved?.();
      return; 
    }
    
    addPet(input);
    setSavedName(input.name);
    setForm(blank);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
      {savedName && (
        <p role="status" className="rounded-lg bg-[#eef8f1] p-3 text-sm text-leaf">
          {mode === "rehome" ? `${savedName} has been submitted. Our team will review the request and list ${savedName} for adoption.` : `${savedName} was added to the inventory.`}
        </p>
      )}
      
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id="pet-name" label="Pet name" value={form.name} onChange={set("name")} error={errors.name} />
        <FormField id="pet-species" label="Species" as="select" options={speciesOptions} value={form.species} onChange={set("species")} error={errors.species} />
        <FormField id="pet-breed" label="Breed" value={form.breed} onChange={set("breed")} error={errors.breed} />
        <FormField id="pet-age" label="Age (years)" type="number" min="0" max="30" value={form.age} onChange={set("age")} error={errors.age} />
        {mode !== "rehome" && <FormField id="pet-status" label="Status" as="select" options={statusOptions} value={form.status} onChange={set("status")} error={errors.status} />}
      </div>
      
      <FormField id="pet-description" label={mode === "rehome" ? "About your pet and why you are rehoming" : "Description"} as="textarea" value={form.description} onChange={set("description")} error={errors.description} />
      <Button type="submit">{mode === "edit" ? "Save changes" : mode === "rehome" ? "Submit for rehoming ♡" : "Add pet ♡"}</Button>
    
    </form>
  );
}
