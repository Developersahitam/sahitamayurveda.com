import { requireDashboardSession } from "@/lib/dashboardAuth";
import { cleanPost, deletePost, listAllPosts, PREVIEW_MODE, savePost } from "@/lib/postsStore";

// GET — every post (drafts, scheduled and live) for the dashboard list.
export async function GET() {
  const denied = requireDashboardSession();
  if (denied) return denied;
  try {
    const posts = (await listAllPosts()).sort(
      (a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0)
    );
    return Response.json({ success: true, posts, previewMode: PREVIEW_MODE });
  } catch (error) {
    console.error("List posts failed:", error);
    return Response.json({ success: false, error: "Couldn't load posts." }, { status: 500 });
  }
}

// POST — { action: "save", id?, post } or { action: "delete", id }
export async function POST(request) {
  const denied = requireDashboardSession();
  if (denied) return denied;
  try {
    const body = await request.json();

    if (body.action === "delete") {
      if (!body.id) return Response.json({ success: false, error: "Missing post id." }, { status: 400 });
      await deletePost(String(body.id));
      return Response.json({ success: true });
    }

    const { post, error } = cleanPost(body.post);
    if (error) return Response.json({ success: false, error }, { status: 400 });
    const saved = await savePost(body.id ? String(body.id) : null, post);
    return Response.json({ success: true, post: saved, previewMode: PREVIEW_MODE });
  } catch (error) {
    console.error("Save post failed:", error);
    return Response.json({ success: false, error: error.message || "Couldn't save the post." }, { status: 500 });
  }
}
