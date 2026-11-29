"use client";


import { useMemo, useState, type ReactNode } from "react";
import Button from "@/components/Button";
import PetCard from "@/components/PetCard";
import SearchBar from "@/components/SearchBar";
import SelectFilter from "@/components/SelectFilter";
import { useApp } from "@/context/AppContext";
import type { Pet } from "@/types";

interface PetBrowserProps {
  //all shows every pet, adopted shows only pets adopted by the logged-in customer
  source?: "all" | "adopted";
  renderActions?: (pet: Pet) => ReactNode;  //used by managr
  emptyMessage?: string;
}

const sorters: Record<string, (a: Pet, b: Pet) => number> = {
  none: () => 0,
  "name-asc": (a, b) => a.name.localeCompare(b.name),
  "name-desc": (a, b) => b.name.localeCompare(a.name),
  "breed-asc": (a, b) => a.breed.localeCompare(b.breed),
  "breed-desc": (a, b) => b.breed.localeCompare(a.breed),
  "age-asc": (a, b) => a.age - b.age,
  "age-desc": (a, b) => b.age - a.age,
  "date-newest": (a, b) => (b.adoptionDate ?? "").localeCompare(a.adoptionDate ?? ""),
  "date-oldest": (a, b) => (a.adoptionDate ?? "").localeCompare(b.adoptionDate ?? ""),
};

export default function PetBrowser({ source = "all", renderActions, emptyMessage = "No pets found." }: PetBrowserProps) {
  const { pets, user } = useApp();
  const [query, setQuery] = useState("");
  const [species, setSpecies] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("none");
  const [filtersOpen, setFiltersOpen] = useState(true);

  const base = useMemo(() => (source === "adopted" ? pets.filter((p) => p.adoptedBy === user?.id) : pets), [pets, source, user]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return base
      .filter((p) => species === "All" || p.species === species)
      .filter((p) => status === "All" || p.status === status)
      .filter((p) => !q || `${p.name} ${p.breed} ${p.status}`.toLowerCase().includes(q))
      .sort(sorters[sort]);
  }, [base, query, species, status, sort]);

  const sortOptions = [
    { value: "none", label: "No sorting" },
    { value: "name-asc", label: "Name (A–Z)" }, { value: "name-desc", label: "Name (Z–A)" },
    { value: "breed-asc", label: "Breed (A–Z)" }, { value: "breed-desc", label: "Breed (Z–A)" },
    { value: "age-asc", label: "Age (youngest)" }, { value: "age-desc", label: "Age (oldest)" },
    ...(source === "adopted" ? [{ value: "date-newest", label: "Recently adopted" }, { value: "date-oldest", label: "Oldest adoption" }] : []),
  ];

  const reset = () => { setQuery(""); setSpecies("All"); setStatus("All"); setSort("none"); };

  return (
    <div>
      <div className="mb-6 rounded-2xl border border-brand-100 bg-white p-4">
        <button type="button" onClick={() => setFiltersOpen((o) => !o)} aria-expanded={filtersOpen} className="mb-3 flex w-full items-center justify-between text-sm font-semibold text-brand-700">
          <span>{filtersOpen ? "Hide" : "Show"} search and sort</span><span aria-hidden>{filtersOpen ? "▲" : "▼"}</span>
        </button>
        
        {filtersOpen && (
          <div className="flex flex-wrap items-end gap-4">
            <SearchBar value={query} onChange={setQuery} placeholder="Name, breed or status" label="Search pets" />
            <SelectFilter id="species" label="Species" value={species} onChange={setSpecies}
              options={[{ value: "All", label: "All species" }, ...["Dog", "Cat", "Rabbit", "Bird"].map((s) => ({ value: s, label: s }))]} />
            {source === "all" && (
              <SelectFilter id="status" label="Status" value={status} onChange={setStatus}
                options={[{ value: "All", label: "Any status" }, ...["Available", "Pending", "Adopted"].map((s) => ({ value: s, label: s }))]} />
            )}
            <SelectFilter id="sort" label="Sort by" value={sort} onChange={setSort} options={sortOptions} />
          </div>
        )}
      </div>

      <p className="mb-4 text-sm text-brand-700" aria-live="polite">{visible.length} of {base.length} pets</p>

      {base.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-brand-200 p-10 text-center text-brand-700">{emptyMessage}</div>
      ) : visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-brand-200 p-10 text-center">
          <p className="mb-4 text-brand-700">No pets match your search. Try different words or clear the filters.</p>
          <Button variant="secondary" onClick={reset}>Clear filters</Button>
        </div>
      ) : (
       
       <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((pet) => <PetCard key={pet.id} pet={pet} actions={renderActions?.(pet)} />)}
        </div>
      )}

    </div>
  );
}
