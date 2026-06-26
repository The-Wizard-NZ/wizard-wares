"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/catalogue", label: "Catalogue" },
    { href: "/catalogue?category=sealed", label: "Sealed" },
    { href: "/catalogue?category=singles", label: "Singles" },
    { href: "/catalogue?category=accessories", label: "Accessories" },
    { href: "/enquiry", label: "Enquire" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gold/20 bg-ink/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/logo-icon.png"
            alt="Wizard & Wares"
            width={38}
            height={38}
            className="opacity-90 group-hover:opacity-100 transition-opacity"
          />
          <span className="font-display text-lg tracking-wide text-parchment group-hover:text-gold transition-colors">
            wizard <span className="text-gold">&</span> wares
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-mist hover:text-gold transition-colors tracking-wider uppercase"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-parchment hover:text-gold transition-colors"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gold/20 bg-ink px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm text-mist hover:text-gold transition-colors tracking-wider uppercase"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
