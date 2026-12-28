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
  { href: "/#gallery", id: "gallery", label: "Events Gallery" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("about");
  const [overDark, setOverDark] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";

  useEffect(() => {
    const updateScrollState = () => {
      if (window.location.pathname !== "/") {
        setOverDark(false);
        return;
      }

      const navProbeY = 56;
      const sponsorsEl = document.getElementById("sponsors");
      const galleryEl = document.getElementById("gallery");

      const inDarkSection = (el: HTMLElement | null) => {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= navProbeY && rect.bottom > navProbeY;
      };

      setOverDark(inDarkSection(sponsorsEl) || inDarkSection(galleryEl));

      const offset = 140;
      if (galleryEl && galleryEl.getBoundingClientRect().top <= offset) {
        setActiveSection("gallery");
      } else if (sponsorsEl && sponsorsEl.getBoundingClientRect().top <= offset) {
        setActiveSection("sponsors");
      } else {
        setActiveSection("about");
      }
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, [pathname]);

  // Smooth scroll handler for homepage hash links so clicking always works even from initial load
  const handleHashNav = (e: React.MouseEvent, id: string, href: string) => {
    setActiveSection(id);
    setOpen(false);
    if (isHome && href.startsWith("/#")) {
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", href);
      }
    }
  };

  const darkGlass = isHome && overDark;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 pt-3 sm:pt-4 px-3 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-7xl mx-auto px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl sm:rounded-full flex items-center justify-between gap-4 backdrop-blur-xl backdrop-saturate-150 transition-all duration-300 ${
          darkGlass
            ? "bg-black/45 border border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            : "bg-white/40 border border-black/[0.08] ring-1 ring-white/50 shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
        }`}
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 transition-transform hover:scale-[1.03] shrink-0"
        >
          <Image
            src="/official_logo.jpeg"
            alt="Mumbai Tech Community"
            width={36}
            height={36}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover ring-2 ${
              darkGlass ? "ring-white/25" : "ring-black/10"
            }`}
            priority
          />
          <span
            className={`font-sans font-bold text-xs sm:text-sm xl:text-base leading-none tracking-tight whitespace-nowrap transition-colors ${
              darkGlass ? "text-white" : "text-black"
            }`}
          >
            Mumbai Tech{" "}
            <span
              className={`font-medium transition-colors ${
                darkGlass ? "text-gray-300" : "text-gray-600"
              }`}
            >
              Community
            </span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div
          className={`hidden lg:flex items-center p-1 rounded-full transition-colors ${
            darkGlass
              ? "bg-white/10 border border-white/10"
              : "bg-black/[0.045] border border-black/[0.05]"
          }`}
        >
          {LINKS.map((l) => {
            const isActive =
              l.href === "/about"
                ? pathname === "/about"
                : isHome && activeSection === l.id;
            return (
              <Link
                key={l.label}
                href={l.href}
                onClick={(e) => handleHashNav(e, l.id, l.href)}
                className={`text-xs xl:text-sm font-semibold px-3 xl:px-4 py-1.5 rounded-full whitespace-nowrap transition-all ${
                  isActive
                    ? darkGlass
                      ? "bg-white/20 text-white shadow-xs"
                      : "bg-white/85 text-black shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                    : darkGlass
                    ? "text-white/75 hover:text-white hover:bg-white/10"
                    : "text-gray-700 hover:text-black hover:bg-white/50"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href="https://www.vybedriven.in/"
            target="_blank"
            rel="noopener noreferrer"
            className={`press-scale inline-flex items-center justify-center rounded-full px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-semibold whitespace-nowrap transition-all hover:-translate-y-0.5 ${
              darkGlass
                ? "bg-white/10 text-white border border-white/20 hover:bg-white/20"
                : "bg-white/65 text-black border border-black/15 hover:bg-white shadow-2xs"
            }`}
          >
            Explore Events
          </a>
          <a
            href="https://chat.whatsapp.com/KymOgjfhxhf4JKXWMpv5QV?s=cl&p=a&iam=2"
            target="_blank"
            rel="noopener noreferrer"
            className={`press-scale inline-flex items-center justify-center rounded-full px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-semibold whitespace-nowrap transition-all hover:-translate-y-0.5 shadow-sm ${
              darkGlass
                ? "bg-white text-black hover:bg-gray-200"
                : "bg-black text-white hover:bg-gray-900"
            }`}
          >
            Join community
          </a>
        </div>

        {/* Mobile / Tablet Toggle Button */}
        <button
          type="button"
          className={`lg:hidden p-2 rounded-full transition-colors cursor-pointer ${
            darkGlass
              ? "text-white hover:bg-white/10"
              : "text-gray-800 hover:bg-black/5"
          }`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile / Tablet Glassy Dropdown */}
      {open && (
        <div
          className={`pointer-events-auto lg:hidden mt-2 max-w-7xl mx-auto p-4 rounded-2xl flex flex-col gap-2 shadow-2xl backdrop-blur-2xl backdrop-saturate-150 transition-all border ${
            darkGlass
              ? "bg-black/85 border-white/15 text-white"
              : "bg-white/85 border-black/10 text-black"
          }`}
        >
          {LINKS.map((l) => {
            const isActive =
              l.href === "/about"
                ? pathname === "/about"
                : isHome && activeSection === l.id;
            return (
              <Link
                key={l.label}
                href={l.href}
                onClick={(e) => handleHashNav(e, l.id, l.href)}
                className={`text-sm font-semibold px-3.5 py-2.5 rounded-xl transition-colors flex items-center justify-between ${
                  isActive
                    ? darkGlass
                      ? "bg-white/15 text-white font-bold"
                      : "bg-black/[0.07] text-black font-bold"
                    : darkGlass
                    ? "text-white/80 hover:text-white hover:bg-white/10"
                    : "text-gray-700 hover:text-black hover:bg-black/5"
                }`}
              >
                <span>{l.label}</span>
              </Link>
            );
          })}

          <div
            className={`flex flex-col gap-2.5 mt-1 pt-3 border-t ${
              darkGlass ? "border-white/15" : "border-black/10"
            }`}
          >
            <a
              href="https://www.vybedriven.in/"
              target="_blank"
              rel="noopener noreferrer"
              className={`py-2.5 rounded-xl font-semibold text-center text-sm transition-all border ${
                darkGlass
                  ? "bg-white/10 text-white border-white/20 hover:bg-white/20"
                  : "bg-white/80 text-black border-black/15 hover:bg-white"
              }`}
              onClick={() => setOpen(false)}
            >
              Explore Events
            </a>
            <a
              href="https://chat.whatsapp.com/KymOgjfhxhf4JKXWMpv5QV?s=cl&p=a&iam=2"
              target="_blank"
              rel="noopener noreferrer"
              className={`py-2.5 rounded-xl font-bold text-center text-sm transition-all ${
                darkGlass
                  ? "bg-white text-black hover:bg-gray-200"
                  : "bg-black text-white hover:bg-gray-900"
              }`}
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
