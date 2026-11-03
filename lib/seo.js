// Central SEO config. `NEXT_PUBLIC_SITE_URL` should be set in the deploy
// environment (e.g. https://sahitamayurveda.com) — the fallback is only for
// local dev / preview builds.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sahitamayurveda.com";

export const SITE_NAME = "Sa-Hitam Ayurveda";

// Shared Open Graph / Twitter card image. TODO: replace with a purpose-built
// 1200×630 JPEG at public/og-image.jpg (keep it under ~300 KB) — this is a
// stand-in from the existing image set. Kept as an absolute URL so scrapers
// (which don't run JS or know the origin) always get a fetchable address.
export const OG_IMAGE = new URL(
  "/images/weekly-events.jpg",
  process.env.NEXT_PUBLIC_SITE_URL || "https://sahitamayurveda.com"
).toString();

// All crawlable, public routes — consumed by app/sitemap.js.
export const PUBLIC_ROUTES = [
  "/",
  "/clinic",
  "/retreat",
  "/treatments",
  "/corporate",
  "/quiz",
  "/blog",
];

/**
 * Build a complete per-page metadata object (title, description, canonical,
 * Open Graph, Twitter card). Pass the full `title` (used verbatim — the root
 * layout's title template is bypassed via `absolute`), a real `description`,
 * and the route `path` (used for the canonical + og:url).
 */
export function pageMetadata({ title, description, path = "/" }) {
  const url = new URL(path, SITE_URL).toString();

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url,
      title,
      description,
      images: [
        { url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}
