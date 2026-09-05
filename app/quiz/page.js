import Navbar from "@/components/Navbar";
import DoshaQuizSection from "@/components/DoshaQuizSection";

export const metadata = {
  title: "Know Your Dosha | Sahitam Healthcare & Wellness",
  description:
    "A short self-assessment to discover your natural Ayurvedic constitution — Vata, Pitta, or Kapha.",
};

export default function QuizPage() {
  return (
    // Fixed to the viewport: the quiz is a single-screen experience with no
    // page-level scroll. Any overflow is handled inside DoshaQuizSection.
    <div className="fixed inset-0 flex flex-col overflow-hidden bg-bone">
      {/* Solid from load — no dark hero behind the bar on this route. */}
      <Navbar solid />

      {/* Spacer matching the fixed navbar's height so the quiz starts just below it. */}
      <div className="h-20 md:h-24 shrink-0" aria-hidden="true" />

      <main className="flex-1 min-h-0">
        <DoshaQuizSection />
      </main>
    </div>
  );
}
