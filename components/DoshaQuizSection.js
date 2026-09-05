"use client";

import { useState } from "react";

// ============================================================================
// PLACEHOLDER QUESTION DATA
// Placeholder content only — real questions/copy come later. The component
// switches on `type` to pick a layout pattern:
//   'text-with-reference' — text option rows on the left, a non-interactive
//                           tan reference panel on the right
//   'image-options'       — a horizontal row of image cards that ARE the
//                           selectable answers
//   'select-all'          — like 'text-with-reference' but multi-select rows
//                           (kept from the original flow so its validation
//                           behaviour is unchanged)
// Real content can be swapped in without touching component logic.
// ============================================================================
export const doshaQuestions = [
  {
    type: "text-with-reference",
    question: "How would you describe your natural sleep pattern?",
    options: [
      "Deep and unbroken, rarely wake up",
      "Light and easily disturbed",
      "Long and heavy, hard to wake up",
    ],
  },
  {
    type: "image-options",
    question: "Which of these best matches your natural build?",
    options: [
      { label: "Thin, light frame", image: "/placeholder.jpg" },
      { label: "Medium, athletic build", image: "/placeholder.jpg" },
      { label: "Larger, solid frame", image: "/placeholder.jpg" },
      { label: "Not sure yet", image: "/placeholder.jpg" },
    ],
  },
  {
    type: "text-with-reference",
    question: "How would you describe your natural body frame?",
    hint: "Think about your natural body frame when you are at your usual weight, rather than your current weight or temporary changes.",
    options: [
      "Thin, light, find it hard to gain weight",
      "Medium build, gains and loses weight moderately",
      "Larger frame, gains weight easily and stays on",
    ],
  },
  {
    type: "select-all",
    question: "Which of these sound like you? Select all that apply.",
    options: [
      "Anxious when stressed",
      "Impatient or irritable under pressure",
      "Slow to start but steady",
      "Prefer routine over spontaneity",
    ],
  },
];

// ============================================================================
// PLACEHOLDER SCORING LOGIC
// This intentionally does NOT weigh which specific options were picked — the
// placeholder data above has no per-option Dosha tagging, and real weighted
// scoring needs the client's actual methodology, not yet available. This just
// produces a plausible-looking, clearly-fake percentage split so the result
// screen's layout can be reviewed. Replace entirely once real scoring rules
// and per-option Dosha mappings are provided.
// ============================================================================
const PLACEHOLDER_PROFILES = [
  {
    primary: "Vata",
    elements: "Air · Space",
    vata: 52,
    pitta: 28,
    kapha: 20,
    description:
      "You lean predominantly Vata — governed by Air and Space. Naturally quick-minded, creative, and energetic, this constitution tends to thrive on warmth, routine, and grounding therapies.",
    understanding:
      "Vata governs movement in the body and mind — circulation, breath, and the nervous system. When balanced, it shows up as creativity and adaptability; when out of balance, as restlessness or anxiety. Warm, regular routines and grounding, nourishing habits tend to support this constitution best.",
  },
  {
    primary: "Pitta",
    elements: "Fire · Water",
    vata: 24,
    pitta: 51,
    kapha: 25,
    description:
      "You lean predominantly Pitta — governed by Fire and Water. Sharp, driven, and naturally efficient, this constitution tends to thrive on cooling routines, measured pace, and calming therapies.",
    understanding:
      "Pitta governs transformation — digestion, metabolism, and mental focus. When balanced, it shows up as clarity and leadership; when out of balance, as irritability or overheating. Cooling foods, a measured pace, and time away from intensity tend to support this constitution best.",
  },
  {
    primary: "Kapha",
    elements: "Earth · Water",
    vata: 22,
    pitta: 26,
    kapha: 52,
    description:
      "You lean predominantly Kapha — governed by Earth and Water. Steady, calm, and naturally enduring, this constitution tends to thrive on stimulation, active movement, and lighter routines.",
    understanding:
      "Kapha governs structure and stability — the body's tissues, immunity, and steadiness of mind. When balanced, it shows up as calm endurance; when out of balance, as heaviness or inertia. Regular movement, variety, and lighter routines tend to support this constitution best.",
  },
];

