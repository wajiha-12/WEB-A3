interface SelectFilterProps {
  id: string;
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}

export default function SelectFilter({ id, label, value, options, onChange }: SelectFilterProps) {
  return (
    <div className="min-w-[140px]">
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-brand-700">{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-brand-200 bg-white px-3 py-2.5 text-sm focus:border-brand-600">
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}
