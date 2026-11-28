import type { Metadata } from "next";
import PetForm from "@/components/PetForm";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title:"Rehome your pet",
  description:"Tell us about a pet that needs a new home and we will help find one.",


};

export default function RehomePage() {
  return(
    <div>
      <SectionHeading as="h1" title="Rehome your pet" subtitle="Share a few details. The admin team reviews every request before listing the pet." />
      <PetForm mode="rehome" />
   
    </div>
  
  );

}
