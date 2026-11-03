import { ViewIcon } from "@/components/BrochureDownload";

/**
 * Full-bleed hero for interior pages (Retreat, Clinic). Mirrors HeroSection's
 * treatment — background image, left-weighted legibility scrim, editorial
 * container — but driven by props instead of hardcoded homepage copy. The bar
 * above it is transparent (Navbar without `solid`), so the scrim carries the
 * top of the image too.
 */
export default function PageHero({
  image,
  imageAlt = "",
  imagePosition = "center", // CSS object-position for the background image
  eyebrow,
  title,
  subtitle,
  featureLine, // optional short line under the subtitle (e.g. "A · B · C")
  cta, // optional { label, href }
  secondaryCta, // optional { label, href, download? } — outline button; `download` marks a file (e.g. PDF) that opens in a new tab
}) {
  return (
    <section className="relative w-full min-h-[560px] md:h-[620px] overflow-hidden">
      <img
        src={image}
        alt={imageAlt}
        aria-hidden={imageAlt ? undefined : "true"}
        style={{ objectPosition: imagePosition }}
        className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none"
      />
      {/* Legibility scrim — darker on the left where the copy sits */}
      <div className="absolute inset-0 bg-gradient-to-r from-deep-brown/85 via-deep-brown/60 to-deep-brown/25" />

      <div className="relative z-10 h-full max-w-editorial mx-auto flex items-end md:items-center px-5 md:px-16 pt-32 pb-14 md:pt-[110px] md:pb-[70px]">
        <div className="flex flex-col gap-5 max-w-[560px] lg:max-w-[640px]">
          {eyebrow && (
            <span className="font-eyebrow text-gold tracking-tracked">
              {eyebrow}
            </span>
          )}

          <h1 className="font-serif font-bold text-bone text-[40px] leading-none sm:text-5xl md:text-[60px] tracking-tightest">
            {title}
          </h1>

          {subtitle && (
            <p className="font-body text-bone/90 max-w-[520px]">{subtitle}</p>
          )}

          {featureLine && (
            <p className="font-small text-bone/80 max-w-[520px]">{featureLine}</p>
          )}

          {(cta || secondaryCta) && (
            <div className="pt-3 flex flex-col sm:flex-row gap-3 sm:gap-4">
              {cta && (
                <a
                  href={cta.href}
                  className="inline-flex items-center justify-center bg-olive text-bone font-manrope font-bold text-sm md:text-base uppercase tracking-button px-8 py-4 rounded-[6px] hover:bg-olive/90 focus-ring transition-transform active:scale-[0.98]"
                >
                  {cta.label}
                </a>
              )}
              {secondaryCta && (
                <a
                  href={secondaryCta.href}
                  target={secondaryCta.download ? "_blank" : undefined}
                  rel={secondaryCta.download ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center justify-center gap-2.5 border border-bone/70 text-bone font-manrope font-bold text-sm md:text-base uppercase tracking-button px-8 py-4 rounded-[6px] hover:bg-bone hover:text-deep-brown focus-ring transition-colors"
                >
                  {secondaryCta.download && <ViewIcon />}
                  {secondaryCta.label}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
