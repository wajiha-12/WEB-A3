import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description: "About FurEver and how this demo app works.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <SectionHeading as="h1" title="About FurEver" />
      <p className="text-brand-900/80">FurEver brings pet adoption, rehoming and vet appointments into one place</p>
    </div>
  );
}
