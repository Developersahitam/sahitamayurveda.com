import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME, hasValidSession } from "@/lib/doctorLookupAuth";
import { adminDb, isAdminConfigured } from "@/lib/firebaseAdmin";
import { DEMO_MODE, demoRecords } from "@/lib/demoAssessments";
import {
  normaliseRecord,
  PATIENT_SOURCES,
  summariseRecord as summary,
  upcomingRegulars,
} from "@/lib/patientRecords";

const normalise = (doc) => normaliseRecord(doc.id, doc.data());

/**
 * POST /api/lookup-assessment — the only way a Dosha-quiz lead is ever read
 * back. Goes through the Admin SDK server-side on purpose: the client-side
 * Firestore rules on `leads` are locked to create-only, no reads, so this
 * can't be done with the public client SDK from /doctor-lookup directly.
 *
 * Body (one of):
 *   { id }        → full record for that Firestore document id
 *   { query }     → list of matching assessments (summaries). Matches the
 *                   END of the reference ID (e.g. "31" or "031" finds
 *                   SH-2026-10-26-0031), the end of the phone number, or part
 *                   of the name. An empty query returns the most recent ones.
 *   { referenceId } → legacy exact lookup (kept for old bookmarks/links).
 *
 * Patient footfall is low, so the list search scans the most recent
 * RECENT_SCAN_LIMIT leads in memory instead of needing Firestore composite
 * indexes. If volume grows, move to an indexed `refSuffix` field — see
 * HANDOVER.md → "Doctor dashboard".
 */
const RECENT_SCAN_LIMIT = 500;
const MAX_RESULTS = 25;

function matches(r, q) {
  const query = q.trim().toLowerCase();
  if (!query) return true;
  const digits = query.replace(/\D/g, "");
  const ref = (r.referenceId || "").toLowerCase();
  const phoneDigits = (r.phone || "").replace(/\D/g, "");
  if (ref && (ref === query || ref.endsWith(query))) return true;
  if (digits && digits === query && ref.replace(/\D/g, "").endsWith(digits)) return true;
  if (digits && digits.length >= 3 && phoneDigits.endsWith(digits)) return true;
  if (r.name && r.name.toLowerCase().includes(query)) return true;
  if (r.guardianName && r.guardianName.toLowerCase().includes(query)) return true;
  return false;
}

export async function POST(request) {
  try {
    const cookieStore = cookies();
    if (!hasValidSession(cookieStore.get(SESSION_COOKIE_NAME)?.value)) {
      return Response.json({ success: false, error: "Not authenticated." }, { status: 401 });
    }

    // Local demo (no Firebase keys, not production): serve sample patients.
    if (DEMO_MODE) {
      const body = await request.json();
      const records = demoRecords();
      if (body.id) {
        const record = records.find((r) => r.id === String(body.id));
        return Response.json({ success: true, demo: true, found: Boolean(record), record });
      }
      if (body.upcoming) {
        return Response.json({ success: true, demo: true, results: upcomingRegulars(records).map(summary) });
      }
      const results = records
        .filter((r) => matches(r, String(body.query || body.referenceId || "")))
        .slice(0, MAX_RESULTS)
        .map(summary);
      return Response.json({ success: true, demo: true, results });
    }

    if (!isAdminConfigured || !adminDb) {
      return Response.json(
        {
          success: false,
          error:
            "Lookup is not configured — the Firebase Admin keys (FIREBASE_ADMIN_*) are missing from .env.local / Vercel.",
        },
        { status: 503 }
      );
    }

    const body = await request.json();

    // Full record by document id
    if (body.id) {
      const doc = await adminDb.collection("leads").doc(String(body.id)).get();
      if (!doc.exists) return Response.json({ success: true, found: false });
      return Response.json({ success: true, found: true, record: normalise(doc) });
    }

    // Regular patients (any age of record) — everyone with a plan set.
    if (body.upcoming) {
      const snap = await adminDb.collection("leads").where("plan", ">", "").get();
      const records = snap.docs
        .filter((doc) => PATIENT_SOURCES.includes(doc.data().source))
        .map(normalise);
      return Response.json({ success: true, results: upcomingRegulars(records).map(summary) });
    }

    // Legacy exact reference-ID lookup
    if (body.referenceId && !body.query) {
      const snapshot = await adminDb
        .collection("leads")
        .where("referenceId", "==", String(body.referenceId).trim())
        .limit(1)
        .get();
      if (snapshot.empty) return Response.json({ success: true, found: false });
      return Response.json({ success: true, found: true, record: normalise(snapshot.docs[0]) });
    }

    // List search
    const snapshot = await adminDb
      .collection("leads")
      .orderBy("createdAt", "desc")
      .limit(RECENT_SCAN_LIMIT)
      .get();

    const query = String(body.query || "");
    const results = snapshot.docs
      .filter((doc) => PATIENT_SOURCES.includes(doc.data().source))
      .map(normalise)
      .filter((r) => matches(r, query))
      .slice(0, MAX_RESULTS)
      .map(summary);

    return Response.json({ success: true, results });
  } catch (error) {
    console.error("Error looking up assessment:", error);
    return Response.json(
      { success: false, error: error.message || "Lookup failed. Please try again." },
      { status: 500 }
    );
  }
}
