"use client";

import { useApp } from "@/context/AppContext";

interface UserGreetingProps {
  subtitle: string;
}

export default function UserGreeting({ subtitle }: UserGreetingProps) {
  const { user } = useApp();
  return (
    <div className="mb-8">
      <h1 className="text-3xl font-bold text-brand-900 sm:text-4xl">Welcome{user ? `, ${user.name}` : ""} 🐾</h1>
      <p className="mt-2 text-brand-700/80">{subtitle}</p>
    </div>
  );
}
