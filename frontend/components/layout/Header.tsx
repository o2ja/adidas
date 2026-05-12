"use client";

import Link from "next/link";
import { ShoppingBag, Menu } from "lucide-react";
import { useState } from "react";
import MobileMenu from "./MobileMenu";

const NAV_LINKS = [
  { label: "Products", href: "/products" },
  { label: "Running", href: "/products?category=running" },
  { label: "Lifestyle", href: "/products?category=lifestyle" },
  { label: "Training", href: "/products?category=training" },
  { label: "Originals", href: "/products?category=originals" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-adidas-gray-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tighter font-adidas">ADIDAS</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-adidas-gray-500 hover:text-black transition-colors uppercase tracking-wide"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-adidas-gray-100 rounded-full transition-colors">
            <ShoppingBag size={20} />
          </button>
          <button
            className="md:hidden p-2 hover:bg-adidas-gray-100 rounded-full transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <MobileMenu links={NAV_LINKS} onClose={() => setMobileOpen(false)} />
      )}
    </header>
  );
}
