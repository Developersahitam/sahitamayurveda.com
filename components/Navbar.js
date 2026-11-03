"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

// Home, About Us and Contact are sections that live only on the homepage, so
// they are written as root-relative hashes (`/#about`) — from a sub-route
// (Clinic, Retreat, Treatments) the browser navigates to `/` first, then
// scrolls. Clicking them while already on the homepage is just a hash scroll.
const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Treatments", href: "/treatments" },
  { label: "Retreat", href: "/retreat" },
  { label: "Clinic", href: "/clinic" },
  { label: "Corporate", href: "/corporate" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

// The "Know Your Dosha" CTA is hidden in the mobile nav view (below md / ~768px)
// on every page — see the `hidden md:*` classes on the compact button and the
// mobile-menu button below. Desktop/tablet (md and up) keep it unchanged.
export default function Navbar({ solid = false }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu when tapping/clicking anywhere outside the header
  // (the header contains the menu and its toggle button, so taps on those are
  // ignored here and handled by their own handlers).
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [mobileMenuOpen]);

  // Over the hero image the bar is transparent with bone text; once scrolled it
  // settles onto a solid bone surface with dark text. `solid` forces that settled
  // state from the start — for pages that have no dark hero behind the bar.
  const onLight = solid || isScrolled;

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        onLight
          ? "bg-bone/95 backdrop-blur-md border-b border-wood/10 shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Figma: px-48 py-24 desktop */}
      <div className="max-w-editorial mx-auto px-5 md:px-12 lg:px-16">
        <div className="flex items-center justify-between gap-x-4 py-4 md:py-6">
          {/* Brand wordmark */}
          <a
            href="/#home"
            aria-label="Sahitam Healthcare & Wellness — home"
            className={`font-serif font-bold text-xl md:text-2xl xl:text-[26px] leading-none tracking-tightest whitespace-nowrap transition-colors focus-ring rounded ${
              onLight ? "text-deep-brown" : "text-bone"
            }`}
          >
            SA-HITAM AYURVEDA
          </a>

          {/* Desktop links */}
          <nav
            className="hidden xl:flex items-center gap-4 2xl:gap-7"
            aria-label="Primary"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-manrope font-bold text-xs uppercase tracking-button transition-colors focus-ring rounded px-0.5 py-1 ${
                  onLight
                    ? "text-taupe hover:text-olive"
                    : "text-bone/90 hover:text-bone"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA — routes to the dedicated Dosha quiz */}
          <Link
            href="/quiz"
            className="hidden xl:inline-flex items-center whitespace-nowrap bg-deep-brown text-bone font-manrope font-bold text-[13px] 2xl:text-sm px-4 2xl:px-5 py-3 rounded-[12px] hover:bg-deep-brown/90 focus-ring transition-transform active:scale-[0.98]"
          >
            DISCOVER YOUR BODY TYPE
          </Link>

          {/* Mobile controls */}
          <div className="flex xl:hidden items-center gap-2">
            {/* Compact Dosha CTA — hidden below md so the mobile nav view carries
                no Dosha CTA site-wide; visible on tablet (md–lg). */}
            <Link
              href="/quiz"
              className="hidden md:inline-flex bg-deep-brown text-bone font-manrope font-bold text-[11px] px-3 py-2 rounded-[10px] focus-ring"
            >
              DOSHA
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className={`p-2.5 rounded-brand border focus-ring transition-colors ${
                onLight
                  ? "border-wood/20 text-deep-brown hover:bg-beige/50"
                  : "border-bone/30 text-bone hover:bg-bone/10"
              }`}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="xl:hidden pb-6 pt-2 border-t border-wood/15 bg-bone animate-fadeIn -mx-5 px-5">
            <nav className="flex flex-col" aria-label="Mobile">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-manrope font-bold text-sm uppercase tracking-button text-deep-brown hover:text-olive py-3 border-b border-wood/10"
                >
                  {link.label}
                </a>
              ))}
              {/* Hidden below md — same site-wide rule as the compact button. */}
              <Link
                href="/quiz"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 hidden md:block text-center bg-deep-brown text-bone font-manrope font-bold text-sm py-3 rounded-[12px]"
              >
                DISCOVER YOUR BODY TYPE
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
