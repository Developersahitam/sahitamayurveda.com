import { listAllPosts } from "@/lib/postsStore";

/**
 * Server-side blog data access (Firestore `posts` collection via Admin SDK).
 *
 * A post is public when status === "published" AND publishAt <= now — so a
 * "scheduled" post is simply a published post with a future publishAt; it
 * appears automatically once its time passes (blog pages render per request).
 *
 * Firestore document shape (collection `posts`):
 *   slug, title, category ('self-care'|'recipes'|'gut-health'), excerpt,
 *   body (Markdown subset, see lib/blogFormat.js), doshas ['vata'|'pitta'|'kapha'],
 *   coverImage (URL), youtubeUrl, readMinutes, reviewedBy,
 *   status ('draft'|'published'), publishAt, createdAt, updatedAt
 */


function isLive(post, now = Date.now()) {
  return post.status === "published" && post.publishAt && new Date(post.publishAt).getTime() <= now;
}

async function allPublished() {
  // listAllPosts() reads Firestore, or the in-memory preview store (seeded
  // with sample posts) when Firebase Admin keys aren't configured locally.
  return (await listAllPosts()).filter((p) => p.status === "published");
}

/** Live posts, newest first. Optional filters: category id, dosha id. */
export async function getPublishedPosts({ category, dosha } = {}) {
  try {
    const now = Date.now();
    return (await allPublished())
      .filter((p) => isLive(p, now))
      .filter((p) => !category || p.category === category)
      .filter((p) => !dosha || p.doshas.includes(dosha))
      .sort((a, b) => new Date(b.publishAt) - new Date(a.publishAt));
  } catch (error) {
    console.error("getPublishedPosts failed:", error);
    return [];
  }
}

export async function getPostBySlug(slug) {
  const posts = await getPublishedPosts();
  return posts.find((p) => p.slug === slug) || null;
}

/** Up to `limit` other live posts — same category first, then shared doshas. */
export async function getRelatedPosts(post, limit = 3) {
  const others = (await getPublishedPosts()).filter((p) => p.id !== post.id);
  const score = (p) =>
    (p.category === post.category ? 2 : 0) + p.doshas.filter((d) => post.doshas.includes(d)).length;
  return others.sort((a, b) => score(b) - score(a)).slice(0, limit);
}
