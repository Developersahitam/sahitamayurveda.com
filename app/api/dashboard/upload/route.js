import crypto from "crypto";
import { getApps } from "firebase-admin/app";
import { getStorage } from "firebase-admin/storage";
import { requireDashboardSession } from "@/lib/dashboardAuth";
import { isAdminConfigured } from "@/lib/firebaseAdmin";

/**
 * POST multipart/form-data { file } — uploads a blog cover image to Firebase
 * Storage and returns a public download URL.
 *
 * Bucket: FIREBASE_ADMIN_STORAGE_BUCKET, falling back to
 * NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET (e.g. "your-project.appspot.com").
 * In local preview mode (no Admin keys) the image is returned as a data URL so
 * the editor still works; it is not stored anywhere.
 */
const MAX_BYTES = 5 * 1024 * 1024;
const TYPES = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export async function POST(request) {
  const denied = requireDashboardSession();
  if (denied) return denied;

  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!file || typeof file === "string") {
      return Response.json({ success: false, error: "No image received." }, { status: 400 });
    }
    const ext = TYPES[file.type];
    if (!ext) return Response.json({ success: false, error: "Use a JPG, PNG or WebP image." }, { status: 400 });
    if (file.size > MAX_BYTES) {
      return Response.json({ success: false, error: "Image is larger than 5 MB — please resize it." }, { status: 400 });
    }
    const buffer = Buffer.from(await file.arrayBuffer());

    const bucketName =
      process.env.FIREBASE_ADMIN_STORAGE_BUCKET || process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;

    if (!isAdminConfigured || !getApps().length || !bucketName) {
      // Preview mode — keep the image inline so the editor can be tried.
      return Response.json({
        success: true,
        url: `data:${file.type};base64,${buffer.toString("base64")}`,
        previewOnly: true,
      });
    }

    const token = crypto.randomUUID();
    const path = `blog/${new Date().toISOString().slice(0, 10)}-${crypto.randomBytes(4).toString("hex")}.${ext}`;
    const bucket = getStorage(getApps()[0]).bucket(bucketName);
    await bucket.file(path).save(buffer, {
      contentType: file.type,
      resumable: false,
      metadata: {
        cacheControl: "public, max-age=31536000",
        metadata: { firebaseStorageDownloadTokens: token },
      },
    });
    const url = `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodeURIComponent(path)}?alt=media&token=${token}`;
    return Response.json({ success: true, url });
  } catch (error) {
    console.error("Image upload failed:", error);
    return Response.json({ success: false, error: "Upload failed. Please try again." }, { status: 500 });
  }
}
