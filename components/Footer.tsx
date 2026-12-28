"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";

const MTC_EMAIL = "mumbaitechcommunityy@gmail.com";

// Inline SVG icons (lucide-react doesn't include brand social icons)
function TwitterIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.736-8.848L1.254 2.25H8.08l4.259 5.63 5.905-5.63Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
function LinkedinIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

const FOOTER_LINKS = {
  Community: [
    { label: "About MTC", href: "/about" },
    { label: "Partners & Sponsors", href: "/#sponsors" },
    { label: "MTC Gallery", href: "/#gallery" },
  ],
  Company: [
    { label: "Join Us", href: "https://chat.whatsapp.com/KymOgjfhxhf4JKXWMpv5QV?s=cl&p=a&iam=2" },
    { label: "Sponsor Us", href: `mailto:${MTC_EMAIL}?subject=Partnership%20Inquiry%20%E2%80%94%20MTC` },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Code of Conduct", href: "/coc" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-8 sm:gap-8 lg:gap-10 mb-8 sm:mb-12">
          {/* Brand */}
          <div className="col-span-3 lg:col-span-1 flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-start justify-between gap-4 pb-6 lg:pb-0 border-b border-gray-100 lg:border-b-0">
            <div>
              <div className="flex items-center gap-2 mb-2.5 sm:mb-3">
                <Image
                  src="/official_logo.jpeg"
                  alt="MTC Logo"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="font-sans font-bold text-black text-base sm:text-lg whitespace-nowrap">
                  Mumbai Tech{" "}
                  <span className="font-medium text-gray-500">Community</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-gray-500 max-w-sm">
                Mumbai&apos;s #1 tech community. Connecting 50,000+ developers, founders, and designers — students to seniors.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:mt-4 shrink-0">
              {[
                { icon: TwitterIcon, href: "https://x.com/MumbaitechComm", label: "X (Twitter)", external: true },
                { icon: LinkedinIcon, href: "https://www.linkedin.com/company/mumbai-tech-community/", label: "LinkedIn", external: true },
                { icon: InstagramIcon, href: "https://www.instagram.com/mumbaitechcommunity/", label: "Instagram", external: true },
              ].map(({ icon: Icon, href, label }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110 bg-gray-50 border border-gray-200 text-gray-500 hover:text-black hover:border-gray-400"
                >
                  <Icon size={15} />
                </a>
              ))}
              <a
                href={`mailto:${MTC_EMAIL}`}
                aria-label={`Email ${MTC_EMAIL}`}
                title={MTC_EMAIL}
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110 bg-gray-50 border border-gray-200 text-gray-500 hover:text-black hover:border-gray-400"
              >
                <Mail size={15} />
              </a>
            </div>
          </div>

          {/* 3 Horizontal Link Columns on ALL screen sizes */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section} className="col-span-1 min-w-0">
              <h4 className="font-sans text-[11px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest mb-3 sm:mb-4 text-black">
                {section}
              </h4>
              <ul className="space-y-2 sm:space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("mailto:") || link.href.startsWith("http") ? (
                      <a
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-xs sm:text-sm transition-colors text-gray-500 hover:text-black block leading-snug"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-xs sm:text-sm transition-colors text-gray-500 hover:text-black block leading-snug"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Connect Column */}
          <div className="col-span-3 lg:col-span-1 pt-4 lg:pt-0 border-t border-gray-100 lg:border-t-0 min-w-0">
            <h4 className="font-sans text-[11px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest mb-2.5 sm:mb-4 text-black">
              Connect
            </h4>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed mb-3">
              Have questions or want to partner?
            </p>
            <a
              href={`mailto:${MTC_EMAIL}?subject=Hello%20Mumbai%20Tech%20Community`}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-black hover:text-gray-600 transition-colors break-all"
            >
              <Mail size={15} className="shrink-0 text-gray-500" />
              <span>{MTC_EMAIL}</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 pt-6 sm:pt-8 text-xs border-t border-gray-200 text-gray-500 text-center sm:text-left">
          <span>© 2026 Mumbai Tech Community. Built with ❤️ in Mumbai.</span>
          <span>mumbaitechcommunity.in</span>
        </div>
      </div>
    </footer>
  );
}
