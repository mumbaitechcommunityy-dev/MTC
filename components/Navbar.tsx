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
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";
  const isDarkPage = pathname === "/discover";
  const applyScrolledStyle = isHome ? scrolled : true;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);



  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isDarkPage
          ? "bg-[#07080c]/90 backdrop-blur-md border-b border-white/10"
          : applyScrolledStyle
          ? "bg-white/90 backdrop-blur-md border-b border-gray-200/80 shadow-xs"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 transition-transform hover:scale-105 shrink-0">
          <Image
            src="/official_logo.jpeg"
            alt="Mumbai Tech Community"
            width={38}
            height={38}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover ring-2 ${
              isDarkPage ? "ring-white/20" : applyScrolledStyle ? "ring-gray-200" : "ring-white/30"
            }`}
            priority
          />
          <span
            className={`font-bold text-base sm:text-lg leading-none tracking-tight transition-colors ${
              isDarkPage || !applyScrolledStyle ? "text-white" : "text-black"
            }`}
          >
            Mumbai{" "}
            <span
              className={`font-medium transition-colors ${
                isDarkPage
                  ? "text-neon"
                  : applyScrolledStyle
                  ? "text-gray-500"
                  : "text-white/80"
              }`}
            >
              Tech
            </span>
          </span>
        </Link>

        {/* Desktop Links (Removed Community and Sponsors as requested) */}
        <div
          className={`hidden md:flex items-center p-1 rounded-full transition-colors ${
            isDarkPage
              ? "bg-white/[0.07] border border-white/10"
              : applyScrolledStyle
              ? "bg-gray-100/90 border border-gray-200/50"
              : "bg-white/10 backdrop-blur-sm border border-white/10"
          }`}
        >
          {LINKS.map((l) => {
            const isActive = pathname.startsWith(l.href);
            return (
              <Link
                key={l.label}
                href={l.href}
                className={`text-sm font-semibold px-4 py-1.5 rounded-full transition-all ${
                  isActive
                    ? isDarkPage
                      ? "bg-neon text-black font-bold shadow-[0_0_12px_rgba(57,255,20,0.3)]"
                      : applyScrolledStyle
                      ? "bg-white text-black shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                      : "bg-white/20 text-white shadow-sm"
                    : isDarkPage
                    ? "text-white/70 hover:text-white hover:bg-white/10"
                    : applyScrolledStyle
                    ? "text-gray-600 hover:text-black hover:bg-black/5"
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
            className="press-scale inline-flex items-center justify-center rounded-full bg-black border border-white/20 px-3.5 py-1.5 shadow-sm transition-all hover:bg-black/90 hover:border-white/40 hover:-translate-y-0.5 group"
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
            className={`press-scale inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
              isDarkPage
                ? "bg-neon text-black hover:bg-neon/90 shadow-[0_0_15px_rgba(57,255,20,0.25)]"
                : "bg-black text-white hover:bg-black/90 shadow"
            }`}
          >
            Join community
          </Link>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className={`md:hidden p-2 rounded-lg transition-colors ${
            isDarkPage || !applyScrolledStyle
              ? "text-white hover:bg-white/10"
              : "text-gray-700 hover:bg-gray-100"
          }`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div
          className={`md:hidden absolute top-full left-0 right-0 p-5 flex flex-col gap-3 shadow-2xl transition-all border-b ${
            isDarkPage
              ? "bg-[#0b0c12] border-white/10 text-white"
              : "bg-white border-gray-200 text-black"
          }`}
        >
          {LINKS.map((l) => {
            const isActive = pathname.startsWith(l.href);
            return (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`text-base font-semibold px-3 py-2.5 rounded-xl transition-colors flex items-center justify-between ${
                  isActive
                    ? isDarkPage
                      ? "bg-neon/15 text-neon border border-neon/30"
                      : "bg-gray-100 text-black font-bold"
                    : isDarkPage
                    ? "text-white/80 hover:text-white hover:bg-white/5"
                    : "text-gray-700 hover:text-black hover:bg-gray-50"
                }`}
              >
                <span>{l.label}</span>
                {isActive && <span className="w-1.5 h-1.5 rounded-full bg-neon" />}
              </Link>
            );
          })}

          <div
            className={`flex flex-col gap-3 mt-2 pt-4 border-t ${
              isDarkPage ? "border-white/10" : "border-gray-100"
            }`}
          >
            <a
              href="https://www.vybedriven.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 rounded-xl flex items-center justify-center bg-black border border-white/20 shadow-sm"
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
              className={`py-3 rounded-xl font-bold text-center text-sm transition-all ${
                isDarkPage
                  ? "bg-neon text-black hover:bg-neon/90"
                  : "bg-black text-white hover:bg-black/90"
              }`}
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
