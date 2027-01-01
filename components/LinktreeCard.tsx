"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Share2,
  Check,
  MessageCircle,
  Calendar,
  Mail,
  MoreVertical,
  ArrowLeft,
  ChevronDown,
  Lock,
  ExternalLink,
} from "lucide-react";

const MTC_EMAIL = "mumbaitechcommunityy@gmail.com";

const MTC_OPEN_INVITES = [
  "https://chat.whatsapp.com/KymOgjfhxhf4JKXWMpv5QV?s=cl&p=a&iam=2", // 6th
  "https://chat.whatsapp.com/F2HaBdfZX5S9plu8PZm2TV?s=sw&p=a&iam=2", // 7th
  "https://chat.whatsapp.com/E1o26P2te9S0lqRia82FiG?s=sw&p=a&iam=2", // 8th
  "https://chat.whatsapp.com/Gsy7frQLy5h0E4ssJN2XRB?s=sw&p=a&iam=2", // 9th
  "https://chat.whatsapp.com/Lu6r4QrxQpWL7gSWNe2ZFI?s=sw&p=a&iam=2", // 10th
];

const ITC_OPEN_INVITES = [
  "https://chat.whatsapp.com/Lu6r4QrxQpWL7gSWNe2ZFI?s=sw&p=a&iam=2", // 6th
  "https://chat.whatsapp.com/DN2CCo27lGb8VcnwlK3GGM?s=sw&p=a&iam=2", // 7th
  "https://chat.whatsapp.com/LEIdlCL5VUx75a3KISvI5t?s=sw&p=a&iam=2", // 8th
];

export interface CommunityGroupItem {
  id: string;
  name: string;
  status: "open" | "full";
  badgeLabel: string;
  inviteUrl?: string;
}

export interface CommunityDrawerData {
  id: "mtc" | "itc";
  title: string;
  closedTerm: "Full" | "Closed";
  groups: CommunityGroupItem[];
}

const COMMUNITIES: CommunityDrawerData[] = [
  {
    id: "mtc",
    title: "Mumbai Tech Community — WhatsApp Groups",
    closedTerm: "Full",
    groups: [
      ...Array.from({ length: 5 }, (_, i) => ({
        id: `mtc-${i + 1}`,
        name: `Mumbai Tech Community — ${i + 1}`,
        status: "full" as const,
        badgeLabel: "Full",
      })),
      ...MTC_OPEN_INVITES.map((inviteUrl, i) => ({
        id: `mtc-${i + 6}`,
        name: `Mumbai Tech Community — ${i + 6}`,
        status: "open" as const,
        badgeLabel: "Open",
        inviteUrl,
      })),
    ],
  },
  {
    id: "itc",
    title: "India Tech Community — WhatsApp Groups",
    closedTerm: "Closed",
    groups: [
      ...Array.from({ length: 5 }, (_, i) => ({
        id: `itc-${i + 1}`,
        name: `India Tech Community — ${i + 1}`,
        status: "full" as const,
        badgeLabel: "Closed",
      })),
      ...ITC_OPEN_INVITES.map((inviteUrl, i) => ({
        id: `itc-${i + 6}`,
        name: `India Tech Community — ${i + 6}`,
        status: "open" as const,
        badgeLabel: "Open",
        inviteUrl,
      })),
    ],
  },
];

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.736-8.848L1.254 2.25H8.08l4.259 5.63 5.905-5.63Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

interface LinkItem {
  title: string;
  subtitle?: string;
  href: string;
  icon: React.ReactNode;
}

const OTHER_LINK_ITEMS: LinkItem[] = [
  {
    title: "Explore Events",
    subtitle: "Meetups, hackathons & conferences",
    href: "https://www.vybedriven.in/",
    icon: <Calendar size={20} />,
  },
  {
    title: "Join our X (Twitter)",
    href: "https://x.com/MumbaitechComm",
    icon: <XIcon size={18} />,
  },
  {
    title: "Instagram",
    href: "https://www.instagram.com/mumbaitechcommunity/",
    icon: <InstagramIcon size={18} />,
  },
  {
    title: "LinkedIn",
    href: "https://www.linkedin.com/company/mumbai-tech-community/",
    icon: <LinkedinIcon size={18} />,
  },
  {
    title: "Contact Us",
    subtitle: MTC_EMAIL,
    href: `mailto:${MTC_EMAIL}?subject=Enquiry%20%E2%80%94%20Mumbai%20Tech%20Community`,
    icon: <Mail size={20} />,
  },
];

