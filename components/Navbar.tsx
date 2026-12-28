// components/Navbar.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "/about", id: "about", label: "About MTC" },
  { href: "/#sponsors", id: "sponsors", label: "Partners & Sponsors" },
  { href: "/#gallery", id: "gallery", label: "Explore Events" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");
  const pathname = usePathname();

  const isHome = pathname === "/";
  const applyScrolledStyle = isHome ? scrolled : true;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      if (window.location.pathname === "/") {
        const offset = 140;
        const galleryEl = document.getElementById("gallery");
        const sponsorsEl = document.getElementById("sponsors");

        if (galleryEl && galleryEl.getBoundingClientRect().top <= offset) {
          setActiveSection("gallery");
        } else if (sponsorsEl && sponsorsEl.getBoundingClientRect().top <= offset) {
          setActiveSection("sponsors");
        } else {
          setActiveSection("about");
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        applyScrolledStyle
          ? "bg-white/90 backdrop-blur-md border-b border-gray-200/80 shadow-xs"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 transition-transform hover:scale-105 shrink-0">
          <Image
            src="/official_logo.jpeg"
            alt="Mumbai Tech Community"
            width={38}
            height={38}
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover ring-2 ${
              applyScrolledStyle ? "ring-gray-200" : "ring-white/30"
            }`}
            priority
          />
          <span
            className={`font-bold text-base sm:text-lg leading-none tracking-tight transition-colors ${
              !applyScrolledStyle ? "text-white" : "text-black"
            }`}
          >
            Mumbai{" "}
            <span
              className={`font-medium transition-colors ${
                applyScrolledStyle ? "text-gray-500" : "text-white/80"
              }`}
            >
              Tech Community
            </span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div
          className={`hidden md:flex items-center p-1 rounded-full transition-colors ${
            applyScrolledStyle
              ? "bg-gray-100/90 border border-gray-200/50"
              : "bg-white/10 backdrop-blur-sm border border-white/10"
          }`}
        >
          {LINKS.map((l) => {
            const isActive = l.href === "/about" ? pathname === "/about" : isHome && activeSection === l.id;
            return (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setActiveSection(l.id)}
                className={`text-xs lg:text-sm font-semibold px-3 lg:px-4 py-1.5 rounded-full whitespace-nowrap transition-all ${
                  isActive
                    ? applyScrolledStyle
                      ? "bg-white text-black shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                      : "bg-white/20 text-white shadow-sm"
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
        <div className="hidden md:flex items-center gap-3 shrink-0">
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
          <a
            href="https://chat.whatsapp.com/KymOgjfhxhf4JKXWMpv5QV?s=cl&p=a&iam=2"
            target="_blank"
            rel="noopener noreferrer"
            className="press-scale inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-all hover:-translate-y-0.5 bg-black text-white hover:bg-black/90 shadow"
          >
            Join community
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button
          className={`md:hidden p-2 rounded-lg transition-colors ${
            !applyScrolledStyle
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
        <div className="md:hidden absolute top-full left-0 right-0 p-5 flex flex-col gap-3 shadow-2xl transition-all border-b bg-white border-gray-200 text-black">
          {LINKS.map((l) => {
            const isActive = l.href === "/about" ? pathname === "/about" : isHome && activeSection === l.id;
            return (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => {
                  setActiveSection(l.id);
                  setOpen(false);
                }}
                className={`text-base font-semibold px-3 py-2.5 rounded-xl transition-colors flex items-center justify-between ${
                  isActive
                    ? "bg-gray-100 text-black font-bold"
                    : "text-gray-700 hover:text-black hover:bg-gray-50"
                }`}
              >
                <span>{l.label}</span>
              </Link>
            );
          })}

          <div className="flex flex-col gap-3 mt-2 pt-4 border-t border-gray-100">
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
            <a
              href="https://chat.whatsapp.com/KymOgjfhxhf4JKXWMpv5QV?s=cl&p=a&iam=2"
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 rounded-xl font-bold text-center text-sm transition-all bg-black text-white hover:bg-black/90"
              onClick={() => setOpen(false)}
            >
              Join community
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
