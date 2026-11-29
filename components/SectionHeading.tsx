interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  as?: "h1" | "h2";
}

export default function SectionHeading({ title, subtitle, as = "h2" }: SectionHeadingProps) {
  const Tag = as;
  return (
    <div className="mb-8">
      <Tag className={`${as === "h1" ? "text-3xl sm:text-4xl" : "text-2xl"} font-bold text-brand-900`}>{title}</Tag>
      {subtitle && <p className="mt-2 max-w-2xl text-brand-700/80">{subtitle}</p>}
    </div>
  );
}
