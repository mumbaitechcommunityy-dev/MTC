import Link from "next/link";
import { ArrowLeft, HeartHandshake } from "lucide-react";

export const metadata = {
  title: "Code of Conduct — Mumbai Tech Community",
  description: "Our community standards, anti-harassment policy, and code of conduct for all MTC spaces.",
};

export default function CodeOfConductPage() {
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
          <HeartHandshake size={14} /> Community Standards
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight mb-4">
          Code of Conduct
        </h1>
        <p className="text-gray-500 text-sm mb-12">
          Creating a welcoming, harassment-free environment for everyone.
        </p>

        <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 shadow-sm space-y-8 text-gray-600 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Our Pledge</h2>
            <p>
              We as organizers, contributors, and members pledge to make participation in the Mumbai Tech Community a harassment-free experience for everyone, regardless of age, background, technical ability, gender identity, or ethnicity.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Expected Behavior</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Demonstrate empathy and kindness toward fellow members.</li>
              <li>Respect differing viewpoints, experiences, and technical backgrounds.</li>
              <li>Give and gracefully accept constructive feedback.</li>
              <li>Focus on what is best for the overall Mumbai developer and builder community.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Unacceptable Behavior</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Harassment, trolling, or exclusionary speech in public or private channels.</li>
              <li>Unsolicited spamming, unsolicited promotion, or predatory recruitment.</li>
              <li>Any form of intimidation or non-consensual physical contact at in-person events.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Reporting &amp; Enforcement</h2>
            <p>
              Instances of abusive or harassing behavior may be reported directly to community leads at{" "}
              <a href="mailto:lead@mumbaitechcommunity.in" className="text-black font-semibold underline">
                lead@mumbaitechcommunity.in
              </a>. All reports will be reviewed promptly and confidentially.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

