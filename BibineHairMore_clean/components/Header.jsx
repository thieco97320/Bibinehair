"use client";
import { ShoppingBag, Search } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Header(){
  const [open, setOpen] = useState(false);
  return (
    <header className="section py-6">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-xl md:text-2xl font-serif tracking-wide">
          <span className="pr-2">Bibine</span>
          <span className="opacity-80">Hair&nbsp;and&nbsp;More</span>
        </Link>
        <nav className="hidden md:flex gap-8 text-sm opacity-90">
          <Link href="/shop">Shop</Link>
          <Link href="/about">À propos</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="flex items-center gap-3">
          <button aria-label="Recherche" className="btn-ghost"><Search size={18} /></button>
          <button aria-label="Panier" className="btn-ghost"><ShoppingBag size={18} /></button>
          <button className="md:hidden btn-ghost" onClick={()=>setOpen(!open)}>Menu</button>
        </div>
      </div>
      {open && (
        <div className="mt-4 md:hidden flex flex-col gap-2">
          <Link href="/shop" onClick={()=>setOpen(false)}>Shop</Link>
          <Link href="/about" onClick={()=>setOpen(false)}>À propos</Link>
          <Link href="/contact" onClick={()=>setOpen(false)}>Contact</Link>
        </div>
      )}
    </header>
  );
}
