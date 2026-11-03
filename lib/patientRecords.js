/**
 * Patient records in the Firestore `leads` collection that the clinic
 * dashboard (Patients tab) works with:
 *   - source "dosha_quiz" — online Dosha assessments from the website
 *   - source "walk_in"    — patients registered at reception
 * Both share one shape so search, sharing and printing work the same way.
 */
export const PATIENT_SOURCES = ["dosha_quiz", "walk_in"];

// Fields reception/doctors may add or edit (with max lengths). Quiz answers
// and results are never editable.
export const EDITABLE_FIELDS = {
  name: 120,
  phone: 30,
  age: 3,
  gender: 20,
  visitType: 40,
  guardianName: 120,
  plan: 60,
  nextVisit: 10,
  doctorNotes: 4000,
  assignedDoctor: 80,
};

export const GENDERS = ["Female", "Male", "Other"];

// Regular / recurring patients the clinic follows up personally. Shown in the
// dashboard's "Upcoming" list by next-visit date (no automatic messaging).
export const PLANS = [
  "Swarna Bindu Prashana (monthly)",
  "Monthly therapy plan",
  "Regular follow-up",
];

// Why the patient is here — deliberately general so nothing personal is
// written at the front desk. Clinical details belong in the doctor's notes.
export const VISIT_TYPES = [
  "New consultation",
  "Follow-up",
  "Therapy session",
  "Swarna Bindu Prashana (children)",
  "Enquiry",
];

export function pickEditable(body = {}) {
  const out = {};
  for (const [field, maxLen] of Object.entries(EDITABLE_FIELDS)) {
    if (typeof body[field] === "string" || typeof body[field] === "number") {
      out[field] = String(body[field]).trim().slice(0, maxLen);
    }
  }
  if (out.age && !/^\d{1,3}$/.test(out.age)) out.age = "";
  if (out.gender && !GENDERS.includes(out.gender)) out.gender = "";
  if (out.visitType && !VISIT_TYPES.includes(out.visitType)) out.visitType = "";
  if (out.plan && !PLANS.includes(out.plan)) out.plan = "";
  if (out.nextVisit && !/^\d{4}-\d{2}-\d{2}$/.test(out.nextVisit)) out.nextVisit = "";
  if (out.plan === "") out.nextVisit = "";
  // Child patients: the parent/guardian is the contact (phone is theirs).
  if (typeof body.isChild === "boolean") out.isChild = body.isChild;
  if (out.isChild === false) out.guardianName = "";
  return out;
}

function toIso(value) {
  if (!value) return null;
  if (typeof value.toDate === "function") return value.toDate().toISOString();
  if (typeof value === "string") return value;
  return null;
}

// Two writers create Dosha-quiz leads: /api/submit-dosha-result ("Consult a
// Vaidya" — has referenceId, prakriti, rawAnswers) and lib/firebase.js
// submitLead ("Save your assessment" — has doshaResult, no referenceId).
// /api/walk-in creates reception records. Normalise all into one shape.
export function normaliseRecord(id, d) {
  const name = d.name && !/^anonymous/i.test(d.name) ? d.name : "";
  return {
    id,
    source: d.source || "dosha_quiz",
    referenceId: d.referenceId || null,
    name,
    phone: d.phone || "",
    age: d.age ? String(d.age) : "",
    gender: d.gender || "",
    visitType: d.visitType || "",
    isChild: Boolean(d.isChild),
    guardianName: d.guardianName || "",
    plan: d.plan || "",
    nextVisit: d.nextVisit || "",
    prakriti: d.prakriti || d.doshaResult || null,
    prakritiConfidence: d.prakritiConfidence || null,
    mentalState: d.mentalState || null,
    amaLevel: d.amaLevel || null,
    preferFemaleDoctor: Boolean(d.preferFemaleDoctor),
    rawAnswers: d.rawAnswers || {},
    doctorNotes: d.doctorNotes || "",
    assignedDoctor: d.assignedDoctor || "",
    detailsUpdatedAt: toIso(d.detailsUpdatedAt),
    createdAt: toIso(d.createdAt),
  };
}

export function summariseRecord(r) {
  return {
    id: r.id,
    source: r.source,
    referenceId: r.referenceId,
    name: r.name,
    phone: r.phone,
    prakriti: r.prakriti,
    visitType: r.visitType,
    isChild: r.isChild,
    guardianName: r.guardianName,
    plan: r.plan,
    nextVisit: r.nextVisit,
    createdAt: r.createdAt,
    hasAnswers: Object.keys(r.rawAnswers).length > 0,
  };
}

/** Patients on a plan, soonest next visit first (no date → end of list). */
export function upcomingRegulars(records) {
  return records
    .filter((r) => r.plan)
    .sort((a, b) => (a.nextVisit || "9999").localeCompare(b.nextVisit || "9999"));
}

/** Walk-in reference: SH-YYYY-MM-DD-W01, W02… (W = walk-in, per day). */
export function walkInReference(date, countToday) {
  return `SH-${date.toISOString().slice(0, 10)}-W${String(countToday + 1).padStart(2, "0")}`;
}
