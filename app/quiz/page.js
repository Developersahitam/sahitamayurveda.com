import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import DoshaQuizSection from "@/components/DoshaQuizSection";

export const metadata = pageMetadata({
  title: "Know Your Dosha — Ayurvedic Body-Type Quiz | Sa-Hitam Ayurveda",
  description:
    "A short Ayurvedic self-assessment from Sa-Hitam Ayurveda to discover your natural constitution — Vata, Pitta, or Kapha.",
  path: "/quiz",
});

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
