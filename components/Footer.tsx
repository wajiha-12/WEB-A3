import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-brand-900 text-brand-100">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="text-lg font-bold text-white">🐾 FurEver</p>
          <p className="mt-2 text-sm text-brand-200">Adopt a pet, rehome oneand book a vet, all in one place.</p>
        </div>
        <div>
          <p className="font-semibold text-white">Explore</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li><Link href="/adopt" className="hover:text-sun">Adopt a pet</Link></li>
            <li><Link href="/about" className="hover:text-sun">About</Link></li>
            <li><Link href="/login" className="hover:text-sun">Log in</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Contact</p>
          <p className="mt-2 text-sm">hello@furever.example</p>
          <p className="text-sm">Rawalpindi, Punjab, Pakistan</p>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs text-brand-200">© 2026 FurEver:3</p>
    
    </footer>
  );
}
