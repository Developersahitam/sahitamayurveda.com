const treatments = [
  {
    id: "panchakarma",
    title: "Classical Panchakarma",
    description:
      "The gold-standard five-fold Ayurvedic cleansing protocol. Gently eliminates deep-seated toxins (Ama), restores metabolic Agni, and rebalances vitiated doshas through sequential clinical purification.",
    image: "/images/homepage-treatment-1.jpg",
  },
  {
    id: "abhyanga",
    title: "Abhyanga Massage & Swedana",
    description:
      "Rhythmic, synchronized whole-body massage using warm dosha-specific medicated oils, followed by herbal steam infusion to enhance microcirculation and settle the nervous system.",
    image: "/images/treatments/abhyanga.jpg",
  },
  {
    id: "shirodhara",
    title: "Shirodhara",
    description:
      "A continuous, meditative stream of warm herbal oil poured over the forehead. Traditionally used to soothe chronic insomnia, mental fatigue, and restlessness of the mind.",
    image: "/images/treatments/shirodhara.jpg",
  },
];

export default function TreatmentsSection() {
  return (
    <section id="treatments" className="w-full bg-bone">
      <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px] flex flex-col gap-9">
        <h2 className="font-serif font-bold text-deep-brown text-4xl md:text-5xl lg:text-[64px] leading-none tracking-tightest">
          Curated Ayurvedic Therapies
        </h2>

        {/* Mobile: horizontal swipe (scroll-snap, no auto-advance). md+: 3-up grid.
            Sits inside the section's own padding — no edge bleed. */}
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:pb-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
          {treatments.map((item) => (
            <article
              key={item.id}
              className="bg-beige flex flex-col gap-6 p-6 md:p-[25px] w-[80%] shrink-0 snap-start md:w-auto"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full aspect-[3/4] object-cover object-top"
              />
              <h3 className="font-serif font-bold text-deep-brown text-[32px] md:text-[40px] leading-none tracking-tightest">
                {item.title}
              </h3>
              <p className="font-body text-deep-brown">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="flex justify-center pt-2">
          <a
            href="/treatments"
            className="inline-flex items-center justify-center w-[294px] max-w-full border border-wood text-wood font-manrope font-bold text-base uppercase tracking-button p-4 rounded-[6px] hover:bg-wood hover:text-bone focus-ring transition-colors"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
