"use client";


import { useMemo, useState } from "react";
import Button from "@/components/Button";
import FormField from "@/components/FormField";
import SearchBar from "@/components/SearchBar";
import SelectFilter from "@/components/SelectFilter";
import VetCard from "@/components/VetCard";
import { useApp } from "@/context/AppContext";
import { formatDate, formatTime, todayISO } from "@/lib/utils";
import type { Appointment, Pet, Vet } from "@/types";

const stepNames = ["Pet", "Date and time", "Vet", "Details"];

export default function BookingWizard() {
  const { user, pets, getAvailableVets, bookAppointment } = useApp();
  const myPets = pets.filter((p) => p.adoptedBy === user?.id);

  const [step, setStep] = useState(1);
  const [pet, setPet] = useState<Pet | null>(null);
  const [date, setDate] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [vet, setVet] = useState<Vet | null>(null);
  const [search, setSearch] = useState("");
  const [speciality, setSpeciality] = useState("All");
  const [reason, setReason] = useState("");
  const [history, setHistory] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [booked, setBooked] = useState<Appointment | null>(null);

  const availableVets = useMemo(() => (step >= 3 && date && start && end ? getAvailableVets(date, start, end) : []), [step, date, start, end, getAvailableVets]);
  const shownVets = availableVets.filter((v) => (speciality === "All" || v.speciality === speciality) && (!search.trim() || v.name.toLowerCase().includes(search.trim().toLowerCase())));
  const specialityOptions = ["All", ...Array.from(new Set(availableVets.map((v) => v.speciality)))].map((s) => ({ value: s, label: s === "All" ? "All specialities" : s }));

  function nextFromTime() {
    const err: Record<string, string> = {};
    if (!date) 
      err.date = "Pick a date.";
    
    else if (date < todayISO()) 
      err.date = "Pick today or a future date.";
    
    if (!start) 
      err.start = "Choose a start time.";
    
    if (!end) 
      err.end = "Choose an end time.";
    
    else if (start && start >= end) 
      err.end = "End time must be after the start time.";
    
    setErrors(err);
    
    if (Object.keys(err).length === 0) setStep(3);
  }

  async function submit() {
    if (reason.trim().length < 10) 
      return setErrors({ reason: "Describe the reason in at least 10 characters." });
    
    if (!user || !pet || !vet) 
      return;
    
    const result = await bookAppointment({ userId: user.id, userName: user.name, vetId: vet.id, petId: pet.id, petName: pet.name, date, startTime: start, endTime: end, reason: reason.trim(), medicalHistory: history.trim() });
    if (result.appointment) setBooked(result.appointment);
    else setErrors({ reason: result.message });
  }

  if (booked && vet) {
    return (
      <div role="status" className="rounded-2xl border border-[#b7e0c4] bg-[#eef8f1] p-6">
        <h2 className="text-xl font-bold text-leaf">Appointment requested</h2>
        <p className="mt-2 text-brand-900/80">{booked.petName} is booked with {vet.name} on {formatDate(booked.date)}, {formatTime(booked.startTime)} to {formatTime(booked.endTime)}. The vet will approve it soon.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button href="/upcoming-appt">View my appointments</Button>
          <Button variant="secondary" onClick={() => { setBooked(null); setStep(1); setPet(null); setVet(null); setDate(""); setStart(""); setEnd(""); setReason(""); setHistory(""); }}>Book another</Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <ol className="mb-6 flex flex-wrap gap-2 text-sm" aria-label="Booking steps">
        {stepNames.map((name, i) => (
          <li key={name} aria-current={step === i + 1 ? "step" : undefined} className={`rounded-full px-3 py-1 ${step === i + 1 ? "bg-brand-600 text-white" : step > i + 1 ? "bg-brand-100 text-brand-700" : "bg-white text-brand-700/60 border border-brand-100"}`}>
            {i + 1}. {name}
          </li>
        ))}
      </ol>

      <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
        {step === 1 && (
          <div>
            <h2 className="mb-4 text-lg font-semibold text-brand-900">Which pet is the visit for?</h2>
            {myPets.length === 0 ? (
              <div className="space-y-4"><p className="text-brand-700">You have no adopted pets yet. Adopt one first, then come back to book a visit.</p><Button href="/adopt">Browse pets</Button></div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                {myPets.map((p) => (
                  <button key={p.id} type="button" onClick={() => { setPet(p); setStep(2); }} className="rounded-xl border-2 border-brand-500 p-4 text-left transition hover:bg-brand-50">
                    <span className="block text-lg font-semibold text-brand-900">{p.name}</span>
                    <span className="block text-sm text-brand-700">Breed: {p.breed}</span>
                    <span className="block text-sm text-brand-700">Age: {p.age} years</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-brand-900">When would you like to come?</h2>
            <p className="text-sm text-brand-700">Selected pet: <strong>{pet?.name}</strong></p>
            <FormField id="b-date" label="Date" type="date" value={date} onChange={setDate} error={errors.date} />
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField id="b-start" label="Start time" type="time" value={start} onChange={setStart} error={errors.start} />
              <FormField id="b-end" label="End time" type="time" value={end} onChange={setEnd} error={errors.end} />
            </div>
            <div className="flex gap-2"><Button variant="secondary" onClick={() => setStep(1)}>Back</Button><Button onClick={nextFromTime}>Find available vets</Button></div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-brand-900">Choose a vet</h2>
            <p className="text-sm text-brand-700">Available on {formatDate(date)} from {formatTime(start)} to {formatTime(end)}</p>
            <div className="flex flex-wrap items-end gap-4">
              <SearchBar id="vet-search" value={search} onChange={setSearch} label="Search by name" placeholder="Vet name" />
              <SelectFilter id="vet-spec" label="Speciality" value={speciality} onChange={setSpeciality} options={specialityOptions} />
            </div>
            {shownVets.length === 0 ? (
              <p className="rounded-lg bg-brand-50 p-4 text-brand-700">No vets are available for this time slot. Go back and try another time.</p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {shownVets.map((v) => <VetCard key={v.id} vet={v} actions={<Button small onClick={() => { setVet(v); setStep(4); }}>Choose {v.name.replace("Dr. ", "Dr ")}</Button>} />)}
              </div>
            )}
            <Button variant="secondary" onClick={() => setStep(2)}>Back</Button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-brand-900">Appointment details</h2>
            <p className="text-sm text-brand-700">Pet: <strong>{pet?.name}</strong> · Vet: <strong>{vet?.name}</strong> · {formatDate(date)}, {formatTime(start)}</p>
            <FormField id="b-reason" label="Reason for appointment" as="textarea" value={reason} onChange={setReason} error={errors.reason} placeholder="Describe the reason for the appointment" />
            <FormField id="b-history" label="Medical history (optional)" as="textarea" value={history} onChange={setHistory} placeholder="Anything the vet should know" />
            <div className="flex gap-2"><Button variant="secondary" onClick={() => setStep(3)}>Back</Button><Button onClick={submit}>Book appointment ♡</Button></div>
          </div>
        )}
      </div>
    </div>
  );
}
