"use client";

import Image from "next/image";

interface PartnerItem {
  name: string;
  logo: string;
  badge: boolean;
}

// Line 1: Corporate, Tech & Ecosystem Sponsors
const SPONSORS: PartnerItem[] = [
  { name: "Google Developers", logo: "/partners/google-developers.webp", badge: true },
  { name: "Cisco", logo: "/partners/cisco.webp", badge: true },
  { name: "Pizza Hut", logo: "/partners/pizza-hut.webp", badge: true },
  { name: "n8n", logo: "/partners/n8n.webp", badge: false },
  { name: "NIIT Foundation", logo: "/partners/niit-foundation.webp", badge: true },
  { name: "Icy Pluto", logo: "/partners/icypluto.webp", badge: true },
  { name: "Infraon", logo: "/partners/infraon.webp", badge: true },
  { name: "IET", logo: "/partners/iet.webp", badge: true },
  { name: "DevSphere India", logo: "/partners/devsphere-india.webp", badge: false },
  { name: "Institution's Innovation Council", logo: "/partners/iic.webp", badge: true },
];

// Line 2: College & Campus Club Partners
const COLLEGE_PARTNERS: PartnerItem[] = [
  { name: "IIT Bombay", logo: "/partners/iit-bombay.webp", badge: true },
  { name: "SVKM's NMIMS University", logo: "/partners/nmims.webp", badge: true },
  { name: "DJSCE Mumbai", logo: "/partners/djsce.webp", badge: true },
  { name: "FR. CRCE Bandra", logo: "/partners/crce-bandra.webp", badge: true },
  { name: "SIES College", logo: "/partners/sies-asc.webp", badge: true },
  { name: "IIC DJSCE", logo: "/partners/iic-djsce.webp", badge: true },
  { name: "CSI SIESGST", logo: "/partners/csi-siesgst.webp", badge: false },
  { name: "IEEE SLRTCE", logo: "/partners/ieee-slrtce.webp", badge: true },
  { name: "FCRIT Vashi", logo: "/partners/fcrit.webp", badge: true },
  { name: "Thadomal Shahani (TSEC)", logo: "/partners/thadomal-tsec.webp", badge: true },
  { name: "Thakur College (TCET)", logo: "/partners/thakur-tsec.webp", badge: true },
  { name: "Xavier Institute (XIE)", logo: "/partners/xie.webp", badge: true },
];

const PARTNER_MAILTO =
  "mailto:mumbaitechcommunityy@gmail.com?subject=Partnership%20Inquiry%20%E2%80%94%20Mumbai%20Tech%20Community&body=Hi%20MTC%20Team%2C%0A%0AI%27d%20love%20to%20discuss%20partnering%20with%20Mumbai%20Tech%20Community.%0A%0AName%3A%20%0AOrganization%20%2F%20College%3A%20%0APartnership%20Type%3A%20%0ADetails%3A%20";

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
                unoptimized
                className="max-h-9 sm:max-h-12 max-w-[110px] sm:max-w-[140px] w-auto h-auto object-contain select-none"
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
      className="py-16 sm:py-24 bg-black text-white relative flex flex-col items-center overflow-hidden scroll-mt-16"
    >
      {/* Background ambient neon glow */}
      <div className="pointer-events-none absolute inset-x-[15%] top-1/2 h-56 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl" />

      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10 mb-10 sm:mb-12">
        <div className="text-xs font-bold uppercase tracking-widest mb-3 sm:mb-4 text-gray-500">
        PARTNERS
        </div>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-display mb-3 sm:mb-4">
          TRUSTED BY AMAZING PARTNERS
        </h2>
      </div>

      {/* Two Opposite-Moving Marquee Lines */}
      <div className="w-full space-y-8 relative z-10 my-4">
        {renderRow(SPONSORS, "right")}
        {renderRow(COLLEGE_PARTNERS, "left")}
      </div>

      <div className="text-center mt-12 sm:mt-16 px-4 relative z-10">
        <a
          href={PARTNER_MAILTO}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wider text-gray-300 hover:text-white transition-colors uppercase border border-gray-800 hover:border-gray-600 bg-white/5 hover:bg-white/10 px-5 sm:px-6 py-3 rounded-full"
        >
          INTERESTED IN Partnering With Us ? GET IN TOUCH &rarr;
        </a>
      </div>
    </section>
  );
}
