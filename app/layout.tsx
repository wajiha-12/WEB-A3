import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { AppProvider } from "@/context/AppContext";
import { getBootstrap } from "@/lib/queries";
import { getCurrentUser } from "@/lib/session";

export const metadata: Metadata = {
  title: { default: "FurEver: adopt a pet, book a vet", template: "%s | FurEver" },
  description: "Adopt a pet, rehome oneand book a vet appointment with FurEver.",
};


//pages are renderedd on request bcz it epends on who is logged in
export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {

  const initial = await getBootstrap(await getCurrentUser());
  return (
   
   <html lang="en">
      <body className="flex min-h-screen flex-col">
        <AppProvider initial={initial}>
          <Navbar />
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>

  );
}