export default function LinktreeCard() {
  const [copied, setCopied] = useState(false);
  const [openDrawer, setOpenDrawer] = useState<"mtc" | "itc" | null>(null);

  const toggleDrawer = (id: "mtc" | "itc") => {
    setOpenDrawer((prev) => (prev === id ? null : id));
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Mumbai Tech Community",
          text: "Join Mumbai Tech Community — Learn, Ship & Connect.",
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="min-h-screen bg-[#b6aea2] pt-24 sm:pt-28 pb-14 px-3 sm:px-6 flex flex-col items-center justify-center">
      {/* Main Centered Linktree Container Card */}
      <div className="w-full max-w-[580px] rounded-3xl bg-[#f5f2eb] text-[#1c1b18] shadow-2xl border border-black/5 px-5 sm:px-10 pt-6 sm:pt-8 pb-10">
        {/* Top Action Row (Back / Share like Linktree) */}
        <div className="flex items-center justify-between mb-4">
          <Link
            href="/"
            aria-label="Back to website"
            className="w-10 h-10 rounded-full bg-white/80 hover:bg-white border border-black/10 flex items-center justify-center text-gray-800 transition-all shadow-2xs"
          >
            <ArrowLeft size={16} />
          </Link>

          <button
            type="button"
            onClick={handleShare}
            aria-label="Share link page"
            className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-white/80 hover:bg-white border border-black/10 text-gray-800 text-xs font-semibold transition-all shadow-2xs cursor-pointer"
          >
            {copied ? (
              <>
                <Check size={15} className="text-emerald-600" />
                <span>Copied</span>
              </>
            ) : (
              <Share2 size={15} />
            )}
          </button>
        </div>

        {/* Profile Header */}
        <div className="flex flex-col items-center text-center mb-7">
          <div className="relative w-24 h-24 rounded-full overflow-hidden ring-2 ring-black/10 shadow-md bg-white mb-4">
            <Image
              src="/official_logo.jpeg"
              alt="Mumbai Tech Community Logo"
              fill
              sizes="96px"
              className="object-cover"
              priority
            />
          </div>

          <h1 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-black">
            Mumbai Tech Community
          </h1>

          {/* Social Icon Row */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <a
              href="https://x.com/MumbaitechComm"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              className="p-2 rounded-full text-black hover:bg-black/5 transition-all hover:scale-110"
            >
              <XIcon size={20} />
            </a>
            <a
              href="https://www.instagram.com/mumbaitechcommunity/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-2 rounded-full text-black hover:bg-black/5 transition-all hover:scale-110"
            >
              <InstagramIcon size={20} />
            </a>
            <a
              href="https://www.linkedin.com/company/mumbai-tech-community/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-full text-black hover:bg-black/5 transition-all hover:scale-110"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href={`mailto:${MTC_EMAIL}`}
              aria-label="Email Mumbai Tech Community"
              className="p-2 rounded-full text-black hover:bg-black/5 transition-all hover:scale-110"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Stacked Pill Links + Accordion Drawers */}
        <div className="space-y-3.5">
          {COMMUNITIES.map((comm) => {
            const isExpanded = openDrawer === comm.id;
            const totalCount = comm.groups.length;
            const openCount = comm.groups.filter((g) => g.status === "open").length;
            const closedCount = totalCount - openCount;

            return (
              <div
                key={comm.id}
                className={`rounded-[28px] bg-white/85 border transition-all duration-200 overflow-hidden ${
                  isExpanded
                    ? "bg-white border-black/25 shadow-md"
                    : "border-black/10 hover:border-black/25 hover:bg-white shadow-2xs hover:shadow-md"
                }`}
              >
                {/* Drawer Trigger Button */}
                <button
                  type="button"
                  onClick={() => toggleDrawer(comm.id)}
                  aria-expanded={isExpanded}
                  className="group flex items-center justify-between gap-3 w-full min-h-[60px] px-4 py-3 cursor-pointer text-left"
                >
                  <span className="w-9 h-9 rounded-full bg-[#f5f2eb] flex items-center justify-center text-black shrink-0">
                    <MessageCircle size={20} />
                  </span>

                  <span className="flex-1 text-center min-w-0 px-1">
                    <span className="block text-sm font-semibold text-black leading-snug truncate">
                      {comm.title}
                    </span>
                    <span className="block text-[11px] text-[#5c5952] mt-0.5 truncate">
                      {totalCount} Groups • {closedCount} {comm.closedTerm} • {openCount} Open
                    </span>
                  </span>

                  <span
                    className={`w-9 h-9 flex items-center justify-center text-gray-500 group-hover:text-black shrink-0 transition-transform duration-300 ${
                      isExpanded ? "rotate-180 text-black" : ""
                    }`}
                  >
                    <ChevronDown size={18} />
                  </span>
                </button>

                {/* Expanding Inline Drawer List */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-3 sm:px-4 pb-4 pt-2 border-t border-black/10 space-y-2 bg-[#faf8f4]">
                        {/* Summary Badges Strip */}
                        <div className="flex items-center justify-between text-[11px] font-semibold px-1 py-1 text-[#5c5952]">
                          <span>Total: {totalCount} Groups</span>
                          <div className="flex items-center gap-2">
                            <span className="text-gray-600">
                              {closedCount} {comm.closedTerm}
                            </span>
                            <span>•</span>
                            <span className="text-emerald-700 font-bold">
                              {openCount} Open to Join
                            </span>
                          </div>
                        </div>

                        {/* Group Rows */}
                        <div className="space-y-2 max-h-[340px] overflow-y-auto pr-0.5">
                          {comm.groups.map((group) => {
                            const isOpen = group.status === "open";
                            if (isOpen && group.inviteUrl) {
                              return (
                                <a
                                  key={group.id}
                                  href={group.inviteUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-between gap-2.5 p-3 rounded-2xl bg-white border border-emerald-500/30 hover:border-emerald-600 hover:shadow-xs transition-all group/item"
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 animate-pulse" />
                                    <span className="text-xs sm:text-sm font-semibold text-black truncate">
                                      {group.name}
                                    </span>
                                  </div>

                                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-black text-white group-hover/item:bg-emerald-600 transition-colors shrink-0">
                                    <span>Join</span>
                                    <ExternalLink size={11} />
                                  </span>
                                </a>
                              );
                            }

                            return (
                              <div
                                key={group.id}
                                className="flex items-center justify-between gap-2.5 p-3 rounded-2xl bg-gray-100/80 border border-black/5 text-gray-500 select-none"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <Lock size={13} className="shrink-0 text-gray-400" />
                                  <span className="text-xs sm:text-sm font-medium text-gray-500 truncate">
                                    {group.name}
                                  </span>
                                </div>

                                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gray-200 text-gray-600 shrink-0">
                                  {group.badgeLabel}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {/* Remaining Standard Linktree Pills */}
          {OTHER_LINK_ITEMS.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-center justify-between gap-3 w-full min-h-[60px] px-4 py-3 rounded-full bg-white/80 hover:bg-white border border-black/10 hover:border-black/25 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <span className="w-9 h-9 rounded-full bg-[#f5f2eb] flex items-center justify-center text-black shrink-0">
                {item.icon}
              </span>

              <span className="flex-1 text-center min-w-0 px-1">
                <span className="block text-sm font-semibold text-black leading-snug truncate">
                  {item.title}
                </span>
                {item.subtitle && (
                  <span className="block text-[11px] text-[#5c5952] mt-0.5 truncate">
                    {item.subtitle}
                  </span>
                )}
              </span>

              <span className="w-9 h-9 flex items-center justify-center text-gray-400 group-hover:text-black shrink-0 transition-colors">
                <MoreVertical size={16} />
              </span>
            </a>
          ))}
        </div>

        {/* Subtle Legal Links inside card footer */}
        <div className="mt-8 pt-4 text-center text-[11px] text-[#6d6a62] flex items-center justify-center gap-3">
          <Link href="/privacy" className="hover:underline">
            Privacy
          </Link>
          <span>•</span>
          <Link href="/terms" className="hover:underline">
            Terms
          </Link>
          <span>•</span>
          <Link href="/coc" className="hover:underline">
            Code of Conduct
          </Link>
        </div>
      </div>
    </div>
  );
}
