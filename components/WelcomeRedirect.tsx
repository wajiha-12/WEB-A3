"use client";


import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useApp } from "@/context/AppContext";

const dashboardFor = { user: "/customer", vet: "/vet", admin: "/admin" } as const;

export default function WelcomeRedirect() {
  const router = useRouter();
  const { user } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => router.push(user ? dashboardFor[user.role] : "/login"), 1800);
    
    return () => clearTimeout(timer);
  }, [user, router]);

  return (
    <div className="py-24 text-center">
      <h1 className="text-4xl font-bold text-brand-900 sm:text-5xl">Welcome to FurEver! 🐾</h1>
      <p className="mt-4 text-brand-700">{user ? `Taking you to your dashboard, ${user.name}…` : "Taking you to the log in page…"}</p>
    </div>
  );
}
