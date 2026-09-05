"use client";

import { useState } from "react";
import { submitRetreatEmail } from "@/lib/firebase";

export default function RetreatSection({
  eyebrow = "COMING SOON • SAHITAM SANCTUARY RETREAT",
  heading = "A new way to experience wellness.",
  body = "We are preparing an immersive residential sanctuary immersed in lush medicinal groves — offering multi-week curative Panchakarma retreats, mindful sattvic cuisine, and silent restorative gardens.",
}) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleWaitlistSubmit = async (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setStatusMessage("Please enter a valid email address.");
      setIsSuccess(false);
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const res = await submitRetreatEmail(email);
      if (res.success) {
        setIsSuccess(true);
        setStatusMessage("Thank you. You have been added to our private retreat preview list.");
        setEmail("");
      } else {
        setIsSuccess(false);
        setStatusMessage(res.error || "Unable to join waitlist. Please try again.");
      }
    } catch (err) {
      setIsSuccess(false);
      setStatusMessage("A temporary error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="retreat"
      className="relative w-full py-20 md:py-28 lg:py-32 bg-olive text-bone overflow-hidden"
    >
      {/* 
        ========================================================================
        RETREAT BACKGROUND IMAGE HOOK:
        To apply a custom background image later, add your image url to .bg-retreat 
        in globals.css (or style={{ backgroundImage: "url('/your-retreat-image.jpg')" }})
        ========================================================================
      */}
      <div className="bg-retreat absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none" />

      {/* Subtle decorative radial gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-olive/95 via-olive to-olive/95 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Placeholder comment for image area */}
        {/* 16:9 or Banner Retreat Background Image Placeholder Hook */}
        <div className="inline-block border border-gold/40 bg-bone/10 backdrop-blur-sm px-4 py-1.5 rounded-brand mb-6">
          <span className="font-eyebrow text-gold tracking-tracked text-xs uppercase font-bold">
            {eyebrow}
          </span>
        </div>

        <h2 className="font-display-h2 text-bone max-w-2xl mx-auto mb-6 text-3xl sm:text-4xl md:text-5xl">
          {heading}
        </h2>

        <p className="font-subtitle text-beige max-w-2xl mx-auto text-base sm:text-lg mb-10 leading-relaxed">
          {body}
        </p>

        {/* Email Waitlist Form */}
        <div className="max-w-md mx-auto">
          <form
            onSubmit={handleWaitlistSubmit}
            className="flex flex-col sm:flex-row items-stretch gap-3"
          >
            <div className="flex-1">
              <label htmlFor="retreat-email" className="sr-only">
                Email address for retreat updates
              </label>
              <input
                id="retreat-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email for private preview"
                className="w-full px-4 py-3.5 rounded-brand bg-bone text-deep-brown placeholder-taupe/60 text-sm focus-ring font-sans border-0 shadow-inner"
              />
            </div>

            {/* Section background is olive (#344B33). Wood-on-olive read as
                mud; ivory-on-dark gives the button real contrast and matches
                the "Begin Your Assessment" button on the Dosha band. */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-manrope-sm bg-bone text-deep-brown hover:bg-beige px-6 py-3.5 rounded-brand transition-colors whitespace-nowrap shadow-sm disabled:opacity-70 focus-ring"
            >
              {isSubmitting ? "Submitting..." : "Stay Connected"}
            </button>
          </form>

          {/* Status feedback message */}
          {statusMessage && (
            <div
              className={`mt-4 p-3 rounded-brand text-xs font-sans transition-all ${
                isSuccess
                  ? "bg-bone/20 text-bone border border-bone/30"
                  : "bg-red-900/40 text-bone border border-red-400/40"
              }`}
              role="alert"
            >
              {statusMessage}
            </div>
          )}

          <p className="font-small text-bone/60 text-xs mt-4">
            Strictly no spam. We will only notify you when retreat reservations open.
          </p>
        </div>
      </div>
    </section>
  );
}
