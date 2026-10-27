"use client";

import { useEffect, useState } from "react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { whatsappHref } from "@/lib/contact";

/**
 * Floating WhatsApp button, fixed bottom-right. Hidden while the hero is on
 * screen and while the enquiry form is in view (so it never covers the form's
 * Send button on mobile); shown everywhere in between.
 *
 * Visibility is driven by IntersectionObservers on the two sections — no
 * scroll listener. Sits at z-40, below the navbar (z-50) and its mobile menu.
 */
export default function FloatingWhatsApp({
  heroId,
  hideOnId, // optional section id that also hides the button while in view
  message = "",
  label = "Chat with us",
}) {
  // Start "in hero" so the button is hidden on first paint / before hydration.
  const [heroInView, setHeroInView] = useState(true);
  const [hideSectionInView, setHideSectionInView] = useState(false);

  useEffect(() => {
    const observers = [];

    const hero = heroId && document.getElementById(heroId);
    if (hero) {
      const observer = new IntersectionObserver(([entry]) =>
        setHeroInView(entry.isIntersecting)
      );
      observer.observe(hero);
      observers.push(observer);
    } else {
      setHeroInView(false);
    }

    const hideSection = hideOnId && document.getElementById(hideOnId);
    if (hideSection) {
      // Bottom margin hides the button just before the section scrolls in.
      const observer = new IntersectionObserver(
        ([entry]) => setHideSectionInView(entry.isIntersecting),
        { rootMargin: "0px 0px 120px 0px" }
      );
      observer.observe(hideSection);
      observers.push(observer);
    }

    return () => observers.forEach((observer) => observer.disconnect());
  }, [heroId, hideOnId]);

  const visible = !heroInView && !hideSectionInView;

  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      style={{ bottom: "calc(16px + env(safe-area-inset-bottom))" }}
      className={`group fixed right-4 z-40 flex items-center gap-3 focus-ring rounded-full transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none motion-reduce:translate-y-0 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      {/* md+ label pill */}
      <span className="hidden md:inline-flex items-center bg-bone text-deep-brown font-manrope font-bold text-xs uppercase tracking-button px-4 py-2.5 rounded-full shadow-card border border-wood/10 group-hover:bg-beige transition-colors">
        {label}
      </span>
      <span className="flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(0,0,0,0.18)] group-hover:brightness-95 group-active:scale-95 transition-transform">
        <WhatsAppIcon className="w-7 h-7" />
      </span>
    </a>
  );
}
