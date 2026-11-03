/**
 * Blog content format — shared by the public blog (rendering) and the doctor
 * dashboard (pasting AI output, previewing, saving). Pure functions only, so
 * this file is safe to import from both client and server code.
 *
 * Posts are written in a small, safe Markdown subset:
 *   ## Heading / ### Subheading
 *   paragraphs, - bullet lists, 1. numbered lists, > quotes
 *   **bold**, *italic*, [link text](https://…)
 * A section whose heading starts with "Try this" is shown as a highlighted
 * "Try this at home" box on the site.
 *
 * Raw HTML is never rendered — everything becomes React text nodes.
 */

export const CATEGORIES = [
  { id: "self-care", label: "Self-care", blurb: "Everyday rituals for sleep, stress and energy." },
  { id: "recipes", label: "Recipes", blurb: "Simple, seasonal food from the Ayurvedic kitchen." },
  { id: "gut-health", label: "Gut health", blurb: "Understanding digestion, Agni and how to look after it." },
];

export const DOSHAS = [
  { id: "vata", label: "Vata" },
  { id: "pitta", label: "Pitta" },
  { id: "kapha", label: "Kapha" },
];

export const POST_STATUSES = ["draft", "published"];

export function categoryLabel(id) {
  return CATEGORIES.find((c) => c.id === id)?.label || "Journal";
}

export function slugify(text = "") {
  return String(text)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function estimateReadMinutes(body = "") {
  const words = String(body).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/** Returns the 11-char YouTube video id from any common URL shape, or null. */
export function youtubeId(url = "") {
  if (!url) return null;
  const m = String(url).match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return m ? m[1] : null;
}

// ---------------------------------------------------------------------------
// Markdown subset → blocks
// ---------------------------------------------------------------------------

/** Parse inline formatting into tokens: text, bold, italic, link. */
export function parseInline(text = "") {
  const tokens = [];
  const re = /(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|(\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\))/g;
  let last = 0;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) tokens.push({ type: "text", text: text.slice(last, m.index) });
    if (m[1]) tokens.push({ type: "bold", text: m[2] });
    else if (m[3]) tokens.push({ type: "italic", text: m[4] });
    else if (m[5]) tokens.push({ type: "link", text: m[6], href: m[7] });
    last = re.lastIndex;
  }
  if (last < text.length) tokens.push({ type: "text", text: text.slice(last) });
  return tokens;
}

