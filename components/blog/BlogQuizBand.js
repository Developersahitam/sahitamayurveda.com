import Link from "next/link";

/**
 * Closing band on blog pages → the Dosha assessment. The quiz result is what
 * will later drive personalised reading suggestions (/blog?dosha=vata etc.).
 */
export default function BlogQuizBand() {
  return (
    <section className="w-full bg-bark text-bone">
      <div className="max-w-editorial mx-auto px-5 md:px-16 py-14 md:py-20 grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-8 md:gap-16 items-end">
        <div className="flex flex-col gap-4">
          <p className="font-eyebrow text-gold tracking-tracked">Know your body type</p>
          <h2 className="font-serif font-bold text-bone text-[34px] sm:text-5xl leading-[1.02] tracking-tightest">
            Not sure what suits you? Start with your Dosha.
          </h2>
          <p className="font-body text-bone/80 max-w-[48ch]">
            A two-minute assessment shows your Prakriti — and which articles, foods and
            routines are likely to help you most.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3 md:justify-end">
          <Link
            href="/quiz"
            className="inline-flex items-center justify-center bg-bone text-bark font-manrope font-bold text-sm md:text-base uppercase tracking-button px-8 py-4 rounded-[6px] hover:bg-bone/90 focus-ring"
          >
            Take the assessment
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center border border-bone/40 text-bone font-manrope font-bold text-sm md:text-base uppercase tracking-button px-8 py-4 rounded-[6px] hover:bg-bone/10 focus-ring"
          >
            Book a consultation
          </Link>
        </div>
      </div>
    </section>
  );
}
