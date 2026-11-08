"use client";

import Image from "next/image";

interface PartnerItem {
  name: string;
  logo: string;
  badge: boolean;
}

// Line 1: Corporate & Industry Sponsors
const SPONSORS: PartnerItem[] = [
  { name: "Google Developers", logo: "/partners/google-developers.webp", badge: true },
  { name: "GitHub", logo: "/partners/github.webp", badge: false },
  { name: "Cisco", logo: "/partners/cisco.webp", badge: false },
  { name: "Pizza Hut", logo: "/partners/pizza-hut.webp", badge: false },
  { name: "n8n", logo: "/partners/n8n.webp", badge: false },
  { name: "NIIT Foundation", logo: "/partners/niit-foundation.webp", badge: true },
  { name: "Icy Pluto", logo: "/partners/icypluto.webp", badge: false },
];

// Line 2: College & Campus Club Partners
const COLLEGE_PARTNERS: PartnerItem[] = [
  { name: "DJSCE Mumbai", logo: "/partners/djsce.webp", badge: true },
  { name: "CSI SIESGST", logo: "/partners/csi-siesgst.webp", badge: true },
  { name: "Thadomal Shahani (TSEC)", logo: "/partners/thadomal-tsec.webp", badge: true },
  { name: "Thakur College (TCET)", logo: "/partners/thakur-tsec.webp", badge: true },
  { name: "Xavier Institute (XIE)", logo: "/partners/xie.webp", badge: true },
];

export default function CircularSponsors() {
  const renderRow = (items: PartnerItem[], direction: "left" | "right") => {
    // 6x repetition ensures continuous infinite wrapping on all screen widths
    const repeated = [
      ...items,
      ...items,
      ...items,
      ...items,
      ...items,
      ...items,
    ];

    return (
      <div className="partner-window">
        {/* The moving track */}
        <div className={`partner-track partner-track-${direction}`}>
          {repeated.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className={`partner-logo ${partner.badge ? "partner-badge-card" : ""}`}
              aria-hidden={index >= items.length}
            >
              <Image
                src={partner.logo}
                alt={index < items.length ? partner.name : ""}
                width={160}
                height={64}
                className="max-h-12 max-w-[140px] w-auto h-auto object-contain select-none"
                loading="eager"
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      id="sponsors"
      className="py-24 bg-black text-white relative flex flex-col items-center overflow-hidden"
    >
      {/* Background ambient neon glow */}
      <div className="pointer-events-none absolute inset-x-[15%] top-1/2 h-56 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl" />

      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10 mb-12">
        <div className="text-xs font-bold uppercase tracking-widest mb-4 text-gray-500">
          PARTNERS &amp; SPONSORS
        </div>
        <h2 className="text-5xl md:text-6xl font-display mb-4">
          POWERED BY THE BEST
        </h2>
        <p className="text-gray-400 font-medium max-w-2xl mx-auto">
          Collaborating with industry leaders, engineering colleges, and developer ecosystems across Mumbai.
        </p>
      </div>

      {/* Two Opposite-Moving Marquee Lines */}
      <div className="w-full space-y-8 relative z-10 my-4">
        {/* Line 1: Sponsors (Company Logos -> Moving Right) */}
        <div>
          <div className="max-w-7xl mx-auto px-6 mb-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-500">
              Industry Sponsors &amp; Tech Giants
            </span>
          </div>
          {renderRow(SPONSORS, "right")}
        </div>

        {/* Line 2: Partners (College and College Club Logos -> Moving Left) */}
        <div>
          <div className="max-w-7xl mx-auto px-6 mb-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-500">
              College &amp; Campus Club Partners
            </span>
          </div>
          {renderRow(COLLEGE_PARTNERS, "left")}
        </div>
      </div>

      {/* Metrics Bar */}
      <div className="max-w-4xl mx-auto w-full px-6 grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-center border-t border-gray-800/80 pt-12 relative z-10">
        <div>
          <div className="text-5xl font-display mb-2">50+</div>
          <div className="text-xs font-bold uppercase tracking-widest text-gray-500">
            SPONSORS &amp; PARTNERS
          </div>
        </div>
        <div className="md:border-l md:border-r border-gray-800/80">
          <div className="text-5xl font-display mb-2">5+</div>
          <div className="text-xs font-bold uppercase tracking-widest text-gray-500">
            YEARS RUNNING
          </div>
        </div>
        <div>
          <div className="text-5xl font-display mb-2">120K+</div>
          <div className="text-xs font-bold uppercase tracking-widest text-gray-500">
            CAMPUS REACH
          </div>
        </div>
      </div>

      <div className="text-center mt-12 relative z-10">
        <a
          href="mailto:sponsor@mumbaitechcommunity.in"
          className="inline-flex items-center gap-2 text-sm font-bold tracking-wider text-gray-300 hover:text-white transition-colors uppercase border border-gray-800 hover:border-gray-600 bg-white/5 hover:bg-white/10 px-6 py-3 rounded-full"
        >
          INTERESTED IN SPONSORING? GET IN TOUCH &rarr;
        </a>
      </div>
    </section>
  );
}
