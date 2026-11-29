import type { Metadata } from "next";
import WelcomeRedirect from "@/components/WelcomeRedirect";

export const metadata: Metadata = {
  title: "Welcome",
  description: "Welcome to FurEver.",
};

export default function WelcomePage() {
  return (
    <WelcomeRedirect />
  );
}
