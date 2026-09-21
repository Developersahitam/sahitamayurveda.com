"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { submitLead } from "@/lib/firebase";
import { whatsappHref } from "@/lib/contact";

// ============================================================================
// QUESTION BANK
// The real 16-question assessment: Prakriti (constitution, 7 questions),
// current Mental State (4 questions), and Ama / digestive residue (5
// weighted questions). Every question is single-select text options — the
// placeholder 'image-options' and 'select-all' layouts this file used to
// support aren't used by any real question, so that branching has been
// removed along with them (see TextOptionRows below).
// ============================================================================
export const questionBank = [
  // PRAKRITI (constitution — phrased as "generally/have been")
  { id: "q1", section: "prakriti", text: "Your natural body build has generally been:", options: [
    { id: "A", text: "Lean/light; I find it difficult to put on weight", scores: { vata: 3, pitta: 0, kapha: 0 } },
    { id: "B", text: "Medium; weight changes fairly easily", scores: { vata: 0, pitta: 3, kapha: 0 } },
    { id: "C", text: "Solid/sturdy; I tend to gain weight easily", scores: { vata: 0, pitta: 0, kapha: 3 } },
  ]},
  { id: "q2", section: "prakriti", text: "Your skin is usually:", options: [
    { id: "A", text: "Dry, thin or tends to become rough", scores: { vata: 3, pitta: 0, kapha: 0 } },
    { id: "B", text: "Warm, sensitive or prone to redness", scores: { vata: 0, pitta: 3, kapha: 0 } },
    { id: "C", text: "Soft, smooth and naturally moisturised", scores: { vata: 0, pitta: 0, kapha: 3 } },
  ]},
  { id: "q3", section: "prakriti", text: "Your appetite is naturally:", options: [
    { id: "A", text: "Unpredictable — sometimes very hungry, sometimes not", scores: { vata: 3, pitta: 0, kapha: 0 } },
    { id: "B", text: "Strong — I get noticeably irritable if I miss a meal", scores: { vata: 0, pitta: 3, kapha: 0 } },
    { id: "C", text: "Moderate — I can comfortably delay a meal", scores: { vata: 0, pitta: 0, kapha: 3 } },
  ], hint: "Think about your everyday appetite pattern, not how you've felt the last few days." },
  { id: "q4", section: "prakriti", text: "Your energy pattern is usually:", options: [
    { id: "A", text: "Bursts of energy, followed by a crash", scores: { vata: 3, pitta: 0, kapha: 0 } },
    { id: "B", text: "Strong and driven; I can push myself hard", scores: { vata: 0, pitta: 3, kapha: 0 } },
    { id: "C", text: "Slow to get going, but I have good endurance", scores: { vata: 0, pitta: 0, kapha: 3 } },
  ]},
  { id: "q5", section: "prakriti", text: "When you are under pressure, your natural reaction is:", options: [
    { id: "A", text: "Worry / overthinking", scores: { vata: 3, pitta: 0, kapha: 0 } },
    { id: "B", text: "Irritation / impatience", scores: { vata: 0, pitta: 3, kapha: 0 } },
    { id: "C", text: "Withdrawal / becoming quiet and heavy", scores: { vata: 0, pitta: 0, kapha: 3 } },
  ]},
  { id: "q6", section: "prakriti", text: "Your sleep naturally tends to be:", options: [
    { id: "A", text: "Light; I wake easily", scores: { vata: 3, pitta: 0, kapha: 0 } },
    { id: "B", text: "Moderate; I usually sleep reasonably well", scores: { vata: 0, pitta: 3, kapha: 0 } },
    { id: "C", text: "Deep; I can sleep for long hours", scores: { vata: 0, pitta: 0, kapha: 3 } },
  ]},
  { id: "q7", section: "prakriti", text: "How would people who have known you for years describe your pace?", options: [
    { id: "A", text: "Quick, spontaneous, constantly changing", scores: { vata: 3, pitta: 0, kapha: 0 } },
    { id: "B", text: "Focused, decisive, goal-oriented", scores: { vata: 0, pitta: 3, kapha: 0 } },
    { id: "C", text: "Steady, calm, unhurried", scores: { vata: 0, pitta: 0, kapha: 3 } },
  ]},
  // MENTAL STATE (current — phrased as "last 2 weeks/recently")
  { id: "q8", section: "mental_state", text: "Over the last 2 weeks, your mind has felt:", options: [
    { id: "A", text: "Calm and clear", scores: { sattva: 3, rajas: 0, tamas: 0 } },
    { id: "B", text: "Busy and constantly switched on", scores: { sattva: 0, rajas: 3, tamas: 0 } },
    { id: "C", text: "Slow, dull or mentally heavy", scores: { sattva: 0, rajas: 0, tamas: 3 } },
  ]},
  { id: "q9", section: "mental_state", text: "How has your focus been recently?", options: [
    { id: "A", text: "Clear and steady", scores: { sattva: 3, rajas: 0, tamas: 0 } },
    { id: "B", text: "I jump between things and get distracted", scores: { sattva: 0, rajas: 3, tamas: 0 } },
    { id: "C", text: "I struggle to get started or feel mentally foggy", scores: { sattva: 0, rajas: 0, tamas: 3 } },
  ]},
  { id: "q10", section: "mental_state", text: "Recently, your emotional pattern has been:", options: [
    { id: "A", text: "Generally balanced", scores: { sattva: 3, rajas: 0, tamas: 0 } },
    { id: "B", text: "Easily frustrated, restless or reactive", scores: { sattva: 0, rajas: 3, tamas: 0 } },
    { id: "C", text: "Low motivation, withdrawn or emotionally flat", scores: { sattva: 0, rajas: 0, tamas: 3 } },
  ]},
  { id: "q11", section: "mental_state", text: "At the end of the day, your mind is usually:", options: [
    { id: "A", text: "Able to switch off", scores: { sattva: 3, rajas: 0, tamas: 0 } },
    { id: "B", text: "Still running — thinking, planning, scrolling", scores: { sattva: 0, rajas: 3, tamas: 0 } },
    { id: "C", text: "Mentally exhausted and wanting to shut down", scores: { sattva: 0, rajas: 0, tamas: 3 } },
  ]},
  // AMA (digestive residue — weighted per symptom)
  { id: "q12", section: "ama", weight: 2, text: "After meals, especially larger meals, you commonly feel:", options: [
    { id: "A", text: "Light and comfortable", intensity: 0 },
    { id: "B", text: "Heavy, sleepy or sluggish", intensity: 1 },
    { id: "C", text: "Bloated / uncomfortable", intensity: 2 },
  ]},
  { id: "q13", section: "ama", weight: 2, text: "Your appetite recently has been:", options: [
    { id: "A", text: "Clear and appropriately hungry at mealtimes", intensity: 0 },
    { id: "B", text: "Reduced or difficult to predict", intensity: 1 },
    { id: "C", text: "I feel full even without eating much", intensity: 2 },
  ]},
  { id: "q14", section: "ama", weight: 3, text: "Your tongue on most mornings is:", options: [
    { id: "A", text: "Relatively clean", intensity: 0 },
    { id: "B", text: "Noticeably coated, especially toward the back", intensity: 1 },
    { id: "C", text: "Heavily coated and often feels sticky", intensity: 2 },
  ]},
  { id: "q15", section: "ama", weight: 2, text: "Your bowel movements recently have been:", options: [
    { id: "A", text: "Regular and easy", intensity: 0 },
    { id: "B", text: "Irregular / sticky / incomplete", intensity: 1 },
    { id: "C", text: "Heavy, difficult, or a feeling the bowel hasn't emptied properly", intensity: 2 },
  ]},
  { id: "q16", section: "ama", weight: 1, text: "Over the last 2 weeks, how often have you felt a vague combination of heaviness, sluggishness, coated tongue, poor appetite or post-meal discomfort?", options: [
    { id: "A", text: "Rarely", intensity: 0 },
    { id: "B", text: "Sometimes", intensity: 1 },
    { id: "C", text: "Frequently", intensity: 2 },
  ]},
];

