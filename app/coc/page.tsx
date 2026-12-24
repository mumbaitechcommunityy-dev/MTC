import LegalLayout, { LegalSection } from "@/components/LegalLayout";

export const metadata = {
  title: "Code of Conduct — Mumbai Tech Community",
  description:
    "Community standards, anti-harassment policy, reporting workflow, and enforcement guidelines for all Mumbai Tech Community spaces.",
};

const SECTIONS: LegalSection[] = [
  { id: "pledge", title: "Our Pledge" },
  { id: "scope", title: "Scope of Application" },
  { id: "expected", title: "Expected Behavior" },
  { id: "unacceptable", title: "Unacceptable Behavior" },
  { id: "sponsors-speakers", title: "Speakers, Sponsors & Partners" },
  { id: "reporting", title: "How to Report a Violation" },
  { id: "enforcement", title: "Enforcement & Escalation" },
  { id: "attribution", title: "Attribution" },
];

export default function CodeOfConductPage() {
  return (
    <LegalLayout
      activePage="coc"
      badge="Community Standards"
      title="Code of Conduct"
      subtitle="Our commitment to maintaining a safe, respectful, and high-trust environment for every builder, student, speaker, and partner in Mumbai."
      lastUpdated="December 2026"
      version="v2.0"
      tldr={[
        "Zero tolerance for harassment, discrimination, intimidation, or personal attacks — online or in person.",
        "Applies equally to all attendees, speakers, sponsors, volunteers, and organizers across every MTC space.",
        "Confidential reporting with swift, fair enforcement and strict protection against retaliation.",
      ]}
      sections={SECTIONS}
      contactTitle="Report a Conduct Incident"
      contactDescription="All reports are handled confidentially by senior community leads. No retaliation is tolerated."
      contactEmail="mumbaitechcommunityy@gmail.com"
    >
      <section id="pledge" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">1. Our Pledge</h2>
        <p>
          Mumbai Tech Community exists to help developers, designers, students, and founders learn, ship, and grow together. We pledge to make participation in our community a welcoming, inclusive, and harassment-free experience for everyone — regardless of age, experience level, educational background, gender identity and expression, sexual orientation, disability, physical appearance, race, caste, religion, or nationality.
        </p>
      </section>

      <section id="scope" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">2. Scope of Application</h2>
        <p>
          This Code of Conduct applies across all MTC-affiliated spaces, including:
        </p>
        <ul className="list-disc pl-5 space-y-2 mt-3">
          <li>In-person meetups, hackathons, summits, workshops, and after-hours networking mixers.</li>
          <li>Official digital channels (community chat groups, forums, and social media threads).</li>
          <li>Interactions representing MTC in public, including with venue staff, college partners, and sponsors.</li>
        </ul>
      </section>

      <section id="expected" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">3. Expected Behavior</h2>
        <p className="mb-3">All community members are expected to:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Exercise empathy, kindness, and patience — especially toward first-time attendees and students.</li>
          <li>Offer and accept constructive technical critique gracefully, focusing on ideas rather than individuals.</li>
          <li>Respect personal boundaries, consent, and shared physical or digital spaces.</li>
          <li>Alert an organizer immediately if you notice someone in distress or witness a dangerous situation.</li>
        </ul>
      </section>

      <section id="unacceptable" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">4. Unacceptable Behavior</h2>
        <p className="mb-3">The following behaviors are strictly prohibited in all MTC spaces:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Harassment, hate speech, slurs, discriminatory jokes, or deliberate intimidation and stalking.</li>
          <li>Unwelcome sexual attention, inappropriate physical contact, or sexualized language and imagery.</li>
          <li>Publishing private information (&ldquo;doxxing&rdquo;) without explicit permission.</li>
          <li>Sustained disruption of talks, workshops, demos, or online discussions.</li>
          <li>Unsolicited spam, aggressive cold-pitching, or deceptive/predatory recruiting.</li>
        </ul>
      </section>

      <section id="sponsors-speakers" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">5. Speakers, Sponsors &amp; Partners</h2>
        <p>
          No one is exempt from this Code of Conduct. Corporate sponsors, college partners, speakers, and MTC core organizers are held to the exact same standards. Partner booths, presentations, and promotional materials must remain professional and inclusive.
        </p>
      </section>

      <section id="reporting" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">6. How to Report a Violation</h2>
        <p className="mb-3">
          If you experience or witness unacceptable behavior, please report it as soon as possible:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong className="text-gray-900">Email:</strong> Write confidentially to{" "}
            <a href="mailto:mumbaitechcommunityy@gmail.com" className="text-black font-semibold underline">
              mumbaitechcommunityy@gmail.com
            </a>.
          </li>
          <li>
            <strong className="text-gray-900">In-Person:</strong> Speak directly with any organizer wearing an official MTC badge at the event venue.
          </li>
        </ul>
        <p className="mt-3 text-sm text-gray-500">
          Helpful details to include: date/time, location or channel, description of the incident, and any screenshots or witnesses. Reports are kept strictly confidential to protect the reporter&apos;s privacy.
        </p>
      </section>

      <section id="enforcement" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">7. Enforcement &amp; Escalation Framework</h2>
        <p className="mb-4">
          Community leads review every report promptly and impartially. Depending on severity, enforcement follows a clear escalation ladder:
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
            <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Level 1 • Correction</div>
            <div className="font-semibold text-gray-900 text-sm mb-1">Private Written Warning</div>
            <p className="text-xs text-gray-600">Formal notice clarifying the violation and expected behavioral change.</p>
          </div>
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
            <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Level 2 • Cooling Off</div>
            <div className="font-semibold text-gray-900 text-sm mb-1">Temporary Suspension</div>
            <p className="text-xs text-gray-600">Removal from an active event or temporary mute across community channels.</p>
          </div>
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
            <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Level 3 • Expulsion</div>
            <div className="font-semibold text-gray-900 text-sm mb-1">Permanent Ban</div>
            <p className="text-xs text-gray-600">Permanent revocation of membership and entry across all future MTC programs.</p>
          </div>
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
            <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Level 4 • Safety</div>
            <div className="font-semibold text-gray-900 text-sm mb-1">Venue / Legal Escalation</div>
            <p className="text-xs text-gray-600">Immediate involvement of venue security or local law enforcement when safety is at risk.</p>
          </div>
        </div>
      </section>

      <section id="attribution" className="scroll-mt-28">
        <h2 className="text-xl font-bold text-gray-900 mb-3">8. Attribution</h2>
        <p>
          This Code of Conduct is adapted from industry-standard community governance frameworks, including the Contributor Covenant (v2.1) and established developer conference safety guidelines, tailored for Mumbai Tech Community.
        </p>
      </section>
    </LegalLayout>
  );
}
