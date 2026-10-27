/**
 * Downloadable-brochure band. `href` points at a PDF in /public/files; the
 * `download` attribute saves it with a readable file name instead of opening
 * a new tab on desktop (mobile browsers may still preview it first).
 */
export function DownloadIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 4v11" />
      <path d="M7 10.5 12 15.5l5-5" />
      <path d="M5 19.5h14" />
    </svg>
  );
}

export default function BrochureDownload({
  href,
  fileName,
  eyebrow = "Brochure",
  heading,
  body,
  meta, // e.g. "PDF · 8 pages · 4 MB"
  tone = "light", // "light" (bone background) | "dark" (olive background)
}) {
  const dark = tone === "dark";
  return (
    <section
      className={`w-full ${dark ? "bg-olive text-bone" : "bg-bone"}`}
    >
      <div className="max-w-editorial mx-auto px-5 md:px-16 py-8 md:py-10">
        <div
          className={`flex flex-col md:flex-row md:items-center gap-5 md:gap-10 p-6 md:p-8 rounded-brand border ${
            dark ? "border-bone/20" : "bg-beige/50 border-wood/15"
          }`}
        >
          <div className="flex-1 flex flex-col gap-2">
            <span
              className={`font-eyebrow tracking-tracked ${
                dark ? "text-gold" : "text-wood"
              }`}
            >
              {eyebrow}
            </span>
            <h2
              className={`font-serif font-bold text-2xl md:text-3xl leading-tight tracking-tightest ${
                dark ? "text-bone" : "text-deep-brown"
              }`}
            >
              {heading}
            </h2>
            {body && (
              <p className={`font-body ${dark ? "text-bone/85" : "text-taupe"}`}>
                {body}
              </p>
            )}
          </div>

          <div className="flex flex-col items-stretch md:items-end gap-2 shrink-0">
            <a
              href={href}
              download={fileName}
              className={`inline-flex items-center justify-center gap-2.5 font-manrope font-bold text-sm md:text-base uppercase tracking-button px-8 py-4 rounded-[6px] focus-ring transition-transform active:scale-[0.98] ${
                dark
                  ? "bg-bone text-olive hover:bg-bone/90"
                  : "bg-olive text-bone hover:bg-olive/90"
              }`}
            >
              <DownloadIcon />
              Download PDF
            </a>
            {meta && (
              <span
                className={`font-body text-xs text-center md:text-right ${
                  dark ? "text-bone/70" : "text-taupe/80"
                }`}
              >
                {meta}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
