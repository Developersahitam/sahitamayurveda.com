import { cookies } from "next/headers";
import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { SESSION_COOKIE_NAME, hasValidSession } from "@/lib/doctorLookupAuth";
import { adminDb, isAdminConfigured } from "@/lib/firebaseAdmin";
import { DEMO_MODE, demoCreateWalkIn } from "@/lib/demoAssessments";
import { normaliseRecord, pickEditable, walkInReference } from "@/lib/patientRecords";

/**
 * POST /api/walk-in — reception registers a patient who came to the clinic
 * without doing the online assessment. Saved to `leads` with source
 * "walk_in" and a reference like SH-2026-11-03-W01, so it shows up in the
 * same Patients list/search as online assessments.
 *
 * Body: { name (required), phone?, age?, gender?, visitType?, assignedDoctor?, doctorNotes? }
 */
export async function POST(request) {
  try {
    if (!hasValidSession(cookies().get(SESSION_COOKIE_NAME)?.value)) {
      return Response.json({ success: false, error: "Please sign in again." }, { status: 401 });
    }

    const fields = pickEditable(await request.json());
    if (!fields.name) {
      return Response.json({ success: false, error: "Add the patient's name." }, { status: 400 });
    }

    if (DEMO_MODE) {
      return Response.json({ success: true, record: demoCreateWalkIn(fields) });
    }
    if (!isAdminConfigured || !adminDb) {
      return Response.json(
        { success: false, error: "Not configured — the Firebase Admin keys are missing." },
        { status: 503 }
      );
    }

    // Per-day W-number. Single-field query on createdAt (no composite index
    // needed); low daily volume, so counting in memory is fine.
    const now = new Date();
    const startOfDay = new Date(now);
    startOfDay.setUTCHours(0, 0, 0, 0);
    const today = await adminDb
      .collection("leads")
      .where("createdAt", ">=", Timestamp.fromDate(startOfDay))
      .get();
    const countToday = today.docs.filter((d) => d.data().source === "walk_in").length;

    const ref = await adminDb.collection("leads").add({
      ...fields,
      source: "walk_in",
      referenceId: walkInReference(now, countToday),
      createdBy: "reception",
      createdAt: FieldValue.serverTimestamp(),
    });
    const doc = await ref.get();
    return Response.json({ success: true, record: normaliseRecord(doc.id, doc.data()) });
  } catch (error) {
    console.error("Walk-in registration failed:", error);
    return Response.json(
      { success: false, error: error.message || "Couldn't save. Please try again." },
      { status: 500 }
    );
  }
}
