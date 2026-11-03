import { parseInline, parseMarkdown, slugify } from "@/lib/blogFormat";

/**
 * Renders the blog's Markdown subset (see lib/blogFormat.js) as React — no
 * raw HTML is ever injected. Used by the public post page and the dashboard
 * preview, so what doctors preview is exactly what visitors see.
 */
function Inline({ text }) {
  return parseInline(text).map((t, i) => {
    if (t.type === "bold") return <strong key={i} className="font-bold text-deep-brown">{t.text}</strong>;
    if (t.type === "italic") return <em key={i}>{t.text}</em>;
    if (t.type === "link") {
      const external = /^https?:\/\//.test(t.href);
      return (
        <a
          key={i}
          href={t.href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="text-olive underline decoration-olive/40 underline-offset-4 hover:decoration-olive"
        >
          {t.text}
        </a>
      );
    }
    return <span key={i}>{t.text}</span>;
  });
}

// "Eat at regular times: Try not to…" → bold the short lead-in before the
// colon, so list items scan easily (only if the writer didn't bold anything).
function leadBold(item) {
  if (item.includes("**")) return item;
  const m = item.match(/^([^:*\[\]]{3,48}):\s+(.+)$/);
  return m ? `**${m[1]}:** ${m[2]}` : item;
}

function List({ block }) {
  const Tag = block.type === "ol" ? "ol" : "ul";
  return (
    <Tag className="flex flex-col gap-3 my-5">
      {block.items.map((item, i) => (
        <li key={i} className="flex gap-3.5">
          {block.type === "ol" ? (
            <span className="font-serif font-bold text-wood text-lg leading-[1.6] w-5 shrink-0 text-right">
              {i + 1}
            </span>
          ) : (
            <span aria-hidden="true" className="mt-[0.7em] w-1.5 h-1.5 rotate-45 bg-gold shrink-0" />
          )}
          <span className="flex-1">
            <Inline text={leadBold(item)} />
          </span>
        </li>
      ))}
    </Tag>
  );
}

export default function Markdown({ body, compact = false }) {
  const blocks = parseMarkdown(body);
  const out = [];

  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];

    // "Try this at home" heading + everything up to the next heading → one box.
    if (b.type === "h2" && b.callout) {
      const inner = [];
      while (i + 1 < blocks.length && blocks[i + 1].callout && blocks[i + 1].type !== "h2") {
        inner.push(blocks[++i]);
      }
      out.push(
        <section
          key={i}
          id={slugify(b.text)}
          className="my-9 bg-olive text-bone rounded-[4px] px-6 py-7 sm:px-8 scroll-mt-24"
        >
          <p className="font-eyebrow text-gold tracking-tracked">At home</p>
          <h2 className="font-serif font-bold text-bone text-[28px] sm:text-[32px] leading-tight tracking-tightest mt-1">
            {b.text}
          </h2>
          <div className="text-bone/90 [&_strong]:text-bone">
            {inner.map((ib, k) =>
              ib.type === "ul" || ib.type === "ol" ? (
                <List key={k} block={ib} />
              ) : (
                <p key={k} className="my-4">
                  <Inline text={ib.text} />
                </p>
              )
            )}
          </div>
        </section>
      );
      continue;
    }

    switch (b.type) {
      case "h2":
        out.push(
          <h2
            key={i}
            id={slugify(b.text)}
            className={`font-serif font-bold text-deep-brown tracking-tightest leading-tight scroll-mt-24 ${
              compact ? "text-2xl mt-8 mb-3" : "text-[28px] sm:text-[34px] mt-12 mb-4"
            }`}
          >
            {b.text}
          </h2>
        );
        break;
      case "h3":
        out.push(
          <h3 key={i} className="font-serif font-bold text-deep-brown text-xl sm:text-2xl mt-8 mb-3">
            {b.text}
          </h3>
        );
        break;
      case "ul":
      case "ol":
        out.push(<List key={i} block={b} />);
        break;
      case "quote":
        out.push(
          <blockquote
            key={i}
            className="my-8 border-l-2 border-gold pl-5 font-serif italic text-wood text-xl sm:text-2xl leading-snug"
          >
            <Inline text={b.text} />
          </blockquote>
        );
        break;
      default:
        out.push(
          <p key={i} className="my-5">
            <Inline text={b.text} />
          </p>
        );
    }
  }

  return (
    <div className="font-body text-[17px] sm:text-[18px] leading-[1.75] text-deep-brown/85">
      {out}
    </div>
  );
}
