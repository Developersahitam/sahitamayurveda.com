import { cookies } from "next/headers";
import { FieldValue } from "firebase-admin/firestore";
import { SESSION_COOKIE_NAME, hasValidSession } from "@/lib/doctorLookupAuth";
import { adminDb, isAdminConfigured } from "@/lib/firebaseAdmin";
import { DEMO_MODE, demoUpdate } from "@/lib/demoAssessments";
import { PATIENT_SOURCES, pickEditable } from "@/lib/patientRecords";

/**
 * POST /api/update-assessment — lets a signed-in doctor add or correct the
 * patient's details on a Dosha-quiz lead (many patients tap "Consult a
 * Vaidya" without filling in their name, so the record arrives anonymous).
 *
 * Body: { id, name?, phone?, age?, gender?, visitType?, doctorNotes?, assignedDoctor? }
 * Only these fields can be changed; quiz answers and results are never
 * editable from here.
 */

export async function POST(request) {
  try {
    const cookieStore = cookies();
    if (!hasValidSession(cookieStore.get(SESSION_COOKIE_NAME)?.value)) {
      return Response.json({ success: false, error: "Not authenticated." }, { status: 401 });
    }
    const body = await request.json();

    if (DEMO_MODE) {
      const update = pickEditable(body);
      if (!demoUpdate(String(body.id), update)) {
        return Response.json({ success: false, error: "Record not found." }, { status: 404 });
      }
      return Response.json({ success: true, demo: true });
    }

    if (!isAdminConfigured || !adminDb) {
      return Response.json(
        { success: false, error: "Lookup is not configured (Firebase Admin keys missing)." },
        { status: 503 }
      );
    }

    if (!body.id) {
      return Response.json({ success: false, error: "Missing record id." }, { status: 400 });
    }

    const update = pickEditable(body);
    if (Object.keys(update).length === 0) {
      return Response.json({ success: false, error: "Nothing to update." }, { status: 400 });
    }
    update.detailsUpdatedAt = FieldValue.serverTimestamp();
    update.detailsUpdatedBy = "doctor-lookup";

    const ref = adminDb.collection("leads").doc(String(body.id));
    const doc = await ref.get();
    if (!doc.exists || !PATIENT_SOURCES.includes(doc.data().source)) {
      return Response.json({ success: false, error: "Record not found." }, { status: 404 });
    }

    await ref.update(update);
    return Response.json({ success: true });
  } catch (error) {
    console.error("Error updating assessment:", error);
    return Response.json(
      { success: false, error: error.message || "Could not save. Please try again." },
      { status: 500 }
    );
  }
}
