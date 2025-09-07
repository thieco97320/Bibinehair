"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-black/80 backdrop-blur border-b border-white/10 text-white">
      <Link href="/" className="flex items-center" aria-label="Accueil Bibine Hair & More">
        <img src="/images/logo-bhm.png" alt="Bibine Hair & More" className="h-10 w-auto" />
      </Link>
      <div className="flex items-center gap-4 text-sm opacity-80">
        <Link href="/collections/perruques" className="hover:opacity-100">Perruques</Link>
        <Link href="/collections/bundles" className="hover:opacity-100">Bundles</Link>
        <Link href="/collections/accessoires" className="hover:opacity-100">Accessoires</Link>
        <Link href="/collections/beaute" className="hover:opacity-100">Beauté</Link>
      </div>
    </nav>
  );
}
