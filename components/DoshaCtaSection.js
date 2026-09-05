import Link from "next/link";

export default function DoshaCtaSection() {
  return (
    <section id="dosha" className="w-full bg-bark">
      <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px] flex flex-col gap-6 md:gap-9">
        <p className="font-manrope font-bold text-xs uppercase tracking-button text-gold">
          Know Your Dosha
        </p>

        <h2 className="font-serif font-bold text-bone text-4xl md:text-[52px] leading-none tracking-tightest max-w-[720px]">
          Discover your natural constitution.
        </h2>

        <p className="font-body text-beige max-w-[738px]">
          A few moments of self-discovery to understand the qualities that shape
          your natural constitution.
        </p>

        <div>
          <Link
            href="/quiz"
            className="inline-flex items-center justify-center bg-bone text-bark font-manrope font-bold text-xs uppercase tracking-button px-6 py-4 rounded-[6px] hover:bg-beige focus-ring transition-colors"
          >
            Begin Your Assessment
          </Link>
        </div>
      </div>
    </section>
  );
}