// ============================================================================
// SCORING
// ============================================================================
function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function calculatePrakriti(answers) {
  const totals = { vata: 0, pitta: 0, kapha: 0 };
  questionBank.filter((q) => q.section === "prakriti").forEach((q) => {
    const chosen = q.options.find((o) => o.id === answers[q.id]);
    if (chosen) {
      totals.vata += chosen.scores.vata;
      totals.pitta += chosen.scores.pitta;
      totals.kapha += chosen.scores.kapha;
    }
  });
  const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  const [topDosha, topScore] = sorted[0];
  const [secondDosha, secondScore] = sorted[1];
  let dominant, confidence;
  if (topScore - secondScore >= 6) {
    dominant = capitalize(topDosha);
    confidence = "High";
  } else if (topScore - secondScore >= 3) {
    dominant = `${capitalize(topDosha)}-${capitalize(secondDosha)}`;
    confidence = "Moderate";
  } else {
    dominant = "Tridoshic / Balanced";
    confidence = "Moderate";
  }
  const total = totals.vata + totals.pitta + totals.kapha;
  return {
    ...totals,
    dominant,
    confidence,
    percentages: {
      vata: Math.round((totals.vata / total) * 100),
      pitta: Math.round((totals.pitta / total) * 100),
      kapha: Math.round((totals.kapha / total) * 100),
    },
  };
}

