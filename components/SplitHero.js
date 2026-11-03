import Link from "next/link";
import PlaceholderImage from "@/components/PlaceholderImage";
import { ViewIcon } from "@/components/BrochureDownload";

/**
 * Two-column hero for interior pages: headline + supporting copy + two CTAs on
 * the left, a clean portrait image on the right, all sitting on the bone page
 * background — no full-bleed image, no dark overlay. That treatment stays on
 * the homepage HeroSection; this is the lighter, editorial variant.
 *
 * Desktop: ~55/45 text/image row with an 80px gap, image top-aligned with the
 * headline (items-start, no forced height). Mobile: single column, image below
 * the text, 24px gaps.
 *
 * Pair with <Navbar solid /> — the section background is light, so the bar
 * needs its settled dark-on-bone state from the top.
 */
export default function SplitHero({
  eyebrow,
  title,
  subtitle, // string, or string[] for multiple paragraphs
  primaryCta, // { label, href }
  secondaryCta, // { label, href, download? } — `download` marks a file (e.g. PDF): opens in a new tab so it can be viewed before saving
  image,
  imageAlt = "",
  imageLabel = "Clinic photo to come", // placeholder caption until `image` is set
}) {
  const paragraphs = Array.isArray(subtitle)
    ? subtitle.filter(Boolean)
    : subtitle
    ? [subtitle]
    : [];

  return (
    <section className="w-full bg-bone">
      <div className="max-w-editorial mx-auto px-5 md:px-16 pt-28 md:pt-36 pb-16 md:pb-24">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-20">
          {/* Left — copy + actions. flex-1 so it absorbs the width freed by the
              trimmed image column; the lg:gap-20 between columns is unchanged.
              Below lg the image is pulled above this block (order-first on the
              image column) so mobile reads image → text. */}
          <div className="w-full lg:flex-1 flex flex-col">
            {eyebrow && (
              <span className="font-eyebrow text-wood tracking-tracked mb-4">
                {eyebrow}
              </span>
            )}

            {/* Mobile headline steps down to 32px so long titles don't overflow
                or wrap awkwardly; sm/md/lg sizes are unchanged from before. */}
            <h1 className="font-serif font-bold text-deep-brown text-[32px] leading-[1.1] sm:text-5xl sm:leading-[1.05] md:text-[56px] lg:text-[60px] tracking-tightest">
              {title}
            </h1>

            {paragraphs.length > 0 && (
              <div className="mt-5 sm:mt-6 flex flex-col gap-4 max-w-[46ch]">
                {paragraphs.map((p, i) => (
                  <p key={i} className="font-body text-taupe">
                    {p}
                  </p>
                ))}
              </div>
            )}

            {(primaryCta || secondaryCta) && (
              // Buttons stack full-width below md, sit in a row from md up so the
              // desktop/tablet layout is untouched.
              <div className="mt-6 flex flex-col md:flex-row gap-3 md:gap-4">
                {primaryCta && (
                  <Link
                    href={primaryCta.href}
                    className="inline-flex w-full md:w-auto items-center justify-center bg-olive text-bone font-manrope font-bold text-sm md:text-base uppercase tracking-button px-8 py-4 rounded-[6px] hover:bg-olive/90 focus-ring transition-transform active:scale-[0.98]"
                  >
                    {primaryCta.label}
                  </Link>
                )}
                {secondaryCta &&
                  (secondaryCta.download ? (
                    // File (e.g. brochure PDF) — plain <a> opening in a new tab,
                    // so visitors can read it in the browser's PDF viewer first
                    // and save it from there if they want.
                    <a
                      href={secondaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full md:w-auto items-center justify-center gap-2.5 border border-wood text-wood font-manrope font-bold text-sm md:text-base uppercase tracking-button px-8 py-4 rounded-[6px] hover:bg-wood hover:text-bone focus-ring transition-colors"
                    >
                      <ViewIcon />
                      {secondaryCta.label}
                    </a>
                  ) : (
                    <Link
                      href={secondaryCta.href}
                      className="inline-flex w-full md:w-auto items-center justify-center border border-wood text-wood font-manrope font-bold text-sm md:text-base uppercase tracking-button px-8 py-4 rounded-[6px] hover:bg-wood hover:text-bone focus-ring transition-colors"
                    >
                      {secondaryCta.label}
                    </Link>
                  ))}
              </div>
            )}
          </div>

          {/* Right — portrait image, clean on the bone background. Column
              trimmed ~13% from 45% so the image reads proportionate to the
              text; aspect ratio is untouched, so height scales down with it.
              On mobile it moves to the top (order-first) and takes a shorter
              landscape ratio so it doesn't dominate the viewport. */}
          <div className="w-full lg:w-[39%] lg:shrink-0 order-first lg:order-none">
            {image ? (
              <img
                src={image}
                alt={imageAlt}
                className="w-full aspect-[3/2] sm:aspect-[16/10] lg:aspect-[4/5] object-cover rounded-[2px]"
              />
            ) : (
              <PlaceholderImage
                aspectRatio="3:4"
                label={imageLabel}
                textureTheme="sanctuary"
                className="!aspect-[3/2] sm:!aspect-[16/10] lg:!aspect-[3/4]"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
