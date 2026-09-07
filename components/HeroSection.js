import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full min-h-[620px] md:h-[688px] overflow-hidden"
    >
      {/* Full-bleed background image. On mobile the crop shifts right toward the
          oil pour / face (the bright, warm part of the frame) and gets a gentle
          brightness/contrast lift so it doesn't read gloomy on a narrow viewport;
          desktop keeps the centred crop and untouched tone. */}
      <img
        src="/images/home-hero.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-[65%_50%] md:object-center pointer-events-none brightness-[0.96] contrast-[1.03] md:brightness-100 md:contrast-100"
      />
      {/* Legibility scrim — darker on the left where the copy sits. Mobile keeps a
          Wood-warm gradient so the candlelight and oil tones still read through,
          but at a heavier opacity because the image is bright on a narrow
          viewport; desktop keeps its own deeper deep-brown scrim untouched. */}
      <div className="absolute inset-0 bg-gradient-to-r from-deep-brown/85 via-wood/60 to-wood/30 md:from-deep-brown/80 md:via-deep-brown/55 md:to-deep-brown/20" />
      {/* Mobile-only top-down darkening — the headline sits near the top on
          narrow screens (items-start), so this reinforces the left gradient
          right where the text is. Removed at md+. */}
      <div className="absolute inset-0 bg-gradient-to-b from-deep-brown/45 via-transparent to-transparent md:hidden" />

      {/* Content — Figma: pt-110 pb-70 px-64 */}
      <div className="relative z-10 h-full max-w-editorial mx-auto flex items-start md:items-center px-5 md:px-16 pt-28 pb-16 md:pt-[110px] md:pb-[70px]">
        <div className="flex flex-col gap-5 max-w-[560px] lg:max-w-[620px]">
          <h1 className="font-serif font-bold text-bone text-[44px] leading-none sm:text-5xl md:text-[64px] tracking-tightest">
            Begin your journey with a moment of{" "}
            <span className="whitespace-nowrap">self-discovery.</span>
          </h1>

          <p className="font-body text-bone/90 max-w-[520px]">
            Rooted in centuries of authentic Ayurvedic science, Sahitam unites
            hereditary clinical wisdom with bespoke therapies designed to restore
            your body&apos;s natural equilibrium.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-3">
            <a
              href="/#contact"
              className="inline-flex items-center justify-center bg-forest text-white font-manrope font-bold text-sm md:text-base uppercase tracking-button px-8 py-4 rounded-[6px] hover:bg-forest/90 focus-ring transition-transform active:scale-[0.98]"
            >
              Book Consultation
            </a>
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center border border-bone/50 text-bone font-manrope font-bold text-sm md:text-base uppercase tracking-button px-8 py-4 rounded-[6px] hover:bg-bone/10 hover:border-bone focus-ring transition-colors"
            >
              Discover Your Body Type
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
