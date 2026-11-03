/**
 * Builds a shareable Dosha-assessment report from a lookup record.
 *
 * This is the single integration point between this website and any external
 * patient-management tool (the clinic currently uses a separate, paid
 * per-patient system). Today the doctor exports by hand — Copy text / Print
 * to PDF / Download JSON — and attaches it to the patient in that tool.
 * Later, the same `buildReportJson()` output can be POSTed to that tool's
 * API or a webhook, or imported into a merged in-house dashboard, without
 * changing the shape. Bump REPORT_SCHEMA_VERSION if the shape changes.
 * See HANDOVER.md → "Integrations".
 */
export const REPORT_SCHEMA_VERSION = "1.0";

function sortedAnswerEntries(rawAnswers = {}) {
  return Object.entries(rawAnswers).sort((a, b) => {
    const numA = parseInt(a[0].replace(/\D/g, ""), 10);
    const numB = parseInt(b[0].replace(/\D/g, ""), 10);
    return numA - numB;
  });
}

/** Question + answer pairs with full text, in quiz order. */
export function buildQuestionAnswers(record, questionsById) {
  return sortedAnswerEntries(record.rawAnswers).map(([qId, optionId]) => {
    const q = questionsById[qId];
    const option = q?.options?.find((o) => o.id === optionId);
    return {
      questionId: qId,
      section: q?.section || null,
      question: q?.text || "(question no longer in quiz)",
      answerId: optionId,
      answer: option?.text || null,
    };
  });
}

function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

/** Structured report — for import into another system. */
export function buildReportJson(record, questionsById) {
  return {
    schema: "sahitam.dosha-assessment",
    schemaVersion: REPORT_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    source: "sahitamayurveda.com Dosha assessment",
    record: {
      id: record.id,
      type: record.source === "walk_in" ? "walk_in" : "online_assessment",
      referenceId: record.referenceId,
      submittedAt: record.createdAt,
    },
    patient: {
      name: record.name || null,
      phone: record.phone || null,
      age: record.age || null,
      gender: record.gender || null,
      visitType: record.visitType || null,
      plan: record.plan || null,
      nextVisit: record.nextVisit || null,
      isChild: Boolean(record.isChild),
      parentOrGuardian: record.isChild ? record.guardianName || null : null,
      preferFemaleDoctor: Boolean(record.preferFemaleDoctor),
    },
    results: {
      prakriti: record.prakriti || null,
      prakritiConfidence: record.prakritiConfidence || null,
      mentalState: record.mentalState || null,
      amaLevel: record.amaLevel || null,
    },
    clinic: {
      assignedDoctor: record.assignedDoctor || null,
      doctorNotes: record.doctorNotes || null,
    },
    answers: buildQuestionAnswers(record, questionsById),
  };
}

/** Plain-text report — paste into the notes field of any patient tool. */
export function buildReportText(record, questionsById) {
  const walkIn = record.source === "walk_in";
  const lines = [
    walkIn ? "SAHITAM AYURVEDA — PATIENT RECORD (WALK-IN)" : "SAHITAM AYURVEDA — DOSHA ASSESSMENT REPORT",
    "",
    `Patient: ${record.name || "Not given"}${record.isChild ? " (child)" : ""}`,
  ];
  if (record.isChild) lines.push(`Parent / guardian: ${record.guardianName || "Not given"}`);
  lines.push(`${record.isChild ? "Parent's phone" : "Phone"}: ${record.phone || "Not given"}`);
  if (record.age || record.gender) {
    lines.push(`Age / gender: ${[record.age && `${record.age} yrs`, record.gender].filter(Boolean).join(", ")}`);
  }
  if (record.visitType) lines.push(`Visit type: ${record.visitType}`);
  if (record.plan) {
    lines.push(`Regular plan: ${record.plan}${record.nextVisit ? ` · next visit ${record.nextVisit}` : ""}`);
  }
  lines.push(
    `Reference ID: ${record.referenceId || "—"}`,
    `${walkIn ? "Registered" : "Submitted"}: ${formatDate(record.createdAt)}`,
    ""
  );
  if (!walkIn || record.prakriti) lines.push(
    `Prakriti (constitution): ${record.prakriti || "—"}${
      record.prakritiConfidence ? ` (${record.prakritiConfidence})` : ""
    }`,
    `Current mental state: ${record.mentalState || "—"}`,
    `Ama tendency: ${record.amaLevel || "—"}`,
    `Doctor preference: ${
      record.preferFemaleDoctor ? "Female Vaidya preferred" : "No preference stated"
    }`
  );
  if (record.assignedDoctor) lines.push(`Assigned doctor: ${record.assignedDoctor}`);
  if (record.doctorNotes) lines.push("", "Doctor notes:", record.doctorNotes);

  const qa = buildQuestionAnswers(record, questionsById);
  if (qa.length) {
    lines.push("", "ANSWERS");
    qa.forEach((item, i) => {
      lines.push(`${i + 1}. ${item.question}`);
      lines.push(`   → ${item.answer || item.answerId}`);
    });
  }
  if (!walkIn) lines.push("", "Self-reported online assessment — for clinical reference, not a diagnosis.");
  return lines.join("\n");
}

/** Safe file name for exports, e.g. "Sahitam-Assessment-SH-2026-10-26-0031". */
export function reportFileName(record) {
  const base = record.referenceId || record.id || "record";
  return `Sahitam-Assessment-${String(base).replace(/[^A-Za-z0-9-]/g, "")}`;
}
