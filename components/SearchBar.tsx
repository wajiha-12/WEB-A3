interface SearchBarProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}

export default function SearchBar({ id = "search", value, onChange, placeholder = "Search…", label = "Search" }: SearchBarProps) {
  return (
    <div className="min-w-[200px] flex-1">
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-brand-700">{label}</label>
      <input id={id} type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full rounded-lg border border-brand-200 bg-white px-3 py-2.5 text-sm focus:border-brand-600" />
    </div>
  );
}
