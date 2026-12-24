"use client";

import { useState, useEffect } from "react";
import { X, Send, CheckCircle2, Loader2, AlertCircle, Handshake } from "lucide-react";

interface PartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PARTNER_EMAIL = "mumbaitechcommunityy@gmail.com";

const PARTNERSHIP_TYPES = [
  "Corporate Sponsor",
  "College / Campus Partner",
  "Venue Partner",
  "Speaker / Workshop Host",
  "Community / Media Partner",
  "Other",
];

export default function PartnerModal({ isOpen, onClose }: PartnerModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    partnershipType: "Corporate Sponsor",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PARTNER_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `MTC Partnership Inquiry: ${formData.organization} (${formData.partnershipType})`,
          _template: "table",
          _captcha: "false",
          Name: formData.name,
          Email: formData.email,
          Phone: formData.phone || "Not provided",
          Organization: formData.organization,
          "Partnership Type": formData.partnershipType,
          Message: formData.message,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send inquiry. Please try again.");
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage(
        `Could not send automatically. You can email us directly at ${PARTNER_EMAIL}.`
      );
    }
  };

  const resetAndClose = () => {
    setStatus("idle");
    setErrorMessage("");
    setFormData({
      name: "",
      email: "",
      phone: "",
      organization: "",
      partnershipType: "Corporate Sponsor",
      message: "",
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="partner-modal-title"
    >
      <div
        className="relative w-full max-w-lg bg-white text-black rounded-3xl border border-gray-200 shadow-2xl p-6 sm:p-8 my-auto animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close partnership form"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-black flex items-center justify-center transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        {status === "success" ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-sans text-2xl font-bold text-black mb-2 tracking-normal">
              Inquiry Sent!
            </h3>
            <p className="text-sm text-gray-600 max-w-sm mx-auto mb-6 leading-relaxed">
              Thank you, <strong className="text-black">{formData.name}</strong>. Your partnership proposal for{" "}
              <strong className="text-black">{formData.organization}</strong> has been sent to our team at{" "}
              <span className="font-medium text-black">{PARTNER_EMAIL}</span>.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="px-6 py-2.5 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-800 transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="mb-6 pr-8">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold mb-3">
                <Handshake size={13} /> Partner With MTC
              </div>
              <h3
                id="partner-modal-title"
                className="font-display text-3xl sm:text-4xl font-bold text-black tracking-tight leading-none"
              >
                LET&apos;S COLLABORATE
              </h3>
              <p className="text-sm text-gray-500 mt-1.5">
                Fill in your details and your message will be sent directly to{" "}
                <span className="font-medium text-gray-800">{PARTNER_EMAIL}</span>.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5" htmlFor="partner-name">
                    Your Name *
                  </label>
                  <input
                    id="partner-name"
                    type="text"
                    required
                    placeholder="Vaibhav Dubey"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full h-10 rounded-xl border border-gray-300 bg-white px-3 text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5" htmlFor="partner-email">
                    Work / College Email *
                  </label>
                  <input
                    id="partner-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full h-10 rounded-xl border border-gray-300 bg-white px-3 text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5" htmlFor="partner-org">
                    Company / College *
                  </label>
                  <input
                    id="partner-org"
                    type="text"
                    required
                    placeholder="e.g. Acme Tech / TSEC"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full h-10 rounded-xl border border-gray-300 bg-white px-3 text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5" htmlFor="partner-phone">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="partner-phone"
                    type="tel"
                    placeholder="+91 98XXXXXXXX"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full h-10 rounded-xl border border-gray-300 bg-white px-3 text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5" htmlFor="partner-type">
                  Partnership Type *
                </label>
                <select
                  id="partner-type"
                  value={formData.partnershipType}
                  onChange={(e) => setFormData({ ...formData, partnershipType: e.target.value })}
                  className="w-full h-10 rounded-xl border border-gray-300 bg-white px-3 text-sm text-black focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                >
                  {PARTNERSHIP_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5" htmlFor="partner-message">
                  Message / Partnership Details *
                </label>
                <textarea
                  id="partner-message"
                  required
                  rows={3}
                  placeholder="Tell us about your event, sponsorship goals, or how you'd like to collaborate..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-xl border border-gray-300 bg-white p-3 text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent resize-y"
                />
              </div>

              {status === "error" && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <div>
                    {errorMessage}{" "}
                    <a
                      href={`mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent(
                        `Partnership Inquiry — ${formData.organization}`
                      )}`}
                      className="font-bold underline"
                    >
                      Open email client
                    </a>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full h-11 rounded-full bg-black text-white text-sm font-bold hover:bg-gray-800 transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer shadow-md"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending Inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Send Partnership Inquiry</span>
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
