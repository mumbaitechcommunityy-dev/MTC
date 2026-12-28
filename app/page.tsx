"use client";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import StatsBar from "@/components/StatsBar";
import CircularSponsors from "@/components/CircularSponsors";
import Testimonials from "@/components/Testimonials";
import { ArrowRight } from "lucide-react";

// Dynamic import with ssr: false prevents floating ribbon hydration mismatch,
// while the fixed-height loading fallback keeps #gallery anchored in DOM immediately.
const GallerySectionGlobe = dynamic(
  () => import("@/components/GallerySectionGlobe"),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[680px] sm:h-[780px] md:h-[880px] bg-black" />
    ),
  }
);

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function HomePage() {
  useReveal();

  return (
    <div className="bg-white">
      {/* ====== HERO / ABOUT MTC ====== */}
      <section
        id="about"
        className="relative pt-32 pb-20 sm:pt-36 sm:pb-28 lg:min-h-[650px] flex items-center overflow-hidden border-b border-gray-200"
      >
        {/* Mumbai City Black & White Background */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-no-repeat bg-[position:70%_40%] md:bg-[position:right_40%] opacity-100 pointer-events-none"
          style={{
            backgroundImage: `url('/hero-mumbai-bg.jpg')`,
          }}
        />
        {/* Crisp left backdrop fade so text never clashes with the Sea Link towers, plus smooth bottom fade */}
        <div className="absolute inset-0 z-0 bg-linear-to-r from-white via-white/85 sm:via-white/65 lg:via-white/40 to-transparent pointer-events-none" />
        <div className="absolute inset-0 z-0 bg-linear-to-b from-white/30 via-transparent to-white pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
          {/* Keep text compact in the left sky column so the Sea Link & Worli skyline frame cleanly on the right */}
          <div className="max-w-lg sm:max-w-xl lg:max-w-[540px] xl:max-w-[600px]">
            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-[4.35rem] xl:text-[5.25rem] font-display text-black leading-[0.95] mb-5 sm:mb-7 tracking-tight">
              WHERE MUMBAI&apos;S BUILDERS
              <br />
              LEARN, SHIP &amp; CONNECT
            </h1>

            <p className="text-base sm:text-lg max-w-lg mb-8 sm:mb-10 leading-relaxed text-gray-700 font-medium">
              From college freshers to Series B founders — 50,000+ developers, designers, and
              entrepreneurs building together. Join Mumbai&apos;s fastest-growing tech community.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <a
                href="https://chat.whatsapp.com/KymOgjfhxhf4JKXWMpv5QV?s=cl&p=a&iam=2"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold text-white bg-black transition-all hover:scale-105 hover:bg-gray-900 shadow-xl"
              >
                Join Mumbai Tech Community <ArrowRight size={18} />
              </a>
              <a
                href="https://www.vybedriven.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full text-sm sm:text-base font-bold transition-all hover:scale-105 bg-white/85 backdrop-blur-sm border-2 border-gray-300 text-black hover:border-black"
              >
                Explore Events
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ====== STATS ====== */}
      <StatsBar />

      {/* ====== SPONSORS ====== */}
      <CircularSponsors />

      {/* ====== TESTIMONIALS ====== */}
      <Testimonials />

      {/* ====== GALLERY (3D RIBBON) ====== */}
      <div id="gallery" className="scroll-mt-20">
        <GallerySectionGlobe />
      </div>
    </div>
  );
}
