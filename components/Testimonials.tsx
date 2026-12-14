"use client";

import { useState, useEffect } from "react";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const total = TESTIMONIALS.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, 2400);
    return () => clearInterval(timer);
  }, [total]);

  const visibleCards = [
    TESTIMONIALS[active % total],
    TESTIMONIALS[(active + 1) % total],
    TESTIMONIALS[(active + 2) % total],
  ];

  return (
    <section
      id="community"
      className="py-16 sm:py-24 px-4 sm:px-6 reveal bg-gray-50 border-b border-gray-200"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="text-xs font-bold uppercase tracking-widest mb-3 text-gray-500">
            What Members Say
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black">
            BUILT BY THE COMMUNITY,{" "}
            <span className="text-gray-400">FOR THE COMMUNITY</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-500 mt-3 font-medium">
            Real stories from engineers, founders, students, and investors across Mumbai&apos;s meetups, hackathons, and conferences.
          </p>
        </div>

        {/* Automatic Responsive Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-8">
          {visibleCards.map((t, idx) => (
            <div
              key={`${t.name}-${active}-${idx}`}
              className={`animate-fade-up flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white border border-gray-200 shadow-xs min-h-[220px] ${
                idx === 0 ? "flex" : idx === 1 ? "hidden md:flex" : "hidden lg:flex"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl text-gray-200 font-display leading-none select-none">
                    &ldquo;
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gray-100 text-gray-700 border border-gray-200">
                    {t.tag}
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] text-gray-800 font-medium leading-relaxed mb-6">
                  {t.quote}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white bg-black shrink-0 shadow-xs">
                  {t.avatar}
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-sm text-black truncate">{t.name}</div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 truncate">
                    {t.role}, {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Passive Automatic Progress Indicator */}
        <div className="flex justify-center gap-1.5" aria-hidden="true">
          {TESTIMONIALS.map((_, i) => (
            <span
              key={i}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                background: i === active ? "black" : "#d1d5db",
                width: i === active ? "24px" : "8px",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
