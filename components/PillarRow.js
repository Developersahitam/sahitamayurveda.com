/**
 * The homepage's three-pillar row, generalised to 3–4 items. Numbered editorial
 * cards on the shared beige surface — serif index, short title, one-line
 * description. Column count follows the item count so a fourth pillar doesn't
 * leave a hole in a three-up grid.
 */
export default function PillarRow({ eyebrow, heading, intro, pillars = [] }) {
  const cols =
    pillars.length >= 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="w-full bg-bone">
      <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px] flex flex-col gap-9">
        {(eyebrow || heading || intro) && (
          <div className="flex flex-col gap-4 max-w-[720px]">
            {eyebrow && (
              <span className="font-eyebrow text-wood tracking-tracked">
                {eyebrow}
              </span>
            )}
            {heading && (
              <h2 className="font-serif font-bold text-deep-brown text-4xl md:text-5xl leading-none tracking-tightest">
                {heading}
              </h2>
            )}
            {intro && <p className="font-body text-taupe">{intro}</p>}
          </div>
        )}

        <div className={`grid grid-cols-1 ${cols} gap-6`}>
          {pillars.map((pillar, i) => (
            <article
              key={i}
              className="bg-beige flex flex-col gap-3 p-6 md:p-7"
            >
              <span className="font-serif font-bold text-wood/70 text-3xl md:text-4xl leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif font-bold text-deep-brown text-xl md:text-[22px] leading-snug tracking-tightest">
                {pillar.title}
              </h3>
              {pillar.tagline && (
                <span className="font-eyebrow text-wood tracking-tracked text-xs">
                  {pillar.tagline}
                </span>
              )}
              {Array.isArray(pillar.description) ? (
                pillar.description.map((paragraph, pIdx) => (
                  <p key={pIdx} className="font-body text-taupe text-[15px]">
                    {paragraph}
                  </p>
                ))
              ) : (
                <p className="font-body text-taupe text-[15px]">
                  {pillar.description}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
