import Link from "next/link";

interface ActionCardProps {
  title: string;
  description: string;
  href: string;
  buttonText: string;
}

export default function ActionCard({ title, description, href, buttonText }: ActionCardProps) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-brand-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <h3 className="font-semibold text-brand-900">{title}</h3>
      <p className="text-sm text-brand-900/70">{description}</p>
      <Link href={href} className="mt-auto inline-flex w-fit rounded-lg bg-brand-900 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700">{buttonText}</Link>
    </div>
  );
}
