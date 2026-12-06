"use client";

import { useMemo, useState } from "react";
import Button from "@/components/Button";
import FormField from "@/components/FormField";
import Modal from "@/components/Modal";
import SearchBar from "@/components/SearchBar";
import StatusBadge from "@/components/StatusBadge";
import { useApp } from "@/context/AppContext";
import { formatDate, formatTime, todayISO } from "@/lib/utils";
import type { Appointment, AppointmentStatus } from "@/types";

interface AppointmentListProps {
  //hose appointments to show.... the customer's own or the logged-in vet's
  role: "user" | "vet";
  statuses: AppointmentStatus[];
  //view is read only, cancel/ modify are customer actions and decide is when the vet approves or rejects, complete:  vet adds notes and marks done
  mode: "view" | "cancel" | "modify" | "decide" | "complete";
  emptyMessage: string;
  newestFirst?: boolean;
}

export default function AppointmentList({ role, statuses, mode, emptyMessage, newestFirst = false }: AppointmentListProps) {
  const { user, vets, appointments, cancelAppointment, rescheduleAppointment, decideAppointment, completeAppointment } = useApp();
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [notice, setNotice] = useState("");
  const [toCancel, setToCancel] = useState<Appointment | null>(null);
  const [toEdit, setToEdit] = useState<Appointment | null>(null);
  const [toComplete, setToComplete] = useState<Appointment | null>(null);
  const [date, setDate] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return appointments
      .filter((a) => (role === "vet" ? a.vetId === user?.id : a.userId === user?.id))
      .filter((a) => statuses.includes(a.status))
      .filter((a) => !q || `${a.petName} ${a.userName}`.toLowerCase().includes(q))
      .filter((a) => !dateFilter || a.date === dateFilter)
      .sort((a, b) => (newestFirst ? -1 : 1) * `${a.date}${a.startTime}`.localeCompare(`${b.date}${b.startTime}`));
  }, [appointments, role, user, statuses, search, dateFilter, newestFirst]);

  function openEdit(a: Appointment) { setToEdit(a); setDate(a.date); setStart(a.startTime); setEnd(a.endTime); setErrors({}); }
  function openComplete(a: Appointment) { setToComplete(a); setNotes(a.notes); setErrors({}); }

  async function saveEdit() {
    const err: Record<string, string> = {};
    if (!date || date < todayISO()) 
      err.date = "Pick today or a future date.";
    
    if (!start) 
      err.start = "Choose a start time.";
    
    if (!end)
      err.end = "Choose an end time.";
    
    else if (start && start >= end) 
      err.end = "End time must be after the start time.";
    
    setErrors(err);
    
    if (Object.keys(err).length > 0 || !toEdit) 
      return;
    
    const result = await rescheduleAppointment(toEdit.id, date, start, end);
    
    if (!result.ok) 
      return setErrors({ form: result.message });
    
    setNotice(result.message);
    setToEdit(null);
  }

  function saveNotes() {
    if (notes.trim().length < 5) 
      return setErrors({ notes: "Write notes of at least 5 characters before marking done." });
    
    if (toComplete) 
      completeAppointment(toComplete.id, notes.trim());
   
    setNotice("Notes saved and appointment marked as done.");
    setToComplete(null);
  }

  return (
    <div>
      {(role === "vet" || statuses.includes("Done")) && (
        <div className="mb-6 flex flex-wrap items-end gap-4 rounded-2xl border border-brand-100 bg-white p-4">
          <SearchBar id="appt-search" value={search} onChange={setSearch} label={role === "vet" ? "Search by pet or owner" : "Search by pet"} placeholder="Pet name" />
          <div className="min-w-[160px]">
            <label htmlFor="appt-date" className="mb-1 block text-sm font-medium text-brand-700">Date</label>
            <input id="appt-date" type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="w-full rounded-lg border border-brand-200 bg-white px-3 py-2.5 text-sm focus:border-brand-600" />
          </div>
          
          {(search || dateFilter) && <Button variant="ghost" onClick={() => { setSearch(""); setDateFilter(""); }}>Clear</Button>}
        </div>
      )}
      
      {notice && <p role="status" className="mb-4 rounded-lg bg-[#eef8f1] p-3 text-sm text-leaf">{notice}</p>}

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-brand-200 p-10 text-center text-brand-700">{emptyMessage}</div>
      ) : (
        <ul className="space-y-4">
          {visible.map((a) => {
            const vet = vets.find((v) => v.id === a.vetId);
            return (
              <li key={a.id} className="rounded-2xl border border-brand-100 bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-brand-900">{a.petName}</h3>
                    <p className="text-sm text-brand-700">{role === "vet" ? `Owner: ${a.userName}` : `With ${vet?.name ?? "a vet"}`}</p>
                  </div>
                  <StatusBadge status={a.status} />
                </div>
                <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                  <div><dt className="inline font-medium text-brand-700">Date: </dt><dd className="inline">{formatDate(a.date)}</dd></div>
                  <div><dt className="inline font-medium text-brand-700">Time: </dt><dd className="inline">{formatTime(a.startTime)} to {formatTime(a.endTime)}</dd></div>
                  <div className="sm:col-span-2"><dt className="inline font-medium text-brand-700">Reason: </dt><dd className="inline">{a.reason}</dd></div>
                  {a.medicalHistory && <div className="sm:col-span-2"><dt className="inline font-medium text-brand-700">Medical history: </dt><dd className="inline">{a.medicalHistory}</dd></div>}
                  {a.notes && <div className="sm:col-span-2"><dt className="inline font-medium text-brand-700">Vet notes: </dt><dd className="inline">{a.notes}</dd></div>}
                </dl>
                {role === "user" && a.status === "Pending" && mode === "view" && <p className="mt-3 text-sm italic text-[#7a4b00]">Waiting for vet approval</p>}
                {role === "user" && a.status === "Approved" && <p className="mt-3 text-sm italic text-leaf">Confirmed. See you soon!</p>}

                <div className="mt-4 flex flex-wrap gap-2">
                  {mode === "cancel" && <Button small variant="danger" onClick={() => setToCancel(a)}>Cancel appointment</Button>}
                  {mode === "modify" && <Button small variant="secondary" onClick={() => openEdit(a)}>Reschedule</Button>}
                  {mode === "decide" && (<>
                    <Button small onClick={() => { decideAppointment(a.id, "Approved"); setNotice(`Appointment for ${a.petName} approved.`); }}>Approve</Button>
                    <Button small variant="danger" onClick={() => { decideAppointment(a.id, "Rejected"); setNotice(`Appointment for ${a.petName} rejected.`); }}>Reject</Button>
                  </>)}
                  {mode === "complete" && <Button small onClick={() => openComplete(a)}>Add notes and mark done</Button>}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <Modal open={!!toCancel} title="Cancel appointment?" onClose={() => setToCancel(null)}>
        <p className="mb-4 text-brand-900/80">This will cancel the visit for {toCancel?.petName} on {toCancel && formatDate(toCancel.date)}.</p>
        <div className="flex gap-3">
          <Button variant="danger" onClick={() => { if (toCancel) { cancelAppointment(toCancel.id); setNotice("Appointment canceled."); } setToCancel(null); }}>Cancel appointment</Button>
          <Button variant="secondary" onClick={() => setToCancel(null)}>Keep it</Button>
        </div>
      </Modal>

      <Modal open={!!toEdit} title="Reschedule appointment" onClose={() => setToEdit(null)}>
        <div className="space-y-4">
          <FormField id="edit-date" label="New date" type="date" value={date} onChange={setDate} error={errors.date} />
          <div className="grid grid-cols-2 gap-4">
            <FormField id="edit-start" label="Start time" type="time" value={start} onChange={setStart} error={errors.start} />
            <FormField id="edit-end" label="End time" type="time" value={end} onChange={setEnd} error={errors.end} />
          </div>
          {errors.form && <p role="alert" className="text-sm text-berry">{errors.form}</p>}
          <Button fullWidth onClick={saveEdit}>Save changes</Button>
        </div>
      </Modal>

      <Modal open={!!toComplete} title={`Notes for ${toComplete?.petName ?? ""}`} onClose={() => setToComplete(null)}>
        <div className="space-y-4">
          <FormField id="visit-notes" label="Visit notes" as="textarea" value={notes} onChange={setNotes} error={errors.notes} placeholder="Diagnosis, treatment, follow-up…" />
          <Button fullWidth onClick={saveNotes}>Save and mark done</Button>
        </div>
      </Modal>
    </div>
  );
}
