import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export const metadata = {
  title: "Terms of Service — Mumbai Tech Community",
  description: "Terms and conditions for participation in Mumbai Tech Community programs and events.",
};

export default function TermsPage() {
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
          <FileText size={14} /> Community Terms
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-4">
          Terms of Service
        </h1>
        <p className="text-gray-500 text-sm mb-12">Last updated: September 2026</p>

        <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 shadow-sm space-y-8 text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">1. Community Participation</h2>
            <p>
              Mumbai Tech Community is an open platform for developers, designers, students, and founders. Participation in our online channels, meetups, and hackathons requires respectful engagement and adherence to our Code of Conduct.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">2. Events &amp; RSVPs</h2>
            <p>
              Event registration is subject to venue capacity limits. Organizers reserve the right to manage attendance rosters, verify RSVPs at venue entry checkpoints, and prioritize active attendees.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">3. Opportunities &amp; Content</h2>
            <p>
              Job, internship, and project opportunities shared across the community board are provided in good faith by partner companies and members. Mumbai Tech Community is not an employer or staffing agency.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">4. Queries</h2>
            <p>
              For legal inquiries, reach out to{" "}
              <a href="mailto:hello@mumbaitechcommunity.in" className="text-black font-semibold underline">
                hello@mumbaitechcommunity.in
              </a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

