import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME, hasValidSession } from "@/lib/doctorLookupAuth";
import { adminDb, isAdminConfigured } from "@/lib/firebaseAdmin";

/**
 * POST /api/lookup-assessment — the only way a Dosha-quiz lead is ever read
 * back. Goes through the Admin SDK server-side on purpose: the client-side
 * Firestore rules on `leads` are locked to create-only, no reads, so this
 * can't be done with the public client SDK from /doctor-lookup directly.
 */
export async function POST(request) {
  try {
    const cookieStore = cookies();
    if (!hasValidSession(cookieStore.get(SESSION_COOKIE_NAME)?.value)) {
      return Response.json({ success: false, error: "Not authenticated." }, { status: 401 });
    }

    if (!isAdminConfigured || !adminDb) {
      return Response.json(
        { success: false, error: "Lookup is not configured (Firebase Admin SDK credentials are missing)." },
        { status: 503 }
      );
    }

    const { referenceId } = await request.json();
    const trimmed = (referenceId || "").trim();
    if (!trimmed) {
      return Response.json({ success: false, error: "Enter a reference ID." }, { status: 400 });
    }

    const snapshot = await adminDb
      .collection("leads")
      .where("referenceId", "==", trimmed)
      .limit(1)
      .get();

    if (snapshot.empty) {
      return Response.json({ success: true, found: false });
    }

    const doc = snapshot.docs[0];
    const data = doc.data();

    return Response.json({
      success: true,
      found: true,
      record: {
        referenceId: data.referenceId,
        name: data.name,
        phone: data.phone,
        prakriti: data.prakriti,
        prakritiConfidence: data.prakritiConfidence,
        mentalState: data.mentalState,
        amaLevel: data.amaLevel,
        preferFemaleDoctor: Boolean(data.preferFemaleDoctor),
        rawAnswers: data.rawAnswers || {},
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : null,
      },
    });
  } catch (error) {
    console.error("Error looking up assessment:", error);
    return Response.json(
      { success: false, error: error.message || "Lookup failed. Please try again." },
      { status: 500 }
    );
  }
}
