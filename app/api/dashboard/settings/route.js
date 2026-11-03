import { requireDashboardSession } from "@/lib/dashboardAuth";
import { getStyleGuide, PREVIEW_MODE, saveStyleGuide } from "@/lib/postsStore";

// GET — the live blog writing guide (or the built-in default).
export async function GET() {
  const denied = requireDashboardSession();
  if (denied) return denied;
  try {
    const guide = await getStyleGuide();
    return Response.json({ success: true, ...guide, previewMode: PREVIEW_MODE });
  } catch (error) {
    console.error("Load guide failed:", error);
    return Response.json({ success: false, error: "Couldn't load the writing guide." }, { status: 500 });
  }
}

// POST — { text } saves the guide; an empty text resets to the default.
export async function POST(request) {
  const denied = requireDashboardSession();
  if (denied) return denied;
  try {
    const { text } = await request.json();
    await saveStyleGuide(text || "");
    const guide = await getStyleGuide();
    return Response.json({ success: true, ...guide });
  } catch (error) {
    console.error("Save guide failed:", error);
    return Response.json({ success: false, error: "Couldn't save the writing guide." }, { status: 500 });
  }
}