export function calculateMentalState(answers) {
  const totals = { sattva: 0, rajas: 0, tamas: 0 };
  questionBank.filter((q) => q.section === "mental_state").forEach((q) => {
    const chosen = q.options.find((o) => o.id === answers[q.id]);
    if (chosen) {
      totals.sattva += chosen.scores.sattva;
      totals.rajas += chosen.scores.rajas;
      totals.tamas += chosen.scores.tamas;
    }
  });
  const dominant = Object.entries(totals).sort((a, b) => b[1] - a[1])[0][0];
  return { ...totals, dominant: capitalize(dominant) };
}

export function calculateAma(answers) {
  let score = 0;
  questionBank.filter((q) => q.section === "ama").forEach((q) => {
    const chosen = q.options.find((o) => o.id === answers[q.id]);
    if (chosen) score += chosen.intensity * q.weight;
  });
  let level;
  if (score <= 5) level = "Low";
  else if (score <= 10) level = "Mild";
  else if (score <= 16) level = "Moderate";
  else level = "High";
  return { score, level };
}

// General-characteristics copy for each base Dosha. Shown for the
// top-scoring Dosha even when the overall result is a dual combination
// (e.g. "Vata-Pitta") or Tridoshic — this is generic Dosha description, not
// combination-specific interpretation. Per-combination write-ups and any
// red-flag/safety copy are intentionally NOT included in this pass; both
// need to come from Dr. Jishnu before this goes live.
const DOSHA_INFO = {
  vata: {
    elements: "Air · Space",
    description:
      "You lean predominantly Vata — governed by Air and Space. Naturally quick-minded, creative, and energetic, this constitution tends to thrive on warmth, routine, and grounding therapies.",
    understanding:
      "Vata governs movement in the body and mind — circulation, breath, and the nervous system. When balanced, it shows up as creativity and adaptability; when out of balance, as restlessness or anxiety. Warm, regular routines and grounding, nourishing habits tend to support this constitution best.",
  },
  pitta: {
    elements: "Fire · Water",
    description:
      "You lean predominantly Pitta — governed by Fire and Water. Sharp, driven, and naturally efficient, this constitution tends to thrive on cooling routines, measured pace, and calming therapies.",
    understanding:
      "Pitta governs transformation — digestion, metabolism, and mental focus. When balanced, it shows up as clarity and leadership; when out of balance, as irritability or overheating. Cooling foods, a measured pace, and time away from intensity tend to support this constitution best.",
  },
  kapha: {
    elements: "Earth · Water",
    description:
      "You lean predominantly Kapha — governed by Earth and Water. Steady, calm, and naturally enduring, this constitution tends to thrive on stimulation, active movement, and lighter routines.",
    understanding:
      "Kapha governs structure and stability — the body's tissues, immunity, and steadiness of mind. When balanced, it shows up as calm endurance; when out of balance, as heaviness or inertia. Regular movement, variety, and lighter routines tend to support this constitution best.",
  },
};

// Lookup-table descriptions for the two new result sections — deliberately
// short and generic rather than AI-generated or invented per-combination
// interpretation (see note above DOSHA_INFO).
const MENTAL_STATE_DESCRIPTIONS = {
  Sattva: "Your mind currently feels calm and settled.",
  Rajas: "Your mind currently feels highly active and stimulated, with some difficulty switching off.",
  Tamas: "Your mind currently feels heavy or under-stimulated.",
};

function amaDescription(level) {
  if (level === "Low") return "Your digestion currently shows minimal signs of accumulated toxins.";
  if (level === "High") return "Your answers suggest notable digestive residue — worth discussing with a Vaidya.";
  return "Some of your answers point toward incomplete digestion."; // Mild or Moderate
}

// Reference plates shown in the question's hint popover. Illustrative context
// only — never selectable, never part of an answer.
const REFERENCE_TILES = ["Vata", "Pitta", "Kapha", "Balanced"];

