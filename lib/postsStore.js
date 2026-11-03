import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { adminDb, isAdminConfigured } from "@/lib/firebaseAdmin";
import { SEED_POSTS } from "@/lib/blogSeed";
import { DEFAULT_STYLE_GUIDE } from "@/lib/blogStyleGuide";
import { CATEGORIES, DOSHAS, estimateReadMinutes, slugify } from "@/lib/blogFormat";

/**
 * Storage for blog posts + the writing guide.
 *
 * Production: Firestore via the Admin SDK (`posts`, `settings/blogStyleGuide`).
 * Local preview (no FIREBASE_ADMIN_* keys): an in-memory store seeded with the
 * sample posts, so the dashboard and blog can be tried end to end. Nothing is
 * saved permanently in preview mode — the dashboard shows a banner saying so.
 */
// DASHBOARD_DEMO=1 (client-demo preview only) keeps posts in memory with the
// sample articles, even if Firebase keys are set. Never set it on production.
export const PREVIEW_MODE =
  process.env.DASHBOARD_DEMO === "1" || !isAdminConfigured || !adminDb;
const POSTS = "posts";
const GUIDE_DOC = ["settings", "blogStyleGuide"];

function memory() {
  if (!globalThis.__sahitamPreviewStore) {
    globalThis.__sahitamPreviewStore = {
      posts: new Map(
        SEED_POSTS.map((p) => [
          p.id,
          { ...p, status: "published", createdAt: p.publishAt, updatedAt: p.publishAt },
        ])
      ),
      guide: null,
    };
  }
  return globalThis.__sahitamPreviewStore;
}

function toIso(v) {
  if (!v) return null;
  if (typeof v.toDate === "function") return v.toDate().toISOString();
  if (v instanceof Date) return v.toISOString();
  return String(v);
}

function normalise(id, d) {
  return {
    id,
    slug: d.slug || id,
    title: d.title || "",
    category: d.category || "",
    excerpt: d.excerpt || "",
    body: d.body || "",
    doshas: Array.isArray(d.doshas) ? d.doshas : [],
    coverImage: d.coverImage || "",
    youtubeUrl: d.youtubeUrl || "",
    readMinutes: d.readMinutes || estimateReadMinutes(d.body || ""),
    reviewedBy: d.reviewedBy || "",
    status: d.status === "published" ? "published" : "draft",
    publishAt: toIso(d.publishAt),
    createdAt: toIso(d.createdAt),
    updatedAt: toIso(d.updatedAt),
    sample: Boolean(d.sample),
  };
}

export async function listAllPosts() {
  if (PREVIEW_MODE) {
    return [...memory().posts.entries()].map(([id, d]) => normalise(id, d));
  }
  const snap = await adminDb.collection(POSTS).get();
  return snap.docs.map((doc) => normalise(doc.id, doc.data()));
}

/** Validates + cleans a post coming from the dashboard. Returns { post, error }. */
export function cleanPost(input = {}) {
  const title = String(input.title || "").trim().slice(0, 140);
  if (!title) return { error: "Add a title." };
  const body = String(input.body || "").trim();
  if (body.length < 50) return { error: "The article text is too short." };
  const category = CATEGORIES.some((c) => c.id === input.category) ? input.category : "";
  if (!category) return { error: "Choose a category." };

  const status = input.status === "published" ? "published" : "draft";
  let publishAt = null;
  if (status === "published") {
    const d = input.publishAt ? new Date(input.publishAt) : new Date();
    if (isNaN(d.getTime())) return { error: "The publish date isn't valid." };
    publishAt = d;
  }

  return {
    post: {
      title,
      slug: slugify(input.slug || title) || `post-${Date.now()}`,
      category,
      excerpt: String(input.excerpt || "").trim().slice(0, 300),
      body: body.slice(0, 60000),
      doshas: (Array.isArray(input.doshas) ? input.doshas : []).filter((d) =>
        DOSHAS.some((x) => x.id === d)
      ),
      coverImage: String(input.coverImage || "").trim().slice(0, 2_000_000),
      youtubeUrl: String(input.youtubeUrl || "").trim().slice(0, 300),
      readMinutes: Number(input.readMinutes) > 0 ? Math.min(60, Number(input.readMinutes)) : estimateReadMinutes(body),
      reviewedBy: String(input.reviewedBy || "").trim().slice(0, 80),
      status,
      publishAt,
    },
  };
}

async function slugTaken(slug, exceptId) {
  const all = await listAllPosts();
  return all.some((p) => p.slug === slug && p.id !== exceptId);
}

export async function savePost(id, post) {
  // Keep slugs unique so every article has its own URL.
  let slug = post.slug;
  for (let n = 2; await slugTaken(slug, id); n++) slug = `${post.slug}-${n}`;
  const data = { ...post, slug };

  if (PREVIEW_MODE) {
    const store = memory().posts;
    const newId = id || `preview-${Date.now()}`;
    const prev = store.get(newId) || {};
    const now = new Date().toISOString();
    store.set(newId, {
      ...prev,
      ...data,
      publishAt: data.publishAt ? data.publishAt.toISOString() : null,
      createdAt: prev.createdAt || now,
      updatedAt: now,
    });
    return normalise(newId, store.get(newId));
  }

  const payload = {
    ...data,
    publishAt: data.publishAt ? Timestamp.fromDate(data.publishAt) : null,
    updatedAt: FieldValue.serverTimestamp(),
  };
  let ref;
  if (id) {
    ref = adminDb.collection(POSTS).doc(id);
    await ref.set(payload, { merge: true });
  } else {
    ref = await adminDb.collection(POSTS).add({ ...payload, createdAt: FieldValue.serverTimestamp() });
  }
  const doc = await ref.get();
  return normalise(doc.id, doc.data());
}

export async function deletePost(id) {
  if (PREVIEW_MODE) {
    memory().posts.delete(id);
    return;
  }
  await adminDb.collection(POSTS).doc(id).delete();
}

export async function getStyleGuide() {
  if (PREVIEW_MODE) {
    return { text: memory().guide || DEFAULT_STYLE_GUIDE, isDefault: !memory().guide };
  }
  const doc = await adminDb.collection(GUIDE_DOC[0]).doc(GUIDE_DOC[1]).get();
  const text = doc.exists ? doc.data().text : "";
  return { text: text || DEFAULT_STYLE_GUIDE, isDefault: !text };
}

export async function saveStyleGuide(text) {
  const clean = String(text || "").trim().slice(0, 20000);
  if (PREVIEW_MODE) {
    memory().guide = clean || null;
    return;
  }
  await adminDb
    .collection(GUIDE_DOC[0])
    .doc(GUIDE_DOC[1])
    .set({ text: clean, updatedAt: FieldValue.serverTimestamp() });
}
