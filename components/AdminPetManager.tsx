"use client";

import { useState } from "react";
import Button from "@/components/Button";
import Modal from "@/components/Modal";
import PetBrowser from "@/components/PetBrowser";
import PetForm from "@/components/PetForm";
import { useApp } from "@/context/AppContext";
import type { Pet } from "@/types";

export default function AdminPetManager() {
  const { removePet } = useApp();
  const [editing, setEditing] = useState<Pet | null>(null);
  const [removing, setRemoving] = useState<Pet | null>(null);

  return (
    <>
      <PetBrowser
        emptyMessage="No pets in the system. Add one to get started."
        renderActions={(pet) => (
          <div className="flex w-full gap-2">
            <Button small variant="secondary" onClick={() => setEditing(pet)}>Modify</Button>
            <Button small variant="danger" onClick={() => setRemoving(pet)}>Remove</Button>
          </div>
        )}
      />
      
      <Modal open={!!editing} title={`Modify ${editing?.name ?? ""}`} onClose={() => setEditing(null)}>
        {editing && <PetForm key={editing.id} mode="edit" initial={editing} onSaved={() => setEditing(null)} />}
      </Modal>
      
      <Modal open={!!removing} title="Remove pet?" onClose={() => setRemoving(null)}>
        <p className="mb-4 text-brand-900/80">{removing?.name} will be removed from the inventory.</p>
        <div className="flex gap-3">
          <Button variant="danger" onClick={() => { if (removing) removePet(removing.id); setRemoving(null); }}>Remove pet</Button>
          <Button variant="secondary" onClick={() => setRemoving(null)}>Keep</Button>
        </div>
    
      </Modal>
   
    </>
  );
}
