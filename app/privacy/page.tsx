import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export const metadata = {
  title: "Privacy Policy — Mumbai Tech Community",
  description: "Privacy policy and data handling guidelines for Mumbai Tech Community members.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-black mb-8 transition-colors"
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <div className="inline-flex items-center gap-2 border border-gray-200 bg-white px-3 py-1 text-xs font-semibold rounded-full text-gray-700 mb-6 shadow-sm">
          <Shield size={14} /> Legal &amp; Transparency
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-4">
          Privacy Policy
        </h1>
        <p className="text-gray-500 text-sm mb-12">Last updated: September 2026</p>

        <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 shadow-sm space-y-8 text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Information We Collect</h2>
            <p>
              When you join Mumbai Tech Community or RSVP for events, we collect basic contact information such as your name, email address, and professional interests to provide event updates, newsletters, and community opportunities.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. How We Use Information</h2>
            <p>
              We use this information exclusively to communicate regarding community activities, event access credentials, and relevant opportunities. We never sell or rent your personal information to third-party data brokers.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. Communication &amp; Opt-Out</h2>
            <p>
              You can opt out of any community newsletter or update at any time with a single click via the unsubscribe link in our emails, or by contacting us directly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Contact Us</h2>
            <p>
              For any questions regarding your data or privacy, contact the organizing team at{" "}
              <a href="mailto:privacy@mumbaitechcommunity.in" className="text-black font-semibold underline">
                privacy@mumbaitechcommunity.in
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