/**
 * PLACEHOLDER tally: picks one of a few illustrative profiles based on how
 * many total selections were made across the quiz. Not real scoring — purely
 * so the result screen has something plausible-looking to render and review.
 */
export function calculateDosha(answers) {
  const answerCount = Object.values(answers).reduce(
    (sum, value) => sum + (Array.isArray(value) ? value.length : value !== undefined ? 1 : 0),
    0
  );
  return PLACEHOLDER_PROFILES[answerCount % PLACEHOLDER_PROFILES.length];
}

// Reference plates shown beside text questions. Illustrative context only —
// never selectable, never part of an answer.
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
    <div>
      <div className="flex items-start justify-between gap-4">
        <span className="font-eyebrow text-quiz-slate">Know Your Dosha</span>
        <ProgressDashes total={totalSteps} current={stepIndex} />
      </div>
      {/* Height reserved on the first question so the headline never jumps. */}
      <div className="mt-6 h-9">{showBack ? <BackArrow onClick={onBack} /> : null}</div>
    </div>
  );
}

function HintButton({ open, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-label="Hint: how to interpret this question"
      className={`w-7 h-7 mt-1.5 sm:mt-2 flex-shrink-0 rounded-full border border-wood font-serif italic text-[15px] leading-none flex items-center justify-center transition-colors focus-ring ${
        open ? "bg-wood text-ivory" : "text-wood hover:bg-wood/10"
      }`}
    >
      i
    </button>
  );
}

