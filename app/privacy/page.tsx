import LegalLayout, { LegalSection } from "@/components/LegalLayout";

export const metadata = {
  title: "Privacy Policy — Mumbai Tech Community",
  description:
    "How Mumbai Tech Community collects, protects, and processes personal data in compliance with India's Digital Personal Data Protection (DPDP) Act, 2023.",
};

const SECTIONS: LegalSection[] = [
  { id: "overview", title: "Overview & Data Fiduciary" },
  { id: "data-collected", title: "Information We Collect" },
  { id: "purpose", title: "Purpose & Legal Basis" },
  { id: "sharing", title: "Data Sharing & Processors" },
  { id: "retention-security", title: "Retention & Security" },
  { id: "rights", title: "Your Rights (DPDP Act, 2023)" },
  { id: "cookies", title: "Cookies & Local Storage" },
  { id: "minors", title: "Age & Student Participation" },
  { id: "grievance", title: "Grievance Redressal & Updates" },
];

export default function PrivacyPage() {
  return (
    <LegalLayout
      activePage="privacy"
      badge="Legal & Data Protection"
      title="Privacy Policy"
      subtitle="Transparency on how Mumbai Tech Community collects, uses, and safeguards your personal information across our platform and community programs."
      lastUpdated="December 2026"
      version="v2.0"
      tldr={[
        "We only collect information you actively share (name, email, interests) to connect you with community programs and updates.",
        "We never sell, rent, or trade your personal data to third-party data brokers or ad networks.",
        "Under India's DPDP Act, 2023, you can access, correct, or request deletion of your data anytime with one email.",
      ]}
      sections={SECTIONS}
      contactTitle="Privacy & Grievance Officer"
      contactDescription="Exercise your data rights or report a privacy concern. We respond within 7 business days."
      contactEmail="privacy@mumbaitechcommunity.in"
    >
      <section id="overview" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">1. Overview &amp; Data Fiduciary</h2>
        <p>
          Mumbai Tech Community (&ldquo;MTC&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) operates{" "}
          <span className="font-medium text-gray-900">mumbaitechcommunity.in</span> and organizes developer meetups,
          hackathons, workshops, and ecosystem partnerships across Mumbai and India. For the purposes of India&apos;s{" "}
          <span className="font-medium text-gray-900">Digital Personal Data Protection Act, 2023 (DPDP Act)</span> and the
          Information Technology Act, 2000, MTC acts as the Data Fiduciary for personal data collected directly through our
          website and membership forms.
        </p>
      </section>

      <section id="data-collected" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">2. Information We Collect</h2>
        <p className="mb-4">We collect personal data strictly limited to what is necessary to run our community operations:</p>
        <div className="overflow-x-auto border border-gray-200 rounded-xl mb-2">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-gray-900 font-semibold border-b border-gray-200">
              <tr>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Data Points</th>
                <th className="py-3 px-4">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="py-3 px-4 font-medium text-gray-900">Membership &amp; Onboarding</td>
                <td className="py-3 px-4">Full name, email address, interests, optional bio message</td>
                <td className="py-3 px-4">Direct submission via Join form</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-gray-900">Partnerships &amp; Sponsors</td>
                <td className="py-3 px-4">Organization name, representative email, inquiry details</td>
                <td className="py-3 px-4">Direct email / outreach</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-gray-900">Technical Telemetry</td>
                <td className="py-3 px-4">Standard HTTP request logs, browser type, viewport size</td>
                <td className="py-3 px-4">Automated hosting infrastructure</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="purpose" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">3. Purpose &amp; Legal Basis</h2>
        <p className="mb-3">We process your personal data based on your explicit, affirmative consent and legitimate operational needs for:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Onboarding you to Mumbai Tech Community announcements, digests, and member initiatives.</li>
          <li>Coordinating speaker, sponsor, or college partner collaborations when you initiate contact.</li>
          <li>Maintaining platform reliability, preventing abuse or spam, and complying with applicable Indian law.</li>
        </ul>
      </section>

      <section id="sharing" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">4. Data Sharing &amp; Processors</h2>
        <p className="mb-3">
          We <strong className="text-gray-900">do not sell, rent, or monetize</strong> your personal information. Data may only be shared in the following limited scenarios:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-gray-900">Infrastructure &amp; Hosting Providers:</strong> Vetted cloud hosting and email delivery vendors bound by confidentiality and security obligations.
          </li>
          <li>
            <strong className="text-gray-900">External Partner Platforms:</strong> When you click an external link (such as partner websites or sponsor portals), your interaction is governed by that third party&apos;s privacy policy.
          </li>
          <li>
            <strong className="text-gray-900">Legal Compliance:</strong> If required by a valid court order, regulatory directive, or statutory obligation under Indian law.
          </li>
        </ul>
      </section>

      <section id="retention-security" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">5. Retention &amp; Security Safeguards</h2>
        <p className="mb-3">
          We retain personal data only for as long as your membership remains active or as necessary to fulfill the purpose for which it was collected. Inactive or withdrawn records are purged on a periodic cycle.
        </p>
        <p>
          All traffic to <span className="font-medium text-gray-900">mumbaitechcommunity.in</span> is encrypted in transit via HTTPS/TLS. Administrative access to community records is restricted to authorized core leads under least-privilege controls. In the event of a personal data breach, we will notify affected individuals and the Data Protection Board of India as mandated by law.
        </p>
      </section>

      <section id="rights" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">6. Your Rights as a Data Principal</h2>
        <p className="mb-3">Under the DPDP Act, 2023, you have the following rights regarding your personal data:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong className="text-gray-900">Right to Access:</strong> Request a summary of personal data processed about you and how it is used.</li>
          <li><strong className="text-gray-900">Right to Correction &amp; Erasure:</strong> Request updates to inaccurate data or complete deletion of your records.</li>
          <li><strong className="text-gray-900">Right to Withdraw Consent:</strong> Withdraw your consent or opt out of community communications at any time without penalty.</li>
          <li><strong className="text-gray-900">Right to Grievance Redressal:</strong> Escalate any unresolved privacy issue to our Grievance Officer.</li>
        </ul>
      </section>

      <section id="cookies" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">7. Cookies &amp; Essential Storage</h2>
        <p>
          We keep our web footprint lightweight and privacy-first. We do not deploy invasive third-party advertising cookies or cross-site behavioral trackers. Strictly necessary browser storage may be used solely to ensure core UI functionality and smooth navigation.
        </p>
      </section>

      <section id="minors" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">8. Age &amp; Student Participation</h2>
        <p>
          Our platform is designed for university students, professionals, and founders aged 18 and above. If you are under 18 and participating in a collegiate or youth initiative, you must obtain verifiable parent or legal guardian consent before submitting personal data.
        </p>
      </section>

      <section id="grievance" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">9. Grievance Redressal &amp; Policy Updates</h2>
        <p className="mb-3">
          We may update this Privacy Policy as our platform evolves or as new regulatory rules take effect. Material changes will be reflected by an updated version number and effective date at the top of this page.
        </p>
        <p>
          To exercise any right or reach our Grievance Officer, write to{" "}
          <a href="mailto:privacy@mumbaitechcommunity.in" className="text-black font-semibold underline">
            privacy@mumbaitechcommunity.in
          </a>{" "}
          with the subject line &ldquo;Privacy Request — MTC&rdquo;.
        </p>
      </section>
    </LegalLayout>
  );
}
