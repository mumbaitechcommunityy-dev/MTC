// components/Navbar.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "/discover", label: "Discover" },
  { href: "/events", label: "Events" },
  { href: "/opportunities", label: "Opportunities" },
  { href: "/#community", label: "Community" },
  { href: "/#sponsors", label: "Sponsors" },
  { href: "/about", label: "About Us" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";
  const applyScrolledStyle = isHome ? scrolled : true;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        applyScrolledStyle ? "bg-white/80 backdrop-blur-md border-b border-gray-200" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 transition-transform hover:scale-105">
          <Image
            src="/official_logo.jpeg"
            alt="Mumbai Tech Community"
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-200"
            priority
          />
          <span className={`font-bold text-lg leading-none tracking-tight hidden sm:block transition-colors ${applyScrolledStyle ? "text-black" : "text-white"}`}>
            Mumbai <span className={`font-medium transition-colors ${applyScrolledStyle ? "text-gray-500" : "text-white/80"}`}>Tech</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className={`hidden md:flex items-center p-1 rounded-full transition-colors ${applyScrolledStyle ? "bg-gray-100/80" : "bg-white/10 backdrop-blur-sm"}`}>
          {LINKS.map((l) => {
            const isActive = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.label}
                href={l.href}
                className={`text-sm font-semibold px-4 py-1.5 rounded-full transition-all ${
                  isActive 
                    ? applyScrolledStyle 
                      ? "bg-white text-black shadow-[0_2px_8px_rgba(0,0,0,0.08)]" 
                      : "bg-white/20 text-white shadow-sm"
                    : applyScrolledStyle
                      ? "text-gray-500 hover:text-black hover:bg-black/5"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://www.vybedriven.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="press-scale inline-flex items-center justify-center rounded-full bg-black border border-white/15 px-3.5 py-1.5 shadow-sm transition-all hover:bg-black/90 hover:border-white/30 hover:-translate-y-0.5 group"
            aria-label="Vybe Driven"
          >
            <Image
              src="/vybe-driven-logo.webp"
              alt="Vybe Driven"
              width={98}
              height={35}
              className="h-6 w-auto object-contain transition-transform group-hover:scale-105"
              priority
            />
          </a>
          <Link
            href="/join"
            className="press-scale inline-flex items-center justify-center rounded-full bg-black px-4 py-2 text-sm font-medium text-white shadow transition-all hover:bg-black/90 hover:-translate-y-0.5"
          >
            Join community
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden p-2 transition-colors ${applyScrolledStyle ? "text-gray-500 hover:text-black" : "text-white/80 hover:text-white"}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 p-6 flex flex-col gap-4 shadow-xl">
          {LINKS.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-lg font-bold text-gray-600 hover:text-black"
            >
              {l.label}
            </Link>
          ))}
          <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-gray-100">
            <a
              href="https://www.vybedriven.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 rounded-xl flex items-center justify-center bg-black border border-white/15 shadow-sm"
              onClick={() => setOpen(false)}
              aria-label="Vybe Driven"
            >
              <Image
                src="/vybe-driven-logo.webp"
                alt="Vybe Driven"
                width={112}
                height={40}
                className="h-7 w-auto object-contain"
              />
            </a>
            <Link
              href="/join"
              className="py-3 rounded-xl font-bold text-center bg-black text-white"
              onClick={() => setOpen(false)}
            >
              Join community
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
