import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Users,
  Code2,
  Trophy,
  Mic2,
  Briefcase,
  Building2,
  Globe,
} from "lucide-react";

export const metadata = {
  title: "About MTC & Vybe Driven — Mumbai Tech Community",
  description:
    "Learn about Mumbai Tech Community (MTC) and Vybe Driven — who we are, what we do across meetups, hackathons, conferences, and investor mixers, and how this platform powers Mumbai's tech ecosystem.",
};

const PILLARS = [
  {
    icon: Code2,
    title: "Curated Tech Meetups & Workshops",
    description:
      "Hands-on engineering, AI, cloud, and product design sessions where practitioners share real production architecture and lessons — zero fluff, no generic slide decks.",
  },
  {
    icon: Trophy,
    title: "Hackathons & Buildathons",
    description:
      "High-energy 24-hour shipping sprints that pair college builders and working engineers with industry mentors to take ideas from zero to live demo.",
  },
  {
    icon: Mic2,
    title: "Conferences & Flagship Summits",
    description:
      "Multi-track developer conferences and leadership panels uniting founders, staff engineers, and ecosystem leaders across Mumbai.",
  },
  {
    icon: Briefcase,
    title: "Founder & Investor Mixers",
    description:
      "High-signal rooms where early-stage startup teams pitch live prototypes, receive candid operator feedback, and connect directly with angel investors.",
  },
  {
    icon: Building2,
    title: "College & Industry Partnerships",
    description:
      "Bridging premier Mumbai engineering campuses (DJSCE, TSEC, TCET, XIE, SIESGST) with global tech leaders and platforms like Google Developers, Cisco, Unstop, and n8n.",
  },
];