export function parseMarkdown(body = "") {
  const lines = String(body).replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let para = [];
  let list = null;

  const flushPara = () => {
    if (para.length) blocks.push({ type: "p", text: para.join(" ").trim() });
    para = [];
  };
  const flushList = () => {
    if (list) blocks.push(list);
    list = null;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      // Blank lines end a paragraph, but not a list — AI tools often put a
      // blank line between bullet points ("loose" lists).
      flushPara();
      continue;
    }
    let m;
    if ((m = line.match(/^(#{2,4})\s+(.*)$/))) {
      flushPara();
      flushList();
      blocks.push({ type: m[1].length === 2 ? "h2" : "h3", text: m[2].replace(/#+$/, "").trim() });
    } else if ((m = line.match(/^#\s+(.*)$/))) {
      // A stray "# Title" from the AI — treat as a section heading.
      flushPara();
      flushList();
      blocks.push({ type: "h2", text: m[1].trim() });
    } else if ((m = line.match(/^[-*•]\s+(.*)$/))) {
      flushPara();
      if (!list || list.type !== "ul") {
        flushList();
        list = { type: "ul", items: [] };
      }
      list.items.push(m[1]);
    } else if ((m = line.match(/^\d+[.)]\s+(.*)$/))) {
      flushPara();
      if (!list || list.type !== "ol") {
        flushList();
        list = { type: "ol", items: [] };
      }
      list.items.push(m[1]);
    } else if ((m = line.match(/^>\s?(.*)$/))) {
      flushPara();
      flushList();
      blocks.push({ type: "quote", text: m[1] });
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();

  // Mark "Try this…" sections (heading + everything up to the next ## heading)
  // so the site can render them as one highlighted box.
  for (let i = 0; i < blocks.length; i++) {
    if (blocks[i].type === "h2" && /^try this/i.test(blocks[i].text)) {
      blocks[i].callout = true;
      for (let j = i + 1; j < blocks.length && blocks[j].type !== "h2"; j++) blocks[j].callout = true;
    }
  }
  return blocks;
}

/** Group blocks into sections for the table of contents (h2 only). */
export function headingsOf(body = "") {
  return parseMarkdown(body)
    .filter((b) => b.type === "h2")
    .map((b) => ({ text: b.text, id: slugify(b.text) }));
}

// ---------------------------------------------------------------------------
// Pasted AI output → post fields
// ---------------------------------------------------------------------------

const KEY_ALIASES = {
  title: "title",
  headline: "title",
  category: "category",
  excerpt: "excerpt",
  summary: "excerpt",
  description: "excerpt",
  doshas: "doshas",
  dosha: "doshas",
  "body type": "doshas",
  "body types": "doshas",
  youtube: "youtubeUrl",
  video: "youtubeUrl",
  "youtube url": "youtubeUrl",
  "read minutes": "readMinutes",
  "read time": "readMinutes",
  "reading time": "readMinutes",
  "reviewed by": "reviewedBy",
};

function matchCategory(value = "") {
  const v = value.toLowerCase();
  if (v.includes("recipe") || v.includes("food")) return "recipes";
  if (v.includes("gut") || v.includes("digest")) return "gut-health";
  if (v.includes("self") || v.includes("care") || v.includes("wellbeing")) return "self-care";
  return CATEGORIES.find((c) => c.id === v)?.id || "";
}

function matchDoshas(value = "") {
  const v = value.toLowerCase();
  if (/all|tridosh|every/.test(v)) return DOSHAS.map((d) => d.id);
  return DOSHAS.map((d) => d.id).filter((id) => v.includes(id));
}


// Undo the escaping chat tools add when copying Markdown: "\---\", "\#",
// "\*", and a "\" at the end of every line (a forced line break).
function cleanPasted(raw = "") {
  return String(raw)
    .replace(/\r\n?/g, "\n")
    .replace(/\u00a0/g, " ")
    .replace(/[ \t]*\\[ \t]*$/gm, "")
    .replace(/\\([\\`*_{}\[\]()#+\-.!>|~:])/g, "$1")
    .trim()
    .replace(/^```[a-z]*[ \t]*\n/i, "")
    .replace(/\n```\s*$/i, "")
    .trim();
}

// ChatGPT's copy button can squash the whole top section onto one line,
// often as a heading: "## title: … category: … excerpt: … doshas: …".
// Split any line that holds two or more known keys into one line per key.
const INLINE_KEY_RE =
  /(?:^|\s)(title|headline|category|excerpt|summary|description|doshas?|body[ _]types?|youtube(?:[ _]url)?|video|read[ _]minutes|read[ _]time|reading[ _]time|reviewed[ _]by)\s*:/gi;

function expandInlineKeys(lines) {
  const out = [];
  lines.forEach((line, idx) => {
    const clean = line.replace(/\*\*|__/g, "").replace(/^\s*(?:[-*•]|#{1,6})\s+/, "");
    const hits = idx < 40 ? [...clean.matchAll(INLINE_KEY_RE)] : [];
    if (hits.length < 2) {
      out.push(line);
      return;
    }
    hits.forEach((m, i) => {
      const start = m.index + (m[0].length - m[0].trimStart().length);
      const end = i + 1 < hits.length ? hits[i + 1].index : clean.length;
      out.push(clean.slice(start, end).trim());
    });
  });
  return out;
}

function keyOf(line = "") {
  const m = line
    .replace(/\*\*|__/g, "")
    .replace(/^\s*(?:[-*•]|#{1,6})\s+/, "")
    .match(/^\s*([A-Za-z _-]+?)\s*:/);
  return m ? KEY_ALIASES[m[1].toLowerCase().replace(/[_-]/g, " ").trim()] || null : null;
}

function isKeyLine(line) {
  return Boolean(keyOf(line));
}

// "youtube:" with nothing after it still belongs to the top section.
function isEmptyKeyLine(line) {
  return Boolean(keyOf(line)) && /:\s*$/.test(line);
}

/**
 * Parse text pasted from ChatGPT/Gemini (written using the Sahitam writing
 * guide) into post fields. Tolerates code fences, bold keys and extra blank
 * lines. Returns { fields, errors, warnings }.
 */
export function parsePastedPost(raw = "") {
  const text = cleanPasted(raw);

  const fields = {};
  let body = text;

  // Find the top section ("title:", "category:", …) wherever it is: with or
  // without --- lines, after a "Here's your post:" preface, with bold keys,
  // bullets or blank lines between keys. Separator lines (---, ***, ___, —)
  // around it are skipped. Everything after it is the article.
  let header = null;
  const lines = expandInlineKeys(text.split("\n"));
  const isSep = (l) => /^\s*[-—–_*=•]{3,}\s*$/.test(l);
  const scanTo = Math.min(lines.length, 40);
  const first = lines.slice(0, scanTo).findIndex(isKeyLine);
  if (first !== -1) {
    let end = first;
    while (
      end < lines.length &&
      (isKeyLine(lines[end]) || lines[end].trim() === "" || (isEmptyKeyLine(lines[end])))
    ) end++;
    // Trim trailing blank lines back into the body.
    while (end > first && lines[end - 1].trim() === "") end--;
    header = lines.slice(first, end).join("\n");
    let rest = lines.slice(end);
    while (rest.length && (rest[0].trim() === "" || isSep(rest[0]))) rest = rest.slice(1);
    body = rest.join("\n");
  }

  if (header !== null) {
    for (const line of header.split("\n")) {
      const m = line
        .replace(/\*\*|__/g, "")
        .replace(/^\s*(?:[-*•]|#{1,6})\s+/, "")
        .match(/^\s*([A-Za-z _-]+?)\s*:\s*(.*)$/);
      if (!m) continue;
      const key = KEY_ALIASES[m[1].toLowerCase().replace(/[_-]/g, " ").trim()];
      const value = m[2].trim().replace(/^["']|["']$/g, "");
      if (!key || !value) continue;
      if (key === "category") fields.category = matchCategory(value);
      else if (key === "doshas") fields.doshas = matchDoshas(value);
      else if (key === "readMinutes") fields.readMinutes = parseInt(value, 10) || undefined;
      else fields[key] = value;
    }
  }
  if (!fields.title) {
    // No title in a top section: use a leading "# Title" line.
    const t = body.trimStart().match(/^#\s+(.+)\n/);
    if (t) {
      fields.title = t[1].trim();
      body = body.trimStart().slice(t[0].length);
    }
  }

  fields.body = body.trim();
  if (!fields.readMinutes) fields.readMinutes = estimateReadMinutes(fields.body);

  const errors = [];
  const warnings = [];
  if (!fields.title) errors.push("No title found — add a 'title:' line in the top section.");
  if (!fields.body || fields.body.length < 200) errors.push("The article text looks too short or missing.");
  if (!fields.category) warnings.push("Category not recognised — pick one below.");
  if (!fields.excerpt) warnings.push("No short summary — add one below (shown on the blog list).");
  if (!/^##\s+try this/im.test(fields.body)) warnings.push("No '## Try this at home' section found.");
  if (fields.youtubeUrl && !youtubeId(fields.youtubeUrl)) warnings.push("The video link isn't a YouTube link — it won't be embedded.");

  return { fields, errors, warnings };
}
