import { Resend } from "resend";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { adminDb, isAdminConfigured } from "@/lib/firebaseAdmin";
import { buildEmail } from "@/lib/emailTemplates";

const FROM_EMAIL = process.env.NOTIFICATION_FROM_EMAIL || "enquiry@sahitamayurveda.com";
const RECIPIENT_EMAIL = process.env.NOTIFICATION_RECIPIENT_EMAIL || "enquiry@sahitamayurveda.com";

/**
 * SH-YYYY-MM-DD-#### — sequence number is "how many dosha_quiz leads exist
 * from today already, plus one". Requires an Admin SDK client (bypasses the
 * client-side "create-only, no reads" Firestore rules).
 */
async function generateReferenceId(db) {
  const now = new Date();
  const dateStr = now.toISOString().slice(0, 10); // YYYY-MM-DD (UTC)
  const startOfDay = new Date(now);
  startOfDay.setUTCHours(0, 0, 0, 0);

  let count = 0;
  try {
    const snapshot = await db
      .collection("leads")
      .where("source", "==", "dosha_quiz")
      .where("createdAt", ">=", Timestamp.fromDate(startOfDay))
      .get();
    count = snapshot.size;
  } catch (error) {
    // Most likely cause the first time this runs: Firestore needs a
    // composite index for (source ==) + (createdAt >=) — the thrown error
    // includes a one-click link to create it. Until that index exists,
    // fall back to a time-based suffix so "Consult a Vaidya" still works;
    // sequence numbers just won't be a contiguous 0001, 0002... that day.
    console.warn(
      "generateReferenceId: count query failed (likely a missing Firestore composite index — see the error below for a create-it link), falling back to a time-based suffix.",
      error
    );
    const hh = String(now.getUTCHours()).padStart(2, "0");
    const mm = String(now.getUTCMinutes()).padStart(2, "0");
    const ss = String(now.getUTCSeconds()).padStart(2, "0");
    return `SH-${dateStr}-${hh}${mm}${ss}`;
  }

  const sequence = String(count + 1).padStart(4, "0");
  return `SH-${dateStr}-${sequence}`;
}

/**
 * POST /api/submit-dosha-result
 * Persists a completed Dosha-quiz assessment (full raw answers included) via
 * the Admin SDK and returns a short referenceId for the WhatsApp message —
 * separate from lib/firebase.js's submitLead(), which is what the quiz's
 * "Save your assessment" form still uses. A user who both saves the
 * assessment and clicks "Consult a Vaidya" will end up with two lead
 * documents; that's an accepted side effect of these being independent
 * flows, not a bug.
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, preferFemaleDoctor, rawAnswers, prakriti, mentalState, ama } = body;

    if (!prakriti?.dominant || !mentalState?.dominant || !ama?.level) {
      return Response.json({ success: false, error: "Missing assessment result." }, { status: 400 });
    }

    if (!isAdminConfigured || !adminDb) {
      // Mock fallback, mirroring lib/firebase.js's pattern, so local dev
      // without Admin SDK credentials (FIREBASE_ADMIN_PROJECT_ID /
      // FIREBASE_ADMIN_CLIENT_EMAIL / FIREBASE_ADMIN_PRIVATE_KEY) can still
      // exercise the WhatsApp flow end to end.
      const mockRef = `SH-${new Date().toISOString().slice(0, 10)}-MOCK`;
      console.info(
        "[Firebase Admin Mock] Dosha result not persisted (Admin SDK credentials not configured):",
        { name, phone, preferFemaleDoctor, prakriti, mentalState, ama }
      );
      return Response.json({ success: true, referenceId: mockRef, isMock: true });
    }

    const referenceId = await generateReferenceId(adminDb);

    const record = {
      name: name?.trim() || "Anonymous / WhatsApp Visitor",
      phone: phone?.trim() || "",
      preferFemaleDoctor: Boolean(preferFemaleDoctor),
      rawAnswers: rawAnswers || {},
      referenceId,
      prakriti: prakriti.dominant,
      prakritiConfidence: prakriti.confidence || null,
      mentalState: mentalState.dominant,
      amaLevel: ama.level,
      source: "dosha_quiz",
      createdAt: FieldValue.serverTimestamp(),
    };

    await adminDb.collection("leads").add(record);

    // Email notification, sent directly via Resend (this route is already
    // server-side, so there's no need to round-trip through
    // /api/send-notification). A failed send must not fail the request —
    // the lead is already saved and the referenceId is still needed for the
    // WhatsApp message.
    if (process.env.RESEND_API_KEY) {
      try {
        const email = buildEmail("dosha_quiz", record);
        const resend = new Resend(process.env.RESEND_API_KEY);
        const { error: resendError } = await resend.emails.send({
          from: FROM_EMAIL,
          to: RECIPIENT_EMAIL,
          subject: email.subject,
          text: email.text,
        });
        if (resendError) {
          console.error("Dosha result email failed:", resendError.message || resendError);
        }
      } catch (emailError) {
        console.error("Dosha result email failed:", emailError);
      }
    } else {
      console.warn("RESEND_API_KEY not set — skipping dosha result email notification.");
    }

    return Response.json({ success: true, referenceId });
  } catch (error) {
    console.error("Error submitting dosha result:", error);
    return Response.json(
      { success: false, error: error.message || "Failed to submit assessment. Please try again." },
      { status: 500 }
    );
  }
}
