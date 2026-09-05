"use client";

import { useState } from "react";
import { submitContactMessage } from "@/lib/firebase";
import { telHref, whatsappHref } from "@/lib/contact";
import WhatsAppIcon from "@/components/WhatsAppIcon";

// Simple default for the WhatsApp deep-link here — this isn't coming from a
// Dosha result, so no protocol/preference context to pre-fill.
const WHATSAPP_PREFILL = "Hi, I have a question for Sahitam Ayurveda";

/**
 * Homepage contact section — replaces the old "scroll to footer / mailto"
 * behaviour with a real form. Writes to the `contactMessages` Firestore
 * collection via submitContactMessage, mirroring the Request-a-Call-Back form.
 * Carries `id="contact"`, so it is the target the navbar + "Book Consultation"
 * buttons scroll to.
 */
export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      setError("Please fill in your name and phone number.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await submitContactMessage(form);
      if (res.success) {
        setSubmitted(true);
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setError(res.error || "Could not send your message. Please try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="w-full bg-bone scroll-mt-24">
      <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px]">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-24 items-start">
          {/* Left — copy */}
          <div className="flex-1 flex flex-col gap-4 md:gap-[18px] lg:max-w-[440px]">
            <span className="font-eyebrow text-wood tracking-tracked">
              Contact Us
            </span>
            <h2 className="font-serif font-bold text-deep-brown text-4xl md:text-5xl leading-none tracking-tightest">
              Reach the Sahitam clinic
            </h2>
            <p className="font-body text-taupe">
              Send a note about a consultation, an ongoing protocol, or anything
              else and a coordinator will get back to you. For something urgent,
              the phone and WhatsApp details are in the footer below.
            </p>
          </div>

          {/* Right — form card */}
          <div className="w-full lg:max-w-[520px] bg-beige border border-wood/15 rounded-brand p-6 sm:p-8 shadow-card">
            {/* Instant-contact CTAs — sit above the form, work regardless of it */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappHref(WHATSAPP_PREFILL)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-olive text-bone font-manrope font-bold text-sm uppercase tracking-button px-5 py-4 rounded-[6px] hover:bg-olive/90 focus-ring transition-transform active:scale-[0.98]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                WhatsApp Us
              </a>
              <a
                href={telHref}
                className="flex-1 inline-flex items-center justify-center gap-2 border border-wood text-wood font-manrope font-bold text-sm uppercase tracking-button px-5 py-4 rounded-[6px] hover:bg-wood hover:text-bone focus-ring transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2.6a1 1 0 01.95.68l1.2 3.5a1 1 0 01-.27 1.06L8 12a12 12 0 005 5l1.76-1.48a1 1 0 011.06-.27l3.5 1.2a1 1 0 01.68.95V21a2 2 0 01-2 2A16 16 0 013 5z" />
                </svg>
                Call Us
              </a>
            </div>

            {!submitted && (
              <p className="mt-8 font-body text-taupe text-sm">
                Prefer to reach us directly? Call or WhatsApp us — or fill out the
                form below and we&apos;ll get back to you.
              </p>
            )}

            <div className="mt-6 pt-6 border-t border-wood/15">
            {submitted ? (
              <div
                className="p-6 rounded-brand bg-bone border border-olive/30 text-center space-y-2"
                role="alert"
              >
                <div className="w-10 h-10 rounded-full bg-olive text-bone flex items-center justify-center mx-auto mb-2">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="font-display-h3 text-deep-brown text-lg">
                  Message sent
                </h3>
                <p className="font-body text-taupe text-sm">
                  Thank you — we&apos;ll be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-small text-deep-brown text-xs font-bold mb-1"
                  >
                    Full Name <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={update("name")}
                    placeholder="e.g. Smt. Radhika Iyer"
                    className="w-full px-3.5 py-2.5 rounded-brand bg-bone border border-wood/20 text-deep-brown text-sm focus-ring font-sans"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-small text-deep-brown text-xs font-bold mb-1"
                  >
                    Phone Number <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-brand bg-bone border border-wood/20 text-deep-brown text-sm focus-ring font-sans"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-small text-taupe text-xs mb-1"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="your.email@example.com"
                    className="w-full px-3.5 py-2.5 rounded-brand bg-bone border border-wood/20 text-deep-brown text-sm focus-ring font-sans"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-small text-taupe text-xs mb-1"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="How can we help?"
                    className="w-full px-3.5 py-2.5 rounded-brand bg-bone border border-wood/20 text-deep-brown text-sm focus-ring font-sans resize-y"
                  />
                </div>

                {error && (
                  <p className="text-red-700 text-xs font-sans" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-manrope bg-forest text-white hover:bg-forest/90 py-3.5 px-6 rounded-brand shadow-sm transition-colors focus-ring disabled:opacity-60"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
