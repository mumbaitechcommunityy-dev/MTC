import Link from "next/link";
import { Home, Handshake, Images } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center px-6 pt-32 pb-24">
      <div className="max-w-xl w-full text-center">
        <div className="inline-flex items-center border border-gray-200 bg-white px-3 py-1 text-xs font-semibold rounded-full text-gray-500 mb-6 shadow-sm">
          404 — Page Not Found
        </div>
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900 tracking-tight mb-4">
          LOST IN MUMBAI?
        </h1>
        <p className="text-gray-500 text-lg mb-8 leading-relaxed">
          The page you are looking for doesn&apos;t exist or has moved. Let&apos;s get you back to the community hub.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white bg-black hover:bg-gray-800 transition-all hover:-translate-y-0.5 shadow-md text-sm"
          >
            <Home size={16} /> Back to Home
          </Link>
          <Link
            href="/#sponsors"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-gray-900 bg-white border border-gray-200 hover:bg-gray-50 transition-all hover:-translate-y-0.5 shadow-sm text-sm"
          >
            <Handshake size={16} /> Partners &amp; Sponsors
          </Link>
          <Link
            href="/#gallery"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-gray-900 bg-white border border-gray-200 hover:bg-gray-50 transition-all hover:-translate-y-0.5 shadow-sm text-sm"
          >
            <Images size={16} /> MTC Gallery
          </Link>
        </div>
      </div>
    </div>
  );
}
