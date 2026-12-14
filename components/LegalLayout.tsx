import Link from "next/link";
import { ArrowLeft, Shield, FileText, HeartHandshake, MapPin, Clock, CheckCircle2 } from "lucide-react";

export interface LegalSection {
  id: string;
  title: string;
}

interface LegalLayoutProps {
  activePage: "privacy" | "terms" | "coc";
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  version: string;
  tldr: string[];
  sections: LegalSection[];
  contactTitle: string;
  contactDescription: string;
  contactEmail: string;
  children: React.ReactNode;
}

const LEGAL_TABS = [
  { id: "privacy", label: "Privacy Policy", href: "/privacy", icon: Shield },
  { id: "terms", label: "Terms of Service", href: "/terms", icon: FileText },
  { id: "coc", label: "Code of Conduct", href: "/coc", icon: HeartHandshake },
] as const;

export default function LegalLayout({
  activePage,
  badge,
  title,
  subtitle,
  lastUpdated,
  version,
  tldr,
  sections,
  contactTitle,
  contactDescription,
  contactEmail,
  children,
}: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-24 sm:pt-32 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Top Back + Legal Switcher Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-200/80">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-black transition-colors w-fit"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {LEGAL_TABS.map((tab) => {
              const Icon = tab.icon;
              const isCurrent = tab.id === activePage;
              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    isCurrent
                      ? "bg-black text-white shadow-xs"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:text-black"
                  }`}
                >
                  <Icon size={13} />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Document Header */}
        <header className="max-w-3xl mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 border border-gray-200 bg-white px-3 py-1 text-xs font-semibold rounded-full text-gray-700 mb-4 shadow-2xs">
            <span>{badge}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 tracking-tight mb-4">
            {title}
          </h1>

          <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-6">
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-gray-500">
            <span className="inline-flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1.5 rounded-lg">
              <Clock size={13} className="text-gray-400" />
              Effective: <strong className="text-gray-800">{lastUpdated}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1.5 rounded-lg">
              Version <strong className="text-gray-800">{version}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1.5 rounded-lg">
              <MapPin size={13} className="text-gray-400" />
              Mumbai, Maharashtra, India
            </span>
          </div>
        </header>

        {/* Mobile Quick Jump TOC */}
        <div className="lg:hidden mb-8">
          <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2.5">
            On this page
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {sections.map((sec, idx) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-xs font-medium text-gray-700 hover:border-black hover:text-black whitespace-nowrap shrink-0 transition-colors"
              >
                {idx + 1}. {sec.title}
              </a>
            ))}
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Desktop Table of Contents */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-28">
            <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-2xs">
              <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 px-2">
                Table of Contents
              </div>
              <nav className="space-y-1">
                {sections.map((sec, idx) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="flex items-start gap-2.5 px-2.5 py-2 rounded-xl text-sm text-gray-600 hover:text-black hover:bg-gray-50 transition-colors group"
                  >
                    <span className="text-xs font-mono text-gray-400 group-hover:text-black mt-0.5 w-5 shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-medium leading-snug">{sec.title}</span>
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Legal Document Content */}
          <div className="lg:col-span-8 space-y-6">
            {/* Plain-English Summary Card */}
            <div className="bg-black text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-md">
              <div className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">
                Plain-English Summary (TL;DR)
              </div>
              <ul className="space-y-2.5">
                {tldr.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-gray-200 leading-relaxed">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Document Body */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-200 p-6 sm:p-10 md:p-12 shadow-2xs space-y-10 text-gray-600 leading-relaxed text-[15px]">
              {children}
            </div>

            {/* Contact / Grievance Box */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-200 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-1">{contactTitle}</h3>
                <p className="text-sm text-gray-500">{contactDescription}</p>
              </div>
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-black text-white text-xs font-semibold hover:bg-gray-800 transition-all shrink-0"
              >
                {contactEmail}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

