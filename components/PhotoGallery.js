import PlaceholderImage from "@/components/PlaceholderImage";

/**
 * A small preview gallery. Pass a real `src` per image once photos exist; until
 * then each item falls back to the shared PlaceholderImage. `tone="soft"` adds a
 * darkened, slightly blurred vignette treatment for pages that are not open yet
 * (Retreat) — present enough to suggest the place, unfinished on purpose.
 */
export default function PhotoGallery({
  eyebrow,
  heading,
  intro,
  images = [],
  tone = "plain", // "plain" | "soft"
}) {
  const cols =
    images.length >= 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : images.length === 3
      ? "sm:grid-cols-3"
      : "sm:grid-cols-2";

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

        <div className={`grid grid-cols-1 ${cols} gap-4 md:gap-6`}>
          {images.map((img, i) => (
            <figure key={i} className="flex flex-col gap-2">
              <div className="relative overflow-hidden rounded-[2px] bg-deep-brown">
                {img.src ? (
                  <img
                    src={img.src}
                    alt={img.caption || ""}
                    className={`w-full aspect-[4/3] object-cover ${
                      tone === "soft" ? "opacity-70 blur-[1px] scale-105" : ""
                    }`}
                  />
                ) : (
                  <PlaceholderImage
                    aspectRatio="4:3"
                    label={img.label || "Photo to come"}
                    textureTheme="sanctuary"
                  />
                )}

                {tone === "soft" && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      boxShadow: "inset 0 0 60px 20px rgba(25, 14, 9, 0.55)",
                    }}
                  />
                )}
              </div>

              {img.caption && (
                <figcaption className="font-small text-taupe italic text-xs">
                  {img.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
