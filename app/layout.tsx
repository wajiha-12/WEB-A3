import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { AppProvider } from "@/context/AppContext";

export const metadata: Metadata = {
  title: { 
    default: "FurEver: adopt a pet, book a vet", template: "%s | FurEver" },
  description:"Adopt a pet, rehome one, and book a vet appointment with FurEver",
};

export default function RootLayout({ children }:{children:React.ReactNode }){
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </AppProvider>
      </body>

    </html>

  );
}

/*i so eepyy:((*/