function QuestionHeadline({ question, hint, hintOpen, onToggleHint }) {
  return (
    <>
      {/* Capped near the left-column width so the hint sits beside the text,
          not flung out to the page margin. */}
      <div className="flex items-start gap-3 sm:gap-4 max-w-2xl">
        <h2 className="font-display-h1 quiz-question text-quiz-indigo flex-1">{question}</h2>
        {hint && <HintButton open={hintOpen} onToggle={onToggleHint} />}
      </div>
      {hintOpen && hint && (
        <div className="border-l-2 border-wood/50 pl-4 sm:pl-5 mt-5 max-w-2xl">
          <p className="font-sans text-quiz-slate text-sm leading-relaxed">{hint}</p>
        </div>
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
// OPTION VARIANTS
// ============================================================================

function TextOptionRows({ options, selected, onSelect }) {
  return (
    <div role="radiogroup" className="border-t border-charcoal/10">
      {options.map((option, idx) => {
        const isSelected = selected === option;
        return (
          <button
            key={idx}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onSelect(option)}
            className={`w-full text-left py-5 pl-4 pr-3 border-b border-charcoal/10 border-l-2 font-sans text-base leading-snug transition-colors focus-ring ${
              isSelected
                ? "border-l-olive text-olive font-medium"
                : "border-l-transparent text-charcoal hover:text-olive/70"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

function SelectAllRows({ options, selected, onToggle }) {
  return (
    <div role="group" className="border-t border-charcoal/10">
      {options.map((option, idx) => {
        const isSelected = selected.includes(option);
        return (
          <button
            key={idx}
            type="button"
            role="checkbox"
            aria-checked={isSelected}
            onClick={() => onToggle(option)}
            className="w-full flex items-center gap-3.5 text-left py-5 pl-1 pr-3 border-b border-charcoal/10 font-sans text-base leading-snug transition-colors focus-ring group"
          >
            <span
              className={`w-[18px] h-[18px] flex-shrink-0 border rounded-[3px] flex items-center justify-center transition-colors ${
                isSelected ? "bg-olive border-olive" : "border-charcoal/30 group-hover:border-olive/60"
              }`}
            >
              {isSelected && (
                <svg
                  className="w-3 h-3 text-ivory"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </span>
            <span className={isSelected ? "text-olive font-medium" : "text-charcoal"}>{option}</span>
          </button>
        );
      })}
    </div>
  );
}

function ReferencePanel() {
  return (
    <aside className="bg-beige rounded-brand p-5 sm:p-6">
      <p className="font-sans text-[11px] uppercase tracking-tracked text-wood/70">
        Visual representation for reference
      </p>
      <div className="grid grid-cols-2 gap-3 mt-4" aria-hidden="true">
        {REFERENCE_TILES.map((label) => (
          <figure key={label} className="m-0">
            <div className="aspect-[3/2] bg-ivory/70 border border-wood/15 rounded-[3px] flex items-center justify-center">
              <span className="font-sans text-[10px] uppercase tracking-tracked text-wood/40">Image</span>
            </div>
            <figcaption className="font-sans text-xs text-wood/80 mt-1.5">{label}</figcaption>
          </figure>
        ))}
      </div>
    </aside>
  );
}

function ImageOptionCards({ options, selected, onSelect }) {
  return (
    <div
      role="radiogroup"
      className="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-2 -mx-5 px-5 md:mx-0 md:px-0 md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {options.map((option) => {
        const isSelected = selected === option.label;
        return (
          <button
            key={option.label}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onSelect(option.label)}
            className={`shrink-0 w-[68%] sm:w-[240px] md:w-auto md:flex-1 snap-start text-left rounded-brand border-2 overflow-hidden transition-colors focus-ring ${
              isSelected ? "border-olive" : "border-charcoal/15 hover:border-olive/50"
            }`}
          >
            {/* Placeholder image — swap for a real <img src={option.image}> later. */}
            <div className="aspect-[3/2] bg-quiz-indigo/[0.06] border-b border-charcoal/10 flex items-center justify-center">
              <span className="font-sans text-[11px] uppercase tracking-tracked text-quiz-slate/70">
                Image
              </span>
            </div>
            <p
              className={`font-sans text-sm leading-snug px-3.5 py-3 ${
                isSelected ? "text-olive font-medium" : "text-charcoal"
              }`}
            >
              {option.label}
            </p>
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
    <div className="h-full flex flex-col py-5 md:py-8">
      <div className="flex items-start justify-between gap-4 shrink-0">
        <span className="font-eyebrow text-quiz-slate">Know Your Dosha</span>
        <ProgressDashes total={totalSteps} current={0} />
      </div>

      <div className="flex-1 min-h-0 flex flex-col items-center justify-center text-center overflow-y-auto">
        <h1 className="font-display-h1 quiz-question text-quiz-indigo max-w-xl">A little about you.</h1>
        <p className="font-sans text-quiz-slate text-base sm:text-lg leading-relaxed mt-5 max-w-md">
          There are no right or wrong answers. Choose the option that feels most natural to you.
        </p>
        <PrimaryButton onClick={onContinue} className="mt-10">
          Continue
        </PrimaryButton>
      </div>
    </div>
  );
}

// ============================================================================
// RESULT SCREEN — renders statically, no reveal/fade animation
// ============================================================================

function ResultScreen({ doshaResult }) {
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
            {doshaResult.primary}
          </h2>
          <p className="font-serif italic text-wood text-lg sm:text-xl mt-3">{doshaResult.elements}</p>

          <p className="font-sans text-charcoal text-base sm:text-lg leading-relaxed mt-6 max-w-2xl">
            {doshaResult.description}
          </p>

          {/* Percentage breakdown — one fill colour per Dosha, tan track */}
          <div className="mt-10 space-y-5 max-w-xl">
            {DOSHA_BARS.map(({ key, label, fill }) => (
              <div key={key}>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="font-sans font-medium text-charcoal text-sm">{label}</span>
                  <span className="font-sans text-quiz-slate text-sm">{doshaResult[key]}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-beige overflow-hidden">
                  <div
                    className={`h-full rounded-full ${fill}`}
                    style={{ width: `${doshaResult[key]}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="font-sans text-quiz-slate text-base leading-relaxed mt-10 max-w-2xl">
            {doshaResult.understanding}
          </p>

          <p className="font-serif italic text-charcoal text-lg sm:text-xl mt-10">
            Ready to understand your wellness journey?
          </p>

          <button
            type="button"
            className="btn-manrope uppercase w-full bg-olive text-ivory py-4 px-6 rounded-brand transition-colors hover:bg-olive/90 focus-ring mt-5"
          >
            Consult a Vaidya
          </button>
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
  const [doshaResult, setDoshaResult] = useState(null);

  const totalQuestions = doshaQuestions.length;
  const totalSteps = totalQuestions + 1; // intro + questions
  const currentQuestion = doshaQuestions[currentStep];
  const isLastQuestion = currentStep === totalQuestions - 1;

  const handleSelectSingle = (value) => {
    setAnswers((prev) => ({ ...prev, [currentStep]: value }));
    setShowError(false);
  };

  const handleToggleMulti = (value) => {
    setAnswers((prev) => {
      const current = Array.isArray(prev[currentStep]) ? prev[currentStep] : [];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [currentStep]: next };
    });
    setShowError(false);
  };

  const isCurrentAnswered = () => {
    const answer = answers[currentStep];
    return currentQuestion.type === "select-all"
      ? Array.isArray(answer) && answer.length > 0
      : answer !== undefined;
  };

  const handleNext = () => {
    if (!isCurrentAnswered()) {
      setShowError(true);
      return;
    }

    setShowError(false);
    setHintOpen(false);

    if (isLastQuestion) {
      setDoshaResult(calculateDosha(answers));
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

  const nextLabel = isLastQuestion ? "See Result" : "Next";
  const errorText =
    currentQuestion?.type === "select-all"
      ? "Select at least one option before continuing."
      : "Select an answer before continuing.";

  return (
    <section id="quiz" className="h-full w-full bg-bone overflow-hidden">
      <div className="h-full max-w-editorial mx-auto px-5 md:px-16">
        {isCompleted ? (
          <ResultScreen doshaResult={doshaResult} />
        ) : !started ? (
          <IntroScreen totalSteps={totalSteps} onContinue={() => setStarted(true)} />
        ) : (
          <div className="h-full flex flex-col py-5 md:py-8">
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

            {/* Only this region scrolls if a question overflows — the page never does. */}
            <div className="flex-1 min-h-0 overflow-y-auto pb-4 pr-1 md:pr-2 [scrollbar-gutter:stable]">
              {currentQuestion.type === "image-options" ? (
                <>
                  <div className="mt-8 sm:mt-10">
                    <QuestionHeadline
                      question={currentQuestion.question}
                      hint={currentQuestion.hint}
                      hintOpen={hintOpen}
                      onToggleHint={() => setHintOpen((o) => !o)}
                    />
                  </div>
                  <div className="mt-9 sm:mt-12">
                    <ImageOptionCards
                      options={currentQuestion.options}
                      selected={answers[currentStep]}
                      onSelect={handleSelectSingle}
                    />
                    {showError && (
                      <p role="alert" className="font-sans text-terracotta text-sm mt-5">
                        {errorText}
                      </p>
                    )}
                    <PrimaryButton onClick={handleNext} className="mt-8">
                      {nextLabel}
                    </PrimaryButton>
                  </div>
                </>
              ) : (
                <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-8 lg:gap-14 mt-8 sm:mt-10 items-start">
                  <div>
                    <QuestionHeadline
                      question={currentQuestion.question}
                      hint={currentQuestion.hint}
                      hintOpen={hintOpen}
                      onToggleHint={() => setHintOpen((o) => !o)}
                    />
                    <div className="mt-8 sm:mt-10">
                      {currentQuestion.type === "select-all" ? (
                        <SelectAllRows
                          options={currentQuestion.options}
                          selected={
                            Array.isArray(answers[currentStep]) ? answers[currentStep] : []
                          }
                          onToggle={handleToggleMulti}
                        />
                      ) : (
                        <TextOptionRows
                          options={currentQuestion.options}
                          selected={answers[currentStep]}
                          onSelect={handleSelectSingle}
                        />
                      )}
                    </div>
                    {showError && (
                      <p role="alert" className="font-sans text-terracotta text-sm mt-5">
                        {errorText}
                      </p>
                    )}
                    <PrimaryButton onClick={handleNext} className="mt-8">
                      {nextLabel}
                    </PrimaryButton>
                  </div>
                  <ReferencePanel />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
