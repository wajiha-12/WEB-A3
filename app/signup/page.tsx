import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Create a FurEver customer account to adopt pets and book vet visits.",
};

export default function Page() {
  return (
    <div>
      <h1>Create your account</h1>
      <AuthForm mode="signup" />
    </div>
  );
}
