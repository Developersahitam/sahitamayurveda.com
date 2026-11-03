"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ChevronLeft,
  CalendarClock,
  ChevronRight,
  Copy,
  MessageCircle,
  Phone,
  Download,
  Printer,
  Search,
  Share2,
  UserPlus,
  UserRound,
} from "lucide-react";
import { questionBank } from "@/components/DoshaQuizSection";
import {
  buildQuestionAnswers,
  buildReportJson,
  buildReportText,
  reportFileName,
} from "@/lib/assessmentReport";
import {
  api,
  Badge,
  Button,
  Card,
  cx,
  formatDateTime,
  inputCls,
  Label,
  Notice,
  PageHeader,
  SegmentedTabs,
  textareaCls,
} from "@/components/dashboard/ui";
import { GENDERS, PLANS, VISIT_TYPES } from "@/lib/patientRecords";

// ---------------------------------------------------------------------------
// Regular patients — due dates, call / WhatsApp links
// ---------------------------------------------------------------------------

function todayIso() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function daysUntil(dateStr) {
  if (!dateStr) return null;
  const a = new Date(`${todayIso()}T00:00:00`);
  const b = new Date(`${dateStr}T00:00:00`);
  return Math.round((b - a) / 86400000);
}

function formatVisitDate(dateStr) {
  if (!dateStr) return "";
  return new Date(`${dateStr}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function DueBadge({ date }) {
  const d = daysUntil(date);
  if (d === null) return <Badge tone="neutral">No date set</Badge>;
  if (d < 0) return <Badge tone="warn">Overdue {-d}d</Badge>;
  if (d === 0) return <Badge tone="scheduled">Today</Badge>;
  if (d === 1) return <Badge tone="scheduled">Tomorrow</Badge>;
  if (d <= 7) return <Badge tone="scheduled">In {d} days</Badge>;
  return <Badge tone="neutral">{formatVisitDate(date)}</Badge>;
}

// Indian numbers without a country code get +91 for tel: / wa.me.
function phoneDigits(phone = "") {
  const d = phone.replace(/\D/g, "");
  if (d.length === 10) return `91${d}`;
  if (d.length === 11 && d.startsWith("0")) return `91${d.slice(1)}`;
  return d;
}

// What the visit is called in a reminder ("your next therapy session…").
const PLAN_VISIT = {
  "Swarna Bindu Prashana (monthly)": "Swarna Bindu Prashana",
  "Monthly therapy plan": "therapy session",
  "Regular follow-up": "follow-up visit",
};

function reminderMessage(r) {
  const first = (n) => (n || "").trim().split(/\s+/)[0] || "there";
  const who = r.isChild ? first(r.guardianName) : first(r.name);
  const whose = r.isChild ? `${first(r.name)}'s` : "Your";
  const what = PLAN_VISIT[r.plan] || "visit";
  const when = r.nextVisit ? ` is due on ${formatVisitDate(r.nextVisit)}` : " is coming up";
  return `Hello ${who}, this is Sahitam Ayurveda. ${whose} next ${what}${when}. Shall we book a convenient time for you?`;
}

function ContactLinks({ r, size = "sm" }) {
  const digits = phoneDigits(r.phone);
  if (!digits) return <span className="text-[12px] text-[#A13A1C]">No phone</span>;
  const cls =
    "inline-flex items-center gap-1.5 rounded-md border border-[#DDD6CA] bg-white text-[#1C1714] hover:bg-[#F6F3EE] font-medium " +
    (size === "sm" ? "h-8 px-2.5 text-[13px]" : "h-10 px-4 text-sm");
  return (
    <div className="flex gap-2">
      <a href={`tel:+${digits}`} className={cls} onClick={(e) => e.stopPropagation()}>
        <Phone className="w-3.5 h-3.5" aria-hidden="true" /> Call
      </a>
      <a
        href={`https://wa.me/${digits}?text=${encodeURIComponent(reminderMessage(r))}`}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
        onClick={(e) => e.stopPropagation()}
      >
        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" /> WhatsApp
      </a>
    </div>
  );
}

function UpcomingRow({ r, active, onSelect }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(r.id)}
      onKeyDown={(e) => (e.key === "Enter" ? onSelect(r.id) : null)}
      className={cx(
        "px-4 py-3 border-b border-[#EEE9E0] last:border-b-0 cursor-pointer transition-colors",
        active ? "bg-[#F3F6F1]" : "hover:bg-[#FAF8F4]"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-sans text-sm font-medium text-[#1C1714] truncate">
            {r.name || "Name not given"}
            {r.isChild && <span className="font-normal text-[#8A8178]"> · child</span>}
          </p>
          <p className="font-sans text-[12.5px] text-[#8A8178] mt-0.5 truncate">{r.plan}</p>
        </div>
        <DueBadge date={r.nextVisit} />
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2">
        <span className="font-sans text-[12.5px] text-[#6E655C]">
          {r.nextVisit ? formatVisitDate(r.nextVisit) : "Set a next-visit date"}
        </span>
        <ContactLinks r={r} />
      </div>
    </div>
  );
}

// Question/option text comes straight from the quiz's own questionBank so it
// stays in sync. Ids that no longer exist fall back to the raw id / letter.
const questionsById = Object.fromEntries(questionBank.map((q) => [q.id, q]));

// Doctors a record can be assigned to. Keep in sync with DoctorsSection.js.
export const DOCTORS = ["Dr. Poorna Hebbar", "Dr. Jishnu Sujit"];

// "SH-2026-10-26-0031" → ["SH-2026-10-26-", "0031"] (walk-ins: "…-W01") so
// the last digits — what doctors actually search by — stand out.
function splitRef(ref) {
  if (!ref) return ["", ""];
  const m = ref.match(/^(.*?)(W?\d{2,4})$/);
  return m ? [m[1], m[2]] : [ref, ""];
}

// ---------------------------------------------------------------------------
// List
// ---------------------------------------------------------------------------

function ResultRow({ r, active, onSelect }) {
  const [prefix, last] = splitRef(r.referenceId);
  return (
    <button
      type="button"
      onClick={() => onSelect(r.id)}
      className={cx(
        "w-full text-left px-4 py-3 flex items-center gap-3 border-b border-[#EEE9E0] last:border-b-0 transition-colors focus:outline-none focus-visible:bg-[#F6F3EE]",
        active ? "bg-[#F3F6F1]" : "hover:bg-[#FAF8F4]"
      )}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-sans text-sm text-[#1C1714] truncate">
            {r.name ? <span className="font-medium">{r.name}</span> : <span className="text-[#A13A1C]">Name not given</span>}
          </p>
          {r.source === "walk_in" ? (
            <>
              <Badge tone="scheduled">Walk-in</Badge>
              {r.isChild && <Badge tone="neutral">Child</Badge>}
              {r.visitType && <span className="text-[12px] text-[#8A8178] shrink-0 hidden sm:inline">{r.visitType}</span>}
            </>
          ) : (
            r.prakriti && <span className="text-[12px] text-[#8A8178] shrink-0">· {r.prakriti}</span>
          )}
        </div>
        <p className="font-mono text-[12.5px] text-[#8A8178] mt-0.5 truncate">
          {r.referenceId ? (
            <>
              {prefix}
              <b className="text-[#1C1714] font-semibold">{last}</b>
            </>
          ) : (
            "No reference ID"
          )}
          {r.phone ? <span className="font-sans"> · {r.phone}</span> : null}
        </p>
      </div>
      <div className="flex flex-col items-end gap-1 shrink-0">
        <span className="text-[12px] text-[#8A8178]">{formatDateTime(r.createdAt).split(",")[0]}</span>
        <ChevronRight className="w-4 h-4 text-[#B5ADA2] md:hidden" aria-hidden="true" />
      </div>
    </button>
  );
}

// ---------------------------------------------------------------------------
// Record detail
// ---------------------------------------------------------------------------

function InfoRow({ label, children }) {
  return (
    <div className="flex justify-between gap-4 py-2.5 border-b border-[#EEE9E0] last:border-b-0">
      <dt className="font-sans text-[13px] text-[#6E655C]">{label}</dt>
      <dd className="font-sans text-sm text-[#1C1714] font-medium text-right">{children}</dd>
    </div>
  );
}

const emptyDetails = (r = {}) => ({
  name: r.name || "",
  phone: r.phone || "",
  age: r.age || "",
  gender: r.gender || "",
  visitType: r.visitType || "",
  isChild: Boolean(r.isChild),
  guardianName: r.guardianName || "",
  plan: r.plan || "",
  nextVisit: r.nextVisit || "",
  assignedDoctor: r.assignedDoctor || "",
  doctorNotes: r.doctorNotes || "",
});

/** The patient-detail inputs, shared by "Add walk-in" and "Patient details". */
function PatientFields({ form, set, idPrefix, autoFocus = false }) {
  const id = (k) => `${idPrefix}-${k}`;
  return (
    <div className="grid grid-cols-2 gap-3">
      <label className="col-span-2 flex items-center justify-between gap-3 rounded-md border border-[#E6E0D6] bg-[#FAF8F4] px-3 py-2.5 cursor-pointer">
        <span className="font-sans text-sm text-[#1C1714]">
          Visit is for a child
          <span className="block text-[12px] text-[#8A8178]">Add the parent or guardian as the contact</span>
        </span>
        <input
          type="checkbox"
          checked={form.isChild}
          onChange={set("isChild")}
          className="w-5 h-5 accent-olive shrink-0"
        />
      </label>
      <div className="col-span-2 sm:col-span-1">
        <Label htmlFor={id("name")}>{form.isChild ? "Child's name" : "Name"}</Label>
        <input id={id("name")} value={form.name} onChange={set("name")} autoFocus={autoFocus} autoComplete="off" className={inputCls} placeholder={form.isChild ? "Child's name" : "Patient name"} />
      </div>
      {form.isChild && (
        <div className="col-span-2 sm:col-span-1">
          <Label htmlFor={id("guardian")}>Parent / guardian name</Label>
          <input id={id("guardian")} value={form.guardianName} onChange={set("guardianName")} autoComplete="off" className={inputCls} placeholder="e.g. Kavya (mother)" />
        </div>
      )}
      <div className="col-span-2 sm:col-span-1">
        <Label htmlFor={id("phone")}>{form.isChild ? "Parent's phone" : "Phone"}</Label>
        <input id={id("phone")} type="tel" inputMode="tel" value={form.phone} onChange={set("phone")} autoComplete="off" className={inputCls} placeholder="+91 …" />
      </div>
      <div>
        <Label htmlFor={id("age")}>Age</Label>
        <input id={id("age")} inputMode="numeric" maxLength={3} value={form.age} onChange={set("age")} className={inputCls} placeholder="Years" />
      </div>
      <div>
        <Label htmlFor={id("gender")}>Gender</Label>
        <select id={id("gender")} value={form.gender} onChange={set("gender")} className={inputCls}>
          <option value="">—</option>
          {GENDERS.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>
      <div className="col-span-2">
        <Label htmlFor={id("visit")}>Visit type</Label>
        <select id={id("visit")} value={form.visitType} onChange={set("visitType")} className={inputCls}>
          <option value="">—</option>
          {VISIT_TYPES.map((v) => (
            <option key={v} value={v}>{v}</option>
          ))}
        </select>
      </div>
      <div className={form.plan ? "col-span-2 sm:col-span-1" : "col-span-2"}>
        <Label htmlFor={id("plan")} hint="shows in Upcoming">Regular plan</Label>
        <select id={id("plan")} value={form.plan} onChange={set("plan")} className={inputCls}>
          <option value="">None</option>
          {PLANS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
      {form.plan && (
        <div className="col-span-2 sm:col-span-1">
          <Label htmlFor={id("next")}>Next visit</Label>
          <input id={id("next")} type="date" value={form.nextVisit} onChange={set("nextVisit")} className={inputCls} />
        </div>
      )}
      <div className="col-span-2">
        <Label htmlFor={id("doctor")}>Assigned doctor</Label>
        <select id={id("doctor")} value={form.assignedDoctor} onChange={set("assignedDoctor")} className={inputCls}>
          <option value="">Not assigned</option>
          {DOCTORS.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>
      <div className="col-span-2">
        <Label htmlFor={id("notes")} hint="for doctors; included in shared reports">Notes</Label>
        <textarea id={id("notes")} rows={3} value={form.doctorNotes} onChange={set("doctorNotes")} className={textareaCls} />
      </div>
    </div>
  );
}

function useDetailsForm(initial) {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState(null);
  const set = (k) => (e) => {
    const v =
      k === "isChild"
        ? e.target.checked
        : k === "age"
        ? e.target.value.replace(/\D/g, "").slice(0, 3)
        : e.target.value;
    setForm((f) => ({ ...f, [k]: v }));
    setStatus(null);
  };
  return { form, setForm, set, status, setStatus };
}

function DetailsEditor({ record, onSaved }) {
  const { form, set, status, setStatus } = useDetailsForm(emptyDetails(record));
  const [saving, setSaving] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      await api("/api/update-assessment", { id: record.id, ...form });
      setStatus({ tone: "info", text: "Patient details saved." });
      onSaved({ ...record, ...form });
    } catch (err) {
      setStatus({ tone: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="print:hidden">
      <PatientFields form={form} set={set} idPrefix="pd" />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Button type="submit" variant="primary" disabled={saving}>
          {saving ? "Saving…" : "Save details"}
        </Button>
        {status && <Notice tone={status.tone} className="py-1.5">{status.text}</Notice>}
      </div>
    </form>
  );
}

function WalkInForm({ onCreated, onCancel }) {
  const { form, setForm, set, status, setStatus } = useDetailsForm(emptyDetails());
  const [saving, setSaving] = useState(false);

  const save = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setStatus({ tone: "error", text: "Add the patient's name." });
      return;
    }
    setSaving(true);
    setStatus(null);
    try {
      const body = await api("/api/walk-in", form);
      setForm(emptyDetails());
      onCreated(body.record);
    } catch (err) {
      setStatus({ tone: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={onCancel}
        className="md:hidden inline-flex items-center gap-1 text-sm text-[#4A423B] mb-3"
      >
        <ChevronLeft className="w-4 h-4" aria-hidden="true" /> All patients
      </button>
      <Card className="p-5 md:p-6">
        <h2 className="font-sans font-semibold text-xl text-[#1C1714]">Add walk-in patient</h2>
        <p className="font-sans text-[13px] text-[#6E655C] mt-1">
          For patients who come to the clinic without doing the online assessment. Only the name is required.
        </p>
        <form onSubmit={save} className="mt-5">
          <PatientFields form={form} set={set} idPrefix="wi" autoFocus />
          {status && <Notice tone={status.tone} className="mt-3">{status.text}</Notice>}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button type="submit" variant="primary" icon={UserPlus} disabled={saving}>
              {saving ? "Saving…" : "Add patient"}
            </Button>
            <Button onClick={onCancel}>Cancel</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}

function ShareActions({ record }) {
  const [note, setNote] = useState(null);
  const flash = (text) => {
    setNote(text);
    setTimeout(() => setNote(null), 2500);
  };

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(buildReportText(record, questionsById));
      flash("Report copied — paste it into the patient's record.");
    } catch {
      flash("Couldn't copy automatically — use Print / PDF instead.");
    }
  };
  const share = async () => {
    const text = buildReportText(record, questionsById);
    if (navigator.share) {
      try {
        await navigator.share({ title: reportFileName(record), text });
      } catch {
        /* cancelled */
      }
    } else copyText();
  };
  const downloadJson = () => {
    const blob = new Blob([JSON.stringify(buildReportJson(record, questionsById), null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${reportFileName(record)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="print:hidden">
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
        <Button size="sm" icon={Share2} onClick={share}>Share</Button>
        <Button size="sm" icon={Copy} onClick={copyText}>Copy text</Button>
        <Button size="sm" icon={Printer} onClick={() => window.print()}>Print / PDF</Button>
        <Button size="sm" icon={Download} onClick={downloadJson}>JSON</Button>
      </div>
      {note && <p role="status" className="font-sans text-[13px] text-olive mt-2">{note}</p>}
    </div>
  );
}

function Section({ title, description, children }) {
  return (
    <section className="py-5 border-t border-[#EEE9E0] first:border-t-0 first:pt-0">
      <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.06em] text-[#6E655C]">{title}</h3>
      {description && <p className="font-sans text-[13px] text-[#8A8178] mt-1">{description}</p>}
      <div className="mt-3">{children}</div>
    </section>
  );
}

function RecordDetail({ record, onBack, onUpdated }) {
  const qa = buildQuestionAnswers(record, questionsById);
  const walkIn = record.source === "walk_in";
  const ageGender = [record.age && `${record.age} yrs`, record.gender].filter(Boolean).join(", ");
  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="md:hidden inline-flex items-center gap-1 text-sm text-[#4A423B] mb-3 print:hidden"
      >
        <ChevronLeft className="w-4 h-4" aria-hidden="true" /> All patients
      </button>

      <Card className="p-5 md:p-6 print:border-0 print:p-0">
        <p className="hidden print:block font-sans font-semibold text-base mb-3">
          {walkIn ? "Sahitam Ayurveda — Patient Record" : "Sahitam Ayurveda — Dosha Assessment Report"}
        </p>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-sans font-semibold text-xl text-[#1C1714]">
              {record.name || <span className="text-[#A13A1C]">Name not given</span>}
            </h2>
            <p className="font-mono text-[13px] text-[#6E655C] mt-1 break-all">
              {record.referenceId || "Saved assessment"} · {formatDateTime(record.createdAt)}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {walkIn && <Badge tone="scheduled">Walk-in</Badge>}
            {record.isChild && <Badge tone="neutral">Child</Badge>}
            {record.plan && <Badge tone="live">Regular</Badge>}
            {record.assignedDoctor && <Badge tone="live">{record.assignedDoctor}</Badge>}
          </div>
        </div>

        <div className="mt-5">
          <Section title={walkIn ? "Visit" : "Results"}>
            <dl>
              {(record.visitType || walkIn) && <InfoRow label="Visit type">{record.visitType || "—"}</InfoRow>}
              {ageGender && <InfoRow label="Age / gender">{ageGender}</InfoRow>}
              {record.plan && <InfoRow label="Regular plan">{record.plan}</InfoRow>}
              {record.plan && (
                <InfoRow label="Next visit">
                  <span className="inline-flex items-center gap-2">
                    {record.nextVisit ? formatVisitDate(record.nextVisit) : "Not set"}
                    {record.nextVisit && <DueBadge date={record.nextVisit} />}
                  </span>
                </InfoRow>
              )}
              {record.isChild && <InfoRow label="Parent / guardian">{record.guardianName || "—"}</InfoRow>}
              <InfoRow label={record.isChild ? "Parent's phone" : "Phone"}>{record.phone || "—"}</InfoRow>
              {!walkIn && (
                <>
              <InfoRow label="Prakriti">
                {record.prakriti || "—"}
                {record.prakritiConfidence ? ` (${record.prakritiConfidence})` : ""}
              </InfoRow>
              <InfoRow label="Mental state">{record.mentalState || "—"}</InfoRow>
              <InfoRow label="Ama tendency">{record.amaLevel || "—"}</InfoRow>
              <InfoRow label="Doctor preference">
                {record.preferFemaleDoctor ? "Female Vaidya preferred" : "No preference"}
              </InfoRow>
                </>
              )}
            </dl>
            {record.doctorNotes && (
              <p className="hidden print:block mt-3 text-sm whitespace-pre-wrap">Notes: {record.doctorNotes}</p>
            )}
            {record.phone && (
              <div className="mt-3 print:hidden">
                <ContactLinks r={record} />
              </div>
            )}
          </Section>

          <Section title="Share report" description="Attach this record to the patient in your patient-management tool.">
            <ShareActions record={record} />
          </Section>

          <Section title="Patient details" description={walkIn ? "Update details at any time." : "Add or correct details after speaking to the patient. Quiz answers can't be changed."}>
            <DetailsEditor key={record.id} record={record} onSaved={onUpdated} />
          </Section>

          <Section title={walkIn && qa.length === 0 ? "Dosha assessment" : `Answers (${qa.length})`}>
            {qa.length === 0 ? (
              <p className="font-sans text-sm text-[#8A8178]">
                {walkIn ? (
                  <>
                    No online assessment yet. The patient can take it on their phone at{" "}
                    <a href="/quiz" target="_blank" rel="noopener noreferrer" className="text-olive underline underline-offset-2">
                      sahitamayurveda.com/quiz
                    </a>
                    .
                  </>
                ) : (
                  "No answers stored for this record."
                )}
              </p>
            ) : (
              <ol className="flex flex-col">
                {qa.map((item, i) => (
                  <li key={item.questionId} className="py-3 border-b border-[#EEE9E0] last:border-b-0 break-inside-avoid">
                    <p className="font-sans text-[13px] text-[#6E655C]">
                      {i + 1}. {item.question}
                    </p>
                    <p className="font-sans text-sm text-[#1C1714] font-medium mt-1">
                      {item.answer || item.answerId}
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </Section>
        </div>
      </Card>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Panel
// ---------------------------------------------------------------------------

export default function AssessmentsPanel({ onUnauthorized }) {
  const [query, setQuery] = useState("");
  const [lastQuery, setLastQuery] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [record, setRecord] = useState(null);
  const [adding, setAdding] = useState(false);
  const [view, setView] = useState("all"); // "all" | "upcoming"
  const [upcoming, setUpcoming] = useState(null);

  const handleError = useCallback(
    (err) => {
      if (err.unauthorized) onUnauthorized();
      else setError(err.message);
    },
    [onUnauthorized]
  );

  const search = useCallback(
    async (q) => {
      setLoading(true);
      setError(null);
      try {
        const body = await api("/api/lookup-assessment", { query: q });
        setResults(body.results);
        setLastQuery(q);
      } catch (err) {
        handleError(err);
      } finally {
        setLoading(false);
      }
    },
    [handleError]
  );

  const loadUpcoming = useCallback(async () => {
    try {
      const body = await api("/api/lookup-assessment", { upcoming: true });
      setUpcoming(body.results);
    } catch (err) {
      handleError(err);
    }
  }, [handleError]);

  useEffect(() => {
    search("");
    loadUpcoming();
  }, [search, loadUpcoming]);

  const open = async (id) => {
    setError(null);
    try {
      const body = await api("/api/lookup-assessment", { id });
      if (body.found) {
        setAdding(false);
        setRecord(body.record);
        if (window.innerWidth < 768) window.scrollTo({ top: 0 });
      } else setError("That record no longer exists.");
    } catch (err) {
      handleError(err);
    }
  };

  const onUpdated = (updated) => {
    setRecord(updated);
    setResults((list) =>
      list?.map((r) =>
        r.id === updated.id
          ? { ...r, name: updated.name, phone: updated.phone, visitType: updated.visitType, isChild: updated.isChild }
          : r
      )
    );
    loadUpcoming();
  };

  const onCreated = (created) => {
    setAdding(false);
    setRecord(created);
    setResults((list) => [
      {
        id: created.id,
        source: created.source,
        referenceId: created.referenceId,
        name: created.name,
        phone: created.phone,
        prakriti: created.prakriti,
        visitType: created.visitType,
        isChild: created.isChild,
        createdAt: created.createdAt,
      },
      ...(list || []),
    ]);
    if (created.plan) loadUpcoming();
  };

  const startAdding = () => {
    setRecord(null);
    setAdding(true);
    if (window.innerWidth < 768) window.scrollTo({ top: 0 });
  };

  const detailOpen = Boolean(record || adding);
  const dueSoon = (upcoming || []).filter((r) => {
    const d = daysUntil(r.nextVisit);
    return d !== null && d <= 7;
  }).length;

  return (
    <div>
      <div className={cx(detailOpen && "hidden md:block")}>
        <PageHeader
          title="Patients"
          description="Online Dosha assessments, walk-ins and regular patients. Search by the last digits of the reference ID, a phone number or a name."
          actions={
            <Button variant="primary" icon={UserPlus} onClick={startAdding}>
              Add walk-in
            </Button>
          }
        />
      </div>

      {error && <Notice tone="error" className="mb-4">{error}</Notice>}

      <div className="grid grid-cols-1 md:grid-cols-[minmax(300px,380px)_1fr] gap-5 items-start">
        {/* List */}
        <Card className={cx("overflow-hidden print:hidden", detailOpen && "hidden md:block")}>
          <div className="px-3 pt-3">
            <SegmentedTabs
              value={view}
              onChange={setView}
              options={[
                { value: "all", label: "All patients" },
                { value: "upcoming", label: dueSoon ? `Upcoming (${dueSoon} this week)` : "Upcoming" },
              ]}
            />
          </div>
          {view === "upcoming" ? (
            <>
              <div className="px-4 py-2 mt-3 bg-[#FAF8F4] border-y border-[#EEE9E0] flex items-center gap-2">
                <CalendarClock className="w-3.5 h-3.5 text-[#8A8178]" aria-hidden="true" />
                <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#8A8178]">
                  Regular patients · next visit
                </span>
              </div>
              {!upcoming && <p className="px-4 py-8 text-center text-sm text-[#8A8178]">Loading…</p>}
              {upcoming && upcoming.length === 0 && (
                <p className="px-4 py-8 text-center text-sm text-[#8A8178]">
                  No regular patients yet. Open a patient and choose a Regular plan to add them here.
                </p>
              )}
              {upcoming && upcoming.length > 0 && (
                <div className="max-h-none md:max-h-[calc(100vh-300px)] overflow-y-auto">
                  {upcoming.map((r) => (
                    <UpcomingRow key={r.id} r={r} active={record?.id === r.id} onSelect={open} />
                  ))}
                </div>
              )}
            </>
          ) : (
          <>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              search(query);
            }}
            className="p-3 border-b border-[#EEE9E0] flex gap-2"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#A39A90] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                inputMode="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. 31, 98765, Radhika"
                aria-label="Search patients"
                className={cx(inputCls, "pl-9")}
              />
            </div>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? "…" : "Search"}
            </Button>
          </form>
          <div className="px-4 py-2 bg-[#FAF8F4] border-b border-[#EEE9E0] flex items-center justify-between">
            <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#8A8178]">
              {lastQuery ? `Results for “${lastQuery}”` : "Most recent"}
            </span>
            {results && <span className="text-[12px] text-[#8A8178]">{results.length}</span>}
          </div>
          {results && results.length === 0 && (
            <p className="px-4 py-8 text-center text-sm text-[#8A8178]">
              {lastQuery ? "No patients match that search." : "No patients yet."}
            </p>
          )}
          {results && results.length > 0 && (
            <div className="max-h-none md:max-h-[calc(100vh-260px)] overflow-y-auto">
              {results.map((r) => (
                <ResultRow key={r.id} r={r} active={record?.id === r.id} onSelect={open} />
              ))}
            </div>
          )}
          {!results && !error && <p className="px-4 py-8 text-center text-sm text-[#8A8178]">Loading…</p>}
          </>
          )}
        </Card>

        {/* Detail */}
        <div className={cx(!detailOpen && "hidden md:block")}>
          {adding ? (
            <WalkInForm onCreated={onCreated} onCancel={() => setAdding(false)} />
          ) : record ? (
            <RecordDetail record={record} onBack={() => setRecord(null)} onUpdated={onUpdated} />
          ) : (
            <Card className="p-10 flex flex-col items-center justify-center text-center gap-3 min-h-[320px]">
              <UserRound className="w-8 h-8 text-[#C9C1B5]" strokeWidth={1.5} aria-hidden="true" />
              <p className="font-sans text-sm text-[#6E655C] max-w-[36ch]">
                Select a patient to see their details and share the report, or add a walk-in patient.
              </p>
              <Button size="sm" icon={UserPlus} onClick={startAdding}>Add walk-in</Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
