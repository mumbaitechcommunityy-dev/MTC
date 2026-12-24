"use client";

import { useState } from "react";
import { Mail, Users, Sparkles, Send, CheckCircle2, Loader2, AlertCircle } from "lucide-react";

const MTC_EMAIL = "mumbaitechcommunityy@gmail.com";

export default function JoinPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    interest: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${MTC_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `New MTC Community Member: ${formData.name}`,
          _template: "table",
          _captcha: "false",
          Name: formData.name,
          Email: formData.email,
          Interests: formData.interest || "Not specified",
          Message: formData.message || "None",
        }),
      });

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setSubmitted(true);
    } catch {
      setError(`Could not submit automatically. Please email us at ${MTC_EMAIL}.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-12 px-4 pt-28 pb-12 sm:px-6 sm:pt-32 sm:pb-16 lg:px-8 bg-gray-50/50 min-h-screen">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left Column - Information */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center border border-transparent bg-gray-200 text-gray-800 px-2.5 py-0.5 text-xs font-semibold transition-colors hover:bg-gray-300 mb-4 rounded-full">
              Join
            </div>
            <h1 className="font-display text-4xl font-bold tracking-tight text-black sm:text-5xl">
              Become a member
            </h1>
            <p className="mt-4 text-lg text-gray-500">
              Join Mumbai Tech Community to get weekly updates on events, opportunities, and stories from the community.
            </p>

            <div className="mt-8 grid gap-4 lg:mt-10">
              {/* Feature 1 */}
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5">
                <div className="flex items-start gap-4 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-black/5 text-black">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-black">Weekly digest</h3>
                    <p className="text-sm text-gray-500">
                      Handpicked events, opportunities, and community updates delivered to your inbox.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 delay-75">
                <div className="flex items-start gap-4 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-black/5 text-black">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-black">Member network</h3>
                    <p className="text-sm text-gray-500">
                      Connect with 50,000+ developers, designers, students, and founders in Mumbai.
                    </p>
                  </div>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 delay-150">
                <div className="flex items-start gap-4 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-black/5 text-black">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-black">Early access</h3>
                    <p className="text-sm text-gray-500">
                      Be the first to know about hackathons, internships, and exclusive community events.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="rounded-xl border border-gray-200 bg-white shadow-lg animate-fade-up delay-150">
            <div className="flex flex-col space-y-1.5 p-6 pb-4 border-b border-gray-100">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-black">
                Join the community
              </h2>
              <p className="text-sm text-gray-500">
                Fill out the form below and we&apos;ll be in touch.
              </p>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
                    Welcome to the Community!
                  </h3>
                  <p className="text-gray-500 max-w-sm mx-auto mb-6">
                    Thank you for joining, {formData.name}. Your request has been recorded — our team will reach out to {formData.email} soon.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", interest: "", message: "" });
                    }}
                    className="inline-flex items-center justify-center px-6 py-2.5 rounded-full text-sm font-semibold bg-gray-100 text-gray-800 hover:bg-gray-200 transition-colors"
                  >
                    Submit another response
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none text-black" htmlFor="name">
                      Full name
                    </label>
                    <input
                      className="flex h-10 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-colors"
                      id="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none text-black" htmlFor="email">
                      Email address
                    </label>
                    <input
                      type="email"
                      className="flex h-10 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-colors"
                      id="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none text-black" htmlFor="interest">
                      What are you looking for?
                    </label>
                    <input
                      className="flex h-10 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-colors"
                      id="interest"
                      placeholder="e.g. Hackathons, internships, networking"
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium leading-none text-black" htmlFor="message">
                      Message (optional)
                    </label>
                    <textarea
                      className="flex min-h-[80px] w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-colors resize-y"
                      id="message"
                      placeholder="Tell us a bit about yourself..."
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  {error && (
                    <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                      <AlertCircle size={16} className="shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black disabled:pointer-events-none disabled:opacity-50 bg-black text-white hover:bg-black/90 h-10 px-4 py-2 w-full rounded-full shadow-md hover:-translate-y-0.5 press-scale cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Join the community
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-gray-500 mt-4">
                    No spam. Unsubscribe at any time.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
