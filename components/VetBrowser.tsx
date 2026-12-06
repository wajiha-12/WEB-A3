"use client";


import { useMemo, useState } from "react";
import Button from "@/components/Button";
import Modal from "@/components/Modal";
import SearchBar from "@/components/SearchBar";
import SelectFilter from "@/components/SelectFilter";
import VetCard from "@/components/VetCard";
import { useApp } from "@/context/AppContext";
import type { Vet } from "@/types";

interface VetBrowserProps {
  //view only lists vets, remove adds a Deactivate button to active vets
  mode: "view" | "remove";
}

const sorters: Record<string, (a: Vet, b: Vet) => number> = {
  none: () => 0,
  "name-asc": (a, b) => a.name.localeCompare(b.name),
  "name-desc": (a, b) => b.name.localeCompare(a.name),
  "speciality-asc": (a, b) => a.speciality.localeCompare(b.speciality),
  "experience-desc": (a, b) => b.experienceYears - a.experienceYears,
  "experience-asc": (a, b) => a.experienceYears - b.experienceYears,
};

export default function VetBrowser({ mode }: VetBrowserProps) {
  const { vets, deactivateVet } = useApp();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("none");
  const [target, setTarget] = useState<Vet | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    
    return vets.filter((v) => !q || `${v.name} ${v.email} ${v.speciality} ${v.bio}`.toLowerCase().includes(q)).sort(sorters[sort]);
  }, [vets, query, sort]);

  async function confirm() {
    if (!target) return;
    const result = await deactivateVet(target.id);
    if (!result.ok) return setError(result.message);
    setNotice(`${target.name} was deactivated.`);
    setTarget(null);
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end gap-4 rounded-2xl border border-brand-100 bg-white p-4">
        <SearchBar value={query} onChange={setQuery} label="Search vets" placeholder="Name, email, speciality or bio" />
        <SelectFilter id="vet-sort" label="Sort by" value={sort} onChange={setSort} options={[
          { value: "none", label: "No sorting" }, { value: "name-asc", label: "Name (A–Z)" }, { value: "name-desc", label: "Name (Z–A)" },
          { value: "speciality-asc", label: "Speciality (A–Z)" }, { value: "experience-desc", label: "Most experienced" }, { value: "experience-asc", label: "Least experienced" },
        ]} />
      </div>
     
      {notice && <p role="status" className="mb-4 rounded-lg bg-[#eef8f1] p-3 text-sm text-leaf">{notice}</p>}
     
      <p className="mb-4 text-sm text-brand-700" aria-live="polite">{visible.length} of {vets.length} vets</p>
     
      {visible.length === 0 ? (
     
      <div className="rounded-2xl border border-dashed border-brand-200 p-10 text-center text-brand-700">No vets match your search.</div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((vet) => (
            <VetCard key={vet.id} vet={vet} showContact
              actions={mode === "remove" && vet.status === "Active" ? <Button variant="danger" small onClick={() => { setError(""); setTarget(vet); }}>Deactivate</Button> : undefined} />
          ))}
        </div>
      
      )}
      <Modal open={!!target} title="Deactivate vet?" onClose={() => setTarget(null)}>
        <p className="mb-4 text-brand-900/80">{target?.name} will no longer be able to log in or be booked.</p>
        {error && <p role="alert" className="mb-4 rounded-lg bg-[#f8d7da] p-3 text-sm text-[#721c24]">Cannot deactivate vet. {error}</p>}
       
        <div className="flex gap-3">
          <Button variant="danger" onClick={confirm}>Deactivate</Button>
          <Button variant="secondary" onClick={() => setTarget(null)}>Cancel</Button>
        </div>
      
      </Modal>
    </div>
  );
}
