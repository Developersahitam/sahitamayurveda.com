/**
 * SAMPLE PATIENTS for the dashboard's Patients tab (local demo only).
 *
 * Used ONLY when the Firebase Admin keys are missing AND the site is not a
 * production build (i.e. `npm run dev` on a laptop), so the lookup can be
 * demonstrated to the client before Firebase is connected. It is never used on
 * the live site — there, missing keys show the "not configured" message.
 * Set DASHBOARD_DEMO=0 in .env.local to switch it off locally, or
 * DASHBOARD_DEMO=1 to force it on (e.g. a Vercel preview for a client demo).
 *
 * Names and numbers are fictional. Answers are real quiz option ids and the
 * results were computed with the quiz's own scoring, so everything matches.
 */
import { isAdminConfigured } from "@/lib/firebaseAdmin";
import { normaliseRecord, walkInReference } from "@/lib/patientRecords";

// DASHBOARD_DEMO=1 forces the samples on even if Firebase keys are set (used
// ONLY for the client-demo preview on Vercel). Never set it on production.
export const DEMO_MODE =
  process.env.DASHBOARD_DEMO === "1" ||
  (!isAdminConfigured &&
    process.env.NODE_ENV !== "production" &&
    process.env.DASHBOARD_DEMO !== "0");

function daysAgo(days, hour = 10) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, 15, 0, 0);
  return d.toISOString();
}

function ref(days, seq) {
  return `SH-${daysAgo(days).slice(0, 10)}-${String(seq).padStart(4, "0")}`;
}

const SEED = [
  {
    id: "demo-1",
    referenceId: ref(0, 31),
    name: "Meera Kulkarni",
    phone: "+91 98450 11234",
    prakriti: "Vata",
    prakritiConfidence: "High",
    mentalState: "Rajas",
    amaLevel: "Mild",
    preferFemaleDoctor: true,
    rawAnswers: { q1: "A", q2: "A", q3: "A", q4: "A", q5: "A", q6: "B", q7: "A", q8: "B", q9: "B", q10: "A", q11: "B", q12: "B", q13: "A", q14: "B", q15: "A", q16: "B" },
    plan: "Monthly therapy plan",
    nextVisit: daysAgo(-3).slice(0, 10),
    createdAt: daysAgo(0, 11),
  },
  {
    id: "demo-2",
    source: "walk_in",
    referenceId: `SH-${daysAgo(0).slice(0, 10)}-W02`,
    name: "Ananya Hegde",
    phone: "+91 99860 45213",
    age: "29",
    gender: "Female",
    visitType: "New consultation",
    assignedDoctor: "Dr. Poorna Hebbar",
    createdAt: daysAgo(0, 10),
  },
  {
    id: "demo-3",
    source: "walk_in",
    referenceId: `SH-${daysAgo(0).slice(0, 10)}-W01`,
    name: "Aarav",
    isChild: true,
    guardianName: "Kavya (mother)",
    phone: "+91 98450 12345",
    age: "4",
    gender: "Male",
    visitType: "Swarna Bindu Prashana (children)",
    plan: "Swarna Bindu Prashana (monthly)",
    nextVisit: daysAgo(-1).slice(0, 10),
    createdAt: daysAgo(0, 9),
  },
  {
    id: "demo-4",
    source: "walk_in",
    referenceId: `SH-${daysAgo(12).slice(0, 10)}-W03`,
    name: "Ravi Shankar",
    phone: "+91 90080 77421",
    age: "46",
    gender: "Male",
    visitType: "Follow-up",
    plan: "Regular follow-up",
    nextVisit: daysAgo(2).slice(0, 10),
    assignedDoctor: "Dr. Jishnu Sujit",
    doctorNotes: "Back pain — reviewing progress every two weeks.",
    createdAt: daysAgo(12, 17),
  },
  {
    id: "demo-5",
    source: "walk_in",
    referenceId: `SH-${daysAgo(20).slice(0, 10)}-W02`,
    name: "Lakshmi Narayan",
    phone: "+91 97399 20871",
    age: "61",
    gender: "Female",
    visitType: "Therapy session",
    plan: "Monthly therapy plan",
    nextVisit: daysAgo(-12).slice(0, 10),
    assignedDoctor: "Dr. Poorna Hebbar",
    createdAt: daysAgo(20, 11),
  },
];

function store() {
  if (!globalThis.__sahitamDemoLeads) {
    globalThis.__sahitamDemoLeads = new Map(SEED.map((r) => [r.id, { ...r }]));
  }
  return globalThis.__sahitamDemoLeads;
}

/** Full records, newest first, in the same shape the lookup API returns. */
export function demoRecords() {
  return [...store().entries()]
    .map(([id, r]) => normaliseRecord(id, r))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function demoCreateWalkIn(fields) {
  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const countToday = [...store().values()].filter(
    (r) => r.source === "walk_in" && String(r.createdAt).slice(0, 10) === today
  ).length;
  const id = `demo-walkin-${Date.now()}`;
  store().set(id, {
    ...fields,
    source: "walk_in",
    referenceId: walkInReference(now, countToday),
    createdAt: now.toISOString(),
  });
  return normaliseRecord(id, store().get(id));
}

export function demoUpdate(id, update) {
  const rec = store().get(id);
  if (!rec) return false;
  store().set(id, { ...rec, ...update, detailsUpdatedAt: new Date().toISOString() });
  return true;
}
