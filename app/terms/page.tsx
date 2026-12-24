import LegalLayout, { LegalSection } from "@/components/LegalLayout";

export const metadata = {
  title: "Terms of Service — Mumbai Tech Community",
  description:
    "Terms of Service governing access to Mumbai Tech Community's website, programs, partnerships, and member ecosystem.",
};

const SECTIONS: LegalSection[] = [
  { id: "acceptance", title: "Acceptance of Terms" },
  { id: "eligibility", title: "Eligibility & Submissions" },
  { id: "acceptable-use", title: "Acceptable Use Policy" },
  { id: "events-partners", title: "Programs, Partners & Venues" },
  { id: "intellectual-property", title: "Intellectual Property" },
  { id: "third-party", title: "Third-Party Links" },
  { id: "disclaimers", title: "Disclaimers & Liability" },
  { id: "termination", title: "Suspension & Termination" },
  { id: "governing-law", title: "Governing Law & Jurisdiction" },
];

export default function TermsPage() {
  return (
    <LegalLayout
      activePage="terms"
      badge="Platform Agreement"
      title="Terms of Service"
      subtitle="The rules, rights, and responsibilities that govern your use of Mumbai Tech Community's digital platform, programs, and partner ecosystem."
      lastUpdated="December 2026"
      version="v2.0"
      tldr={[
        "Using our site or joining our community means you agree to these Terms and our Code of Conduct.",
        "Respect the platform: no scraping, automated spam, impersonation, or unauthorized commercial solicitation.",
        "Governed by the laws of India, with exclusive jurisdiction in the courts of Mumbai, Maharashtra.",
      ]}
      sections={SECTIONS}
      contactTitle="Legal & Partnership Inquiries"
      contactDescription="Questions about these Terms, brand permissions, or institutional partnerships?"
      contactEmail="mumbaitechcommunityy@gmail.com"
    >
      <section id="acceptance" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">1. Acceptance of Terms</h2>
        <p>
          By accessing or using <span className="font-medium text-gray-900">mumbaitechcommunity.in</span>, submitting a
          membership request, or participating in any online or in-person program organized by Mumbai Tech Community
          (&ldquo;MTC&rdquo;), you agree to be bound by these Terms of Service (&ldquo;Terms&rdquo;), our{" "}
          <a href="/privacy" className="text-black font-semibold underline">Privacy Policy</a>, and our{" "}
          <a href="/coc" className="text-black font-semibold underline">Code of Conduct</a>. If you do not agree, please discontinue use of the platform.
        </p>
      </section>

      <section id="eligibility" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">2. Eligibility &amp; Accurate Submissions</h2>
        <p className="mb-3">
          You represent that you are at least 18 years of age (or participating with verifiable parent/guardian consent in
          student programs) and have the legal capacity to enter into these Terms.
        </p>
        <p>
          When submitting forms or registering for programs, you agree to provide truthful, current, and complete information. Impersonation of another individual, company, or community organizer is strictly prohibited.
        </p>
      </section>

      <section id="acceptable-use" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">3. Acceptable Use Policy (AUP)</h2>
        <p className="mb-3">You agree not to misuse MTC&apos;s website or community infrastructure. Prohibited activities include:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Automated scraping, crawling, data harvesting, or bulk extraction of member or partner information.</li>
          <li>Attempting to bypass security controls, probe vulnerabilities without authorization, or launch denial-of-service traffic.</li>
          <li>Distributing malware, phishing links, unsolicited promotional spam, or pyramid/fraudulent schemes.</li>
          <li>Using community channels for harassment, hate speech, or predatory recruitment.</li>
        </ul>
      </section>

      <section id="events-partners" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">4. Community Programs, Venues &amp; Partners</h2>
        <p className="mb-3">
          In-person meetups, hackathons, and summits are subject to venue capacity, host guidelines, and safety regulations. MTC and venue hosts reserve the right to verify registrations and manage entry at their discretion.
        </p>
        <p>
          By attending public MTC events, you acknowledge that photography or video recording may occur for community recaps and gallery highlights. If you prefer not to be photographed, please inform an organizer at check-in.
        </p>
      </section>

      <section id="intellectual-property" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">5. Intellectual Property</h2>
        <p className="mb-3">
          The Mumbai Tech Community name, official emblem, website copy, layout, and original media are the intellectual property of MTC. Third-party sponsor and college partner trademarks displayed on our platform remain the exclusive property of their respective owners and do not imply endorsement beyond stated collaborations.
        </p>
        <p>
          Members retain full ownership of code, projects, and presentations they build or demo at MTC programs. By sharing content publicly within MTC channels, you grant MTC a non-exclusive, royalty-free license to display and credit your work in community showcases.
        </p>
      </section>

      <section id="third-party" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">6. Third-Party Links &amp; External Services</h2>
        <p>
          Our website contains links to external partner and sponsor platforms (such as Vybe Driven and partner portals). MTC does not control, endorse, or assume liability for the availability, accuracy, or practices of external websites. Accessing third-party services is at your own discretion and subject to their respective terms.
        </p>
      </section>

      <section id="disclaimers" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">7. Disclaimers &amp; Limitation of Liability</h2>
        <p className="mb-3">
          The platform and community resources are provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, or non-infringement.
        </p>
        <p>
          To the maximum extent permitted by Indian law, Mumbai Tech Community and its organizers shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of data, revenue, or opportunities arising out of your use of the website or participation in community activities.
        </p>
      </section>

      <section id="termination" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">8. Suspension &amp; Termination</h2>
        <p>
          MTC reserves the right to suspend, restrict, or permanently revoke access to our platform, community channels, or events, with or without prior notice, if we reasonably determine that you have violated these Terms, our Code of Conduct, or applicable law.
        </p>
      </section>

      <section id="governing-law" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">9. Governing Law &amp; Dispute Resolution</h2>
        <p>
          These Terms are governed by and construed in accordance with the laws of the Republic of India, without regard to conflict-of-law principles. Any dispute arising out of or relating to these Terms shall be subject to the exclusive jurisdiction of the competent courts in{" "}
          <strong className="text-gray-900">Mumbai, Maharashtra, India</strong>.
        </p>
      </section>
    </LegalLayout>
  );
}
