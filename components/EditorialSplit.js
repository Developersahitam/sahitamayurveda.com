/**
 * The About-section layout pattern, generalised: an image column beside a stack
 * of editorial paragraphs (`layout="split"`, the default), or a centered
 * text-only block (`layout="centered"`) for vision statements that carry no
 * image. `reverse` moves the image to the right on lg+.
 */
export default function EditorialSplit({
  id, // optional anchor id (adds scroll-margin so the heading clears the navbar)
  eyebrow,
  heading,
  paragraphs = [],
  image,
  imageAlt = "",
  reverse = false,
  layout = "split",
}) {
  // When used as a scroll target, add scroll-margin so the heading isn't hidden
  // under the fixed navbar.
  const sectionClass = `w-full bg-bone${id ? " scroll-mt-24" : ""}`;
  const body = (
    <div className="flex flex-col gap-4 font-body text-taupe">
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );

  if (layout === "centered") {
    return (
      <section id={id} className={sectionClass}>
        <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px]">
          <div className="max-w-[760px] mx-auto flex flex-col gap-4 md:gap-[18px] text-center">
            {eyebrow && (
              <span className="font-eyebrow text-wood tracking-tracked">
                {eyebrow}
              </span>
            )}
            <h2 className="font-serif font-bold text-deep-brown text-4xl md:text-5xl leading-none tracking-tightest">
              {heading}
            </h2>
            {body}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className={sectionClass}>
      <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px]">
        <div
          className={`flex flex-col gap-10 lg:gap-24 xl:gap-[120px] items-start ${
            reverse ? "lg:flex-row-reverse" : "lg:flex-row"
          }`}
        >
          <div className="w-full lg:max-w-[401px] shrink-0">
            <img
              src={image}
              alt={imageAlt}
              className="w-full h-[360px] md:h-[501px] object-cover rounded-[2px]"
            />
          </div>

          <div className="flex-1 flex flex-col gap-4 md:gap-[18px]">
            {eyebrow && (
              <span className="font-eyebrow text-wood tracking-tracked">
                {eyebrow}
              </span>
            )}
            <h2 className="font-serif font-bold text-deep-brown text-4xl md:text-5xl leading-none tracking-tightest">
              {heading}
            </h2>
            {body}
          </div>
        </div>
      </div>
    </section>
  );
}