// Result breakdown bars — one fill colour per Dosha, unfilled track in tan.
const DOSHA_BARS = [
  { key: "vata", label: "Vata", fill: "bg-gold" }, // #B8936B
  { key: "pitta", label: "Pitta", fill: "bg-terracotta" }, // #AC4F24
  { key: "kapha", label: "Kapha", fill: "bg-olive" }, // #344B33
];

// ============================================================================
// SHARED PIECES
// ============================================================================

function ProgressDashes({ total, current }) {
  return (
    <div className="flex items-center gap-2 pt-1" aria-hidden="true">
      {Array.from({ length: total }).map((_, idx) => (
        <span
          key={idx}
          className={`h-[2px] w-8 sm:w-12 rounded-full transition-colors ${
            idx <= current ? "bg-olive" : "bg-charcoal/15"
          }`}
        />
      ))}
    </div>
  );
}

function BackArrow({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Go back to the previous question"
      className="w-9 h-9 -ml-1.5 flex items-center justify-center rounded-full text-wood transition-colors hover:text-olive hover:bg-olive/[0.06] focus-ring"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19 12H5M12 19l-7-7 7-7" />
      </svg>
    </button>
  );
}

function QuizHeader({ stepIndex, totalSteps, showBack, onBack }) {
  return (
    // Single fixed-height row: back arrow on the left, progress dashes on the
    // right. A spacer keeps the dashes in place on question 1 (no back arrow).
    <div className="flex items-center justify-between gap-4 h-9">
      {showBack ? (
        <BackArrow onClick={onBack} />
      ) : (
        <span className="w-9 h-9" aria-hidden="true" />
      )}
      <ProgressDashes total={totalSteps} current={stepIndex} />
    </div>
  );
}

function HintButton({ open, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-label="Reference for this question"
      className={`w-8 h-8 mt-1 sm:mt-1.5 flex-shrink-0 rounded-full border border-wood font-serif italic text-[15px] leading-none flex items-center justify-center transition-colors focus-ring ${
        open ? "bg-wood text-ivory" : "text-wood hover:bg-wood/10"
      }`}
    >
      i
    </button>
  );
}

