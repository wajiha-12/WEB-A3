"use client";

import { useMemo, useState } from "react";
import Button from "@/components/Button";
import SearchBar from "@/components/SearchBar";
import SelectFilter from "@/components/SelectFilter";
import StatusBadge from "@/components/StatusBadge";
import { useApp } from "@/context/AppContext";
import { formatDate } from "@/lib/utils";

interface CustomerTableProps {
  //view lists customers and ban adds a Ban/Unban button to every row
  mode: "view" | "ban";
}

export default function CustomerTable({ mode }: CustomerTableProps) {
  const { customers, toggleBan } = useApp();
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("name-asc");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return customers
      .filter((c) => !q || `${c.name} ${c.email} ${c.address}`.toLowerCase().includes(q))
      .sort((a, b) => (sort === "name-desc" ? b.name.localeCompare(a.name) : a.name.localeCompare(b.name)));
  }, [customers, query, sort]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end gap-4 rounded-2xl border border-brand-100 bg-white p-4">
        <SearchBar value={query} onChange={setQuery} label="Search customers" placeholder="Name, email or address" />
        <SelectFilter id="cust-sort" label="Sort by" value={sort} onChange={setSort} options={[{ value: "name-asc", label: "Name (A–Z)" }, { value: "name-desc", label: "Name (Z–A)" }]} />
      </div>
      <div className="overflow-x-auto rounded-2xl border border-brand-100 bg-white">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-brand-50 text-brand-700">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Name</th>
              <th scope="col" className="px-4 py-3 font-semibold">Email</th>
              <th scope="col" className="px-4 py-3 font-semibold">Born</th>
              <th scope="col" className="px-4 py-3 font-semibold">Status</th>
              {mode === "ban" && <th scope="col" className="px-4 py-3 font-semibold">Action</th>}
            </tr>
          </thead>
         
          <tbody>
            {visible.map((c) => (
              <tr key={c.id} className={`border-t border-brand-100 ${c.banned ? "bg-[#fdf1f2]" : ""}`}>
                <td className="px-4 py-3 font-medium text-brand-900">{c.name}</td>
                <td className="px-4 py-3">{c.email}</td>
                <td className="px-4 py-3">{formatDate(c.dateOfBirth)}</td>
                <td className="px-4 py-3"><StatusBadge status={c.banned ? "Banned" : "Active"} /></td>
                {mode === "ban" && (
                  <td className="px-4 py-3">
                    <Button small variant={c.banned ? "secondary" : "danger"} onClick={() => toggleBan(c.id)}>{c.banned ? "Unban customer" : "Ban customer"}</Button>
                  </td>
                )}
              </tr>
            ))}
            {visible.length === 0 && <tr><td colSpan={5} className="px-4 py-8 text-center text-brand-700">No customers match your search</td></tr>}
          </tbody>

        </table>
      </div>
    </div>
  );
}
