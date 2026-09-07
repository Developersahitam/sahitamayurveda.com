import { SITE_URL, PUBLIC_ROUTES } from "@/lib/seo";

// Generated at /sitemap.xml by Next.js. Lists every public, indexable route.
export default function sitemap() {
  const lastModified = new Date();

  return PUBLIC_ROUTES.map((route) => ({
    url: new URL(route, SITE_URL).toString(),
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