const HIGHLIGHTS = [
  { value: "50,000+", label: "Community Members" },
  { value: "64+", label: "Events Executed" },
  { value: "10+", label: "Cities Reached" },
  { value: "50+", label: "Partners & Sponsors" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-24 sm:pt-32 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Back link */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-black transition-colors"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </div>

        {/* Main Two-Column Split: Left = MTC & Vybe Driven Logos, Right = Full Information */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN: MTC & Vybe Driven Brand Showcase */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold mb-6">
                <Sparkles size={13} className="text-black" />
                <span>Ecosystem Alliance</span>
              </div>

              {/* MTC Logo Card */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-200/80 mb-4">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden ring-2 ring-black/10 shrink-0 bg-white shadow-sm">
                  <Image
                    src="/official_logo.jpeg"
                    alt="Mumbai Tech Community Logo"
                    fill
                    sizes="80px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                    Community Hub
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-black tracking-tight leading-none mt-0.5">
                    MUMBAI TECH COMMUNITY
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Learn • Ship • Connect
                  </p>
                </div>
              </div>

              {/* Partnership Divider */}
              <div className="flex items-center justify-center gap-3 my-3">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400 px-2">
                  Powered With
                </span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>

              {/* Vybe Driven Logo Card (Framed on Black) */}
              <a
                href="https://www.vybedriven.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="group block p-5 sm:p-6 rounded-2xl bg-black border border-gray-800 hover:border-gray-600 shadow-md transition-all hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    Official Partner
                  </span>
                  <ExternalLink
                    size={14}
                    className="text-gray-400 group-hover:text-white transition-colors"
                  />
                </div>
                <div className="flex items-center justify-center py-2">
                  <Image
                    src="/vybe-driven-logo.webp"
                    alt="Vybe Driven Logo"
                    width={220}
                    height={78}
                    className="h-12 sm:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    priority
                  />
                </div>
                <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-gray-400 group-hover:text-white transition-colors">
                  <span>vybedriven.in</span>
                  <span className="font-semibold">Visit Platform →</span>
                </div>
              </a>

              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                {HIGHLIGHTS.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200/80 text-center"
                  >
                    <div className="font-display text-2xl sm:text-3xl font-bold text-black leading-none">
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN: Complete Information on MTC, Vybe Driven & What We Do */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            {/* Hero Intro */}
            <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-xs">
              <div className="inline-flex items-center gap-2 border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-semibold rounded-full text-gray-700 mb-4">
                <Users size={13} /> About Us
              </div>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-black tracking-tight leading-none mb-5">
                BUILDING MUMBAI&apos;S TECH BACKBONE
              </h1>
              <div className="space-y-4 text-gray-600 text-[15px] sm:text-base leading-relaxed">
                <p>
                  <strong className="text-black">Mumbai Tech Community (MTC)</strong> is Mumbai&apos;s
                  builder-first technology ecosystem connecting{" "}
                  <strong className="text-black">50,000+ developers, designers, students, founders, and investors</strong>{" "}
                  across India&apos;s financial capital and beyond.
                </p>
                <p>
                  Born out of a mission to replace passive networking with real execution, MTC creates high-trust rooms where college freshers learn directly from senior engineers, early-stage founders demo live products to angels, and engineering teams collaborate across boundaries.
                </p>
              </div>
            </section>

            {/* About Vybe Driven */}
            <section className="bg-black text-white rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden">
              <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-emerald-500/15 blur-3xl" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold rounded-full text-emerald-400 mb-4">
                  <Sparkles size={13} /> MTC × Vybe Driven
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                  ABOUT VYBE DRIVEN
                </h2>
                <div className="space-y-3 text-gray-300 text-[15px] sm:text-base leading-relaxed">
                  <p>
                    <strong className="text-white">Vybe Driven</strong> is our ecosystem partner powering next-generation event discovery, immersive tech experiences, and community-driven culture.
                  </p>
                  <p>
                    Together, MTC and Vybe Driven bring seamless experience design, vibrant community engagement, and high-energy execution to developer meetups, hackathons, campus festivals, and flagship tech gatherings.
                  </p>
                </div>
                <div className="mt-6">
                  <a
                    href="https://www.vybedriven.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-xs sm:text-sm font-bold hover:bg-gray-200 transition-all"
                  >
                    Explore Vybe Driven <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </section>

            {/* What We Do */}
            <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-xs">
              <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
                Core Initiatives
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-black tracking-tight mb-6">
                WHAT WE DO
              </h2>

              <div className="space-y-4">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-gray-50/80 border border-gray-200/80 hover:border-gray-300 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-xl bg-black text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                        <Icon size={18} />
                      </div>
                      <div>
                        <h3 className="font-sans font-bold text-base text-black mb-1 tracking-normal">
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* About This Website */}
            <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-xs">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">
                <Globe size={13} /> Platform Guide
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-black tracking-tight mb-4">
                ABOUT THIS WEBSITE
              </h2>
              <p className="text-gray-600 text-[15px] sm:text-base leading-relaxed mb-6">
                <strong className="text-black">mumbaitechcommunity.in</strong> serves as the official digital home of Mumbai Tech Community — designed to be fast, transparent, and accessible across every mobile and desktop browser:
              </p>
              <ul className="space-y-3 text-sm sm:text-[15px] text-gray-600">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-black mt-2 shrink-0" />
                  <span>
                    <strong className="text-black">Partners &amp; Sponsors Showcase:</strong> Highlights the global tech companies and Mumbai engineering colleges backing our ecosystem.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-black mt-2 shrink-0" />
                  <span>
                    <strong className="text-black">Community Voices:</strong> Real stories from engineers, students, founders, and investors across our events.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-black mt-2 shrink-0" />
                  <span>
                    <strong className="text-black">The MTC Gallery:</strong> An interactive 3D memory ribbon capturing keynotes, hackathons, demos, and community milestones.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-black mt-2 shrink-0" />
                  <span>
                    <strong className="text-black">Trust &amp; Governance:</strong> Full DPDP-aligned Privacy Policy, Terms of Service, and Code of Conduct ensuring a safe community for everyone.
                  </span>
                </li>
              </ul>

              {/* Bottom CTA Row */}
              <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap gap-3">
                <a
                  href="https://chat.whatsapp.com/KymOgjfhxhf4JKXWMpv5QV?s=cl&p=a&iam=2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black text-white text-sm font-bold hover:bg-gray-800 transition-all shadow-sm"
                >
                  Join Community <ArrowRight size={16} />
                </a>
                <a
                  href="mailto:mumbaitechcommunityy@gmail.com?subject=Partnership%20Inquiry%20%E2%80%94%20MTC"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-gray-200 text-black text-sm font-bold hover:border-gray-400 transition-all"
                >
                  Partner With Us
                </a>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

