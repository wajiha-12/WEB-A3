interface StatusBadgeProps {
  status: string;
}

const colours: Record<string, string> = {
  Available: "bg-[#d4edda] text-[#155724]",
  Approved: "bg-[#d4edda] text-[#155724]",
  Active: "bg-[#d4edda] text-[#155724]",
  Done: "bg-[#d6e4f5] text-[#1f4a7a]",
  Pending: "bg-[#ffe9c2] text-[#7a4b00]",
  Adopted: "bg-[#f8d7da] text-[#721c24]",
  Rejected: "bg-[#f8d7da] text-[#721c24]",
  Banned: "bg-[#f8d7da] text-[#721c24]",
  Canceled: "bg-[#e5e1de] text-[#4a423d]",
  Inactive: "bg-[#e5e1de] text-[#4a423d]",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${colours[status] ?? "bg-brand-100 text-brand-700"}`}>{status}</span>;
}