// The ⓘ beside a question toggles this inline card: the text hint (when the
// question has one) plus the 2×2 visual reference grid. It renders in the
// normal document flow, directly between the question headline and the answer
// options, pushing the options down when open. It is NOT a dialog, popover, or
// overlay — no fixed/sticky positioning, no backdrop, no close button. It
// closes only on the ⓘ toggle or when the question advances (Escape also works
// as a keyboard convenience) — deliberately NOT on scroll or an outside tap, so
// the reference stays put while the user scrolls the options to compare.
function ReferenceHintPanel({ hint, showReference, panelRef }) {
  return (
    <div
      ref={panelRef}
      className="mt-2 sm:mt-3 w-full max-w-md rounded-brand border border-wood/20 bg-beige p-4 sm:p-5"
    >
      {hint && (
        <p className="font-sans text-quiz-slate text-sm leading-relaxed">{hint}</p>
      )}
      {showReference && (
        <>
          <p
            className={`font-sans text-[11px] uppercase tracking-tracked text-wood/70 ${
              hint ? "mt-4" : ""
            }`}
          >
            Visual representation for reference
          </p>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mt-3" aria-hidden="true">
            {REFERENCE_TILES.map((label) => (
              <figure key={label} className="m-0">
                <div className="aspect-[3/2] bg-ivory/70 border border-wood/15 rounded-[4px] flex items-center justify-center">
                  <span className="font-sans text-[10px] uppercase tracking-tracked text-wood/40">
                    Image
                  </span>
                </div>
                <figcaption className="font-sans text-xs text-wood/80 mt-1">{label}</figcaption>
              </figure>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function QuestionHeadline({ question, hint, showReference, hintOpen, onToggleHint, onCloseHint }) {
  const panelRef = useRef(null);
  const hasTrigger = Boolean(hint || showReference);

  // The card is a plain inline disclosure: it toggles with the ⓘ button and
  // resets when the question advances. No outside-click / scroll / touchmove
  // dismissal — those made it behave like a popover and were what closed it on
  // scroll. Escape is kept purely as a keyboard convenience.
  useEffect(() => {
    if (!hintOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onCloseHint();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [hintOpen, onCloseHint]);

  return (
    <>
      <div className="flex items-start gap-3 sm:gap-4 max-w-2xl">
        <h2 className="font-display-h1 quiz-question text-quiz-indigo flex-1">{question}</h2>
        {hasTrigger && <HintButton open={hintOpen} onToggle={onToggleHint} />}
      </div>
      {hintOpen && hasTrigger && (
        <ReferenceHintPanel
          hint={hint}
          showReference={showReference}
          panelRef={panelRef}
        />
      )}
    </>
  );
}

function PrimaryButton({ children, onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`btn-manrope uppercase bg-olive text-ivory px-8 py-4 rounded-brand transition-colors hover:bg-olive/90 focus-ring ${className}`}
    >
      {children}
    </button>
  );
}

// ============================================================================
// OPTIONS — every question in the real assessment is single-select text
// options, identified by option id ("A"/"B"/"C") so scoring can look the
// chosen option back up by id. The 'image-options' and 'select-all' variants
// this file used to support are gone — no real question uses them.
// ============================================================================

function TextOptionRows({ options, selected, onSelect }) {
  return (
    <div role="radiogroup" className="border-t border-charcoal/10">
      {options.map((option) => {
        const isSelected = selected === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onSelect(option.id)}
            className={`w-full text-left py-[18px] sm:py-5 pl-4 pr-3 border-b border-charcoal/10 border-l-2 font-sans text-base leading-snug transition-colors focus-ring ${
              isSelected
                ? "border-l-olive text-olive font-medium"
                : "border-l-transparent text-charcoal [@media(hover:hover)]:hover:text-olive/70"
            }`}
          >
            {option.text}
          </button>
        );
      })}
    </div>
  );
}

// ============================================================================
// INTRO / LEAD-IN SCREEN
// ============================================================================

function IntroScreen({ totalSteps, onContinue }) {
  return (
    // Same fixed single-viewport shell as the question screens: header row,
    // centred copy filling the middle, CTA pinned to the bottom. No scroll.
    <div className="h-full flex flex-col overflow-hidden py-4 sm:py-5 md:py-8">
      <div className="shrink-0 flex items-center justify-between gap-4 h-9">
        <span className="font-eyebrow text-quiz-slate">Know Your Dosha</span>
        <ProgressDashes total={totalSteps} current={0} />
      </div>

      <div className="flex-1 min-h-0 flex flex-col items-center justify-center text-center">
        <h1 className="font-display-h1 quiz-question text-quiz-indigo max-w-xl">A little about you.</h1>
        <p className="font-sans text-quiz-slate text-base sm:text-lg leading-relaxed mt-5 max-w-md">
          There are no right or wrong answers. Choose the option that feels most natural to you.
        </p>
      </div>

      <div className="shrink-0 pt-4 sm:pt-5 flex justify-center">
        <PrimaryButton onClick={onContinue} className="w-full max-w-sm lg:w-auto">
          Continue
        </PrimaryButton>
      </div>
    </div>
  );
}

// ============================================================================
// RESULT SCREEN — renders statically, no reveal/fade animation
// ============================================================================

function ResultScreen({ prakriti, mentalState, ama, rawAnswers }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferFemaleDoctor, setPreferFemaleDoctor] = useState(false);

  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState(null);

  const [isConsulting, setIsConsulting] = useState(false);
  const [consultError, setConsultError] = useState(null);
  const [referenceId, setReferenceId] = useState(null);

  // Descriptive copy (elements/description/understanding) is keyed off the
  // single top-scoring Dosha, even when `prakriti.dominant` itself reads as
  // a dual combination ("Vata-Pitta") or "Tridoshic / Balanced" — see the
  // note above DOSHA_INFO.
  const topDoshaKey = ["vata", "pitta", "kapha"].reduce(
    (top, key) => (prakriti[key] > prakriti[top] ? key : top),
    "vata"
  );
  const doshaInfo = DOSHA_INFO[topDoshaKey];

  const handleSaveAssessment = async () => {
    if (!name.trim() || !phone.trim()) {
      setSaveError("Add your name and phone number to save your assessment.");
      return;
    }

    setIsSaving(true);
    setSaveError(null);

    try {
      const res = await submitLead({
        name: name.trim(),
        phone: phone.trim(),
        doshaResult: prakriti.dominant,
        mentalState: mentalState.dominant,
        amaLevel: ama.level,
        preferFemaleDoctor,
        source: "dosha_quiz",
      });

      if (res.success) {
        setSaved(true);
      } else {
        setSaveError(res.error || "Could not save your assessment. Please try again.");
      }
    } catch (err) {
      setSaveError("An unexpected error occurred. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleConsultClick = async () => {
    setIsConsulting(true);
    setConsultError(null);

    // Open the tab synchronously, in direct response to the click — a
    // window.open() after the `await` below loses the click's user-gesture
    // context and gets popup-blocked in most browsers. Point it at wa.me
    // once the referenceId is ready.
    const whatsappTab = window.open("", "_blank");

    // Persist the full result (Admin SDK, server-side — see
    // /api/submit-dosha-result) and get back a short referenceId so a
    // doctor can look the assessment up from the WhatsApp message alone,
    // without database access.
    let newReferenceId = null;
    try {
      const res = await fetch("/api/submit-dosha-result", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          preferFemaleDoctor,
          rawAnswers,
          prakriti,
          mentalState,
          ama,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.success) {
        newReferenceId = body.referenceId;
        setReferenceId(newReferenceId);
      } else {
        console.error("Failed to save dosha result:", body.error);
      }
    } catch (err) {
      console.error("Failed to save dosha result:", err);
    } finally {
      setIsConsulting(false);
    }

    if (!newReferenceId) {
      // Don't block the consult flow on a failed save — the doctor still
      // gets the result summary on WhatsApp, just without a lookup code.
      setConsultError(
        "Couldn't generate a reference ID, but you can still message us — your results are included below."
      );
    }

    let message = newReferenceId ? `Ref: ${newReferenceId}\n\n` : "";
    message += `Hello Sahitam Ayurveda, I'd like to consult a Vaidya regarding my Dosha assessment.\n\nPrakriti (Constitution): ${prakriti.dominant}\nCurrent Mental State: ${mentalState.dominant}\nAma Tendency: ${ama.level}`;
    if (preferFemaleDoctor) {
      message += `\n\nI'd prefer a female doctor if possible.`;
    }

    // Shared helper strips the "+" from NEXT_PUBLIC_WHATSAPP_NUMBER for wa.me.
    const whatsappUrl = whatsappHref(message);

    if (whatsappTab) {
      whatsappTab.location.href = whatsappUrl;
    } else {
      // Popup blocked despite opening synchronously (e.g. browser setting) —
      // fall back to a normal navigation attempt rather than losing the
      // referenceId silently.
      window.open(whatsappUrl, "_blank");
    }
  };

  return (
    <div className="h-full overflow-y-auto py-6 md:py-10 pr-1 md:pr-2 [scrollbar-gutter:stable]">
      <div className="grid lg:grid-cols-[5fr_7fr] gap-8 lg:gap-14 items-start">
        {/* Left — portrait placeholder */}
        <div className="aspect-[3/4] rounded-brand bg-quiz-indigo/[0.06] border border-charcoal/10 flex items-center justify-center lg:sticky lg:top-0">
          <span className="font-sans text-[11px] uppercase tracking-tracked text-quiz-slate/60">
            Portrait
          </span>
        </div>

        {/* Right — profile */}
        <div>
          <span className="font-eyebrow text-quiz-slate">Your Ayurvedic Profile</span>

          <p className="font-sans text-quiz-slate text-base sm:text-lg mt-4">Your dominant Dosha is</p>
          <h2 className="font-serif font-bold uppercase tracking-tightest leading-[0.95] text-quiz-indigo text-[3.25rem] sm:text-[4.25rem] lg:text-[5rem] mt-1">
            {prakriti.dominant}
          </h2>
          <p className="font-serif italic text-wood text-lg sm:text-xl mt-3">{doshaInfo.elements}</p>

          <p className="font-sans text-charcoal text-base sm:text-lg leading-relaxed mt-6 max-w-2xl">
            {doshaInfo.description}
          </p>

          {/* Percentage breakdown — one fill colour per Dosha, tan track */}
          <div className="mt-10 space-y-5 max-w-xl">
            {DOSHA_BARS.map(({ key, label, fill }) => (
              <div key={key}>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="font-sans font-medium text-charcoal text-sm">{label}</span>
                  <span className="font-sans text-quiz-slate text-sm">{prakriti.percentages[key]}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-beige overflow-hidden">
                  <div
                    className={`h-full rounded-full ${fill}`}
                    style={{ width: `${prakriti.percentages[key]}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="font-sans text-quiz-slate text-base leading-relaxed mt-10 max-w-2xl">
            {doshaInfo.understanding}
          </p>

          {/* Your Current Mental State — from calculateMentalState(), same
              section treatment as "Save your assessment" below. */}
          <div className="mt-12 max-w-xl border-t border-charcoal/10 pt-8">
            <p className="font-serif italic text-charcoal text-lg sm:text-xl">
              Your Current Mental State
            </p>
            <p className="font-serif font-bold text-quiz-indigo text-2xl sm:text-3xl mt-2">
              {mentalState.dominant}
            </p>
            <p className="font-sans text-quiz-slate text-sm leading-relaxed mt-2 max-w-md">
              {MENTAL_STATE_DESCRIPTIONS[mentalState.dominant]}
            </p>
          </div>

          {/* Your Ama Tendency — from calculateAma(). */}
          <div className="mt-12 max-w-xl border-t border-charcoal/10 pt-8">
            <p className="font-serif italic text-charcoal text-lg sm:text-xl">
              Your Ama Tendency
            </p>
            <p className="font-serif font-bold text-quiz-indigo text-2xl sm:text-3xl mt-2">
              {ama.level}
            </p>
            <p className="font-sans text-quiz-slate text-sm leading-relaxed mt-2 max-w-md">
              {amaDescription(ama.level)}
            </p>
          </div>

          {/* Save your assessment — writes a lead to Firestore (source: dosha_quiz) */}
          <div className="mt-12 max-w-xl border-t border-charcoal/10 pt-8">
            <p className="font-serif italic text-charcoal text-lg sm:text-xl">
              Save your assessment
            </p>
            <p className="font-sans text-quiz-slate text-sm leading-relaxed mt-2">
              Leave your details and a Vaidya can pick up where your assessment left off.
            </p>

            {saved ? (
              <p
                role="status"
                className="font-sans text-olive text-sm mt-5 border-l-2 border-olive pl-4"
              >
                Saved — thank you. A member of the team will reach out shortly.
              </p>
            ) : (
              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="dosha-save-name"
                    className="block font-sans text-charcoal text-xs font-medium mb-1"
                  >
                    Name
                  </label>
                  <input
                    id="dosha-save-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSaveError(null);
                    }}
                    placeholder="e.g. Smt. Radhika Iyer"
                    className="w-full px-3.5 py-2.5 rounded-brand bg-ivory border border-charcoal/20 text-charcoal text-sm font-sans focus-ring"
                  />
                </div>
                <div>
                  <label
                    htmlFor="dosha-save-phone"
                    className="block font-sans text-charcoal text-xs font-medium mb-1"
                  >
                    Phone
                  </label>
                  <input
                    id="dosha-save-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setSaveError(null);
                    }}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-brand bg-ivory border border-charcoal/20 text-charcoal text-sm font-sans focus-ring"
                  />
                </div>

                {saveError && (
                  <p role="alert" className="font-sans text-terracotta text-sm">
                    {saveError}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleSaveAssessment}
                  disabled={isSaving}
                  className="btn-manrope uppercase bg-wood text-ivory px-6 py-3 rounded-brand transition-colors hover:bg-wood/90 focus-ring disabled:opacity-60"
                >
                  {isSaving ? "Saving…" : "Save your assessment"}
                </button>
              </div>
            )}
          </div>

          <label className="flex items-start gap-3 mt-8 max-w-xl cursor-pointer">
            <input
              type="checkbox"
              checked={preferFemaleDoctor}
              onChange={(e) => setPreferFemaleDoctor(e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-olive"
            />
            <span className="font-sans text-charcoal text-sm leading-snug">
              I would prefer to consult a female Vaidya
            </span>
          </label>

          <p className="font-serif italic text-charcoal text-lg sm:text-xl mt-8">
            Ready to understand your wellness journey?
          </p>

          {consultError && (
            <p className="font-sans text-terracotta text-sm mt-3">{consultError}</p>
          )}

          <button
            type="button"
            onClick={handleConsultClick}
            disabled={isConsulting}
            className="btn-manrope uppercase w-full bg-olive text-ivory py-4 px-6 rounded-brand transition-colors hover:bg-olive/90 focus-ring mt-5 disabled:opacity-60"
          >
            {isConsulting ? "Preparing…" : "Consult a Vaidya"}
          </button>

          {referenceId && (
            <div className="mt-5 rounded-brand border border-charcoal/10 bg-quiz-indigo/[0.06] px-5 py-4">
              <p className="font-sans text-quiz-slate text-sm">Show this code to your doctor:</p>
              <p className="font-serif font-bold text-quiz-indigo text-2xl tracking-wide mt-1 select-all">
                {referenceId}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN QUIZ FLOW
// ============================================================================

export default function DoshaQuizSection() {
  const [started, setStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showError, setShowError] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [results, setResults] = useState(null); // { prakriti, mentalState, ama }

  const totalQuestions = questionBank.length;
  const totalSteps = totalQuestions + 1; // intro + questions
  const currentQuestion = questionBank[currentStep];
  const isLastQuestion = currentStep === totalQuestions - 1;

  // Stable identities so QuestionHeadline's outside-click effect doesn't
  // re-subscribe on every render.
  const toggleHint = useCallback(() => setHintOpen((o) => !o), []);
  const closeHint = useCallback(() => setHintOpen(false), []);

  // Answers are keyed by question id (e.g. "q1"), not step index, so the
  // scoring functions — which look answers up by q.id — work regardless of
  // question order.
  const handleSelectSingle = (optionId) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
    setShowError(false);
  };

  const isCurrentAnswered = () => answers[currentQuestion.id] !== undefined;

  const handleNext = () => {
    if (!isCurrentAnswered()) {
      setShowError(true);
      return;
    }

    setShowError(false);
    setHintOpen(false);

    if (isLastQuestion) {
      setResults({
        prakriti: calculatePrakriti(answers),
        mentalState: calculateMentalState(answers),
        ama: calculateAma(answers),
      });
      setIsCompleted(true);
    } else {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep === 0) return;
    setShowError(false);
    setHintOpen(false);
    setCurrentStep((prev) => prev - 1);
  };

  // Intro "Continue" → leave the lead-in screen and show the first question.
  // This is the intro→Q1 transition; it is deliberately NOT handleNext (that one
  // validates the current answer and never touches `started`, so it can't move
  // off the intro screen).
  const handleStart = () => {
    setStarted(true);
  };

  const nextLabel = isLastQuestion ? "See Result" : "Next";
  const errorText = "Select an answer before continuing.";

  return (
    <section id="quiz" className="h-full w-full bg-bone overflow-hidden">
      <div className="h-full max-w-editorial mx-auto px-5 md:px-16">
        {isCompleted ? (
          <ResultScreen
            prakriti={results.prakriti}
            mentalState={results.mentalState}
            ama={results.ama}
            rawAnswers={answers}
          />
        ) : !started ? (
          <IntroScreen totalSteps={totalSteps} onContinue={handleStart} />
        ) : (
          /* Pinned header + pinned footer, with exactly ONE scroll container
             between them (the content area). The outer column is
             overflow-hidden, so the page/screen itself never scrolls; only the
             content area scrolls, and only when a question's content is taller
             than the space it's given. Header (back + progress) and footer
             (Continue) sit outside that scroll region, always reachable. */
          <div className="h-full flex flex-col overflow-hidden py-5 sm:py-6 md:py-8">
            {/* HEADER — pinned, outside the scroll area. */}
            <div className="shrink-0">
              <QuizHeader
                stepIndex={currentStep + 1}
                totalSteps={totalSteps}
                showBack={currentStep > 0}
                onBack={handlePrev}
              />
              <span className="sr-only">
                Question {currentStep + 1} of {totalQuestions}
              </span>
            </div>

            {/* CONTENT — the single scroll container: question headline, the
                reference/hint panel when open, and the answer options. Roomy
                spacing; if it doesn't all fit on a short screen it scrolls
                here, never the page. */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain mt-6 sm:mt-8 pr-1 [scrollbar-gutter:stable]">
              <QuestionHeadline
                question={currentQuestion.text}
                hint={currentQuestion.hint}
                showReference
                hintOpen={hintOpen}
                onToggleHint={toggleHint}
                onCloseHint={closeHint}
              />

              <div className="mt-7 sm:mt-9">
                <TextOptionRows
                  options={currentQuestion.options}
                  selected={answers[currentQuestion.id]}
                  onSelect={handleSelectSingle}
                />
              </div>

              {/* Keeps the last option clear of the footer when scrolled down. */}
              <div className="h-2" aria-hidden="true" />
            </div>

            {/* FOOTER — pinned, outside the scroll area; the CTA is always in
                reach without scrolling past it. */}
            <div className="shrink-0 pt-5 sm:pt-6">
              {showError && (
                <p role="alert" className="font-sans text-terracotta text-sm mb-3">
                  {errorText}
                </p>
              )}
              <PrimaryButton onClick={handleNext} className="w-full lg:w-auto">
                {nextLabel}
              </PrimaryButton>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
