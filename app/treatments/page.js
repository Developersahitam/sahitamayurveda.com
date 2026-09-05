import Navbar from "@/components/Navbar";

// Real treatment menu. Images are still placeholders. No pricing yet — do not
// add any until the client confirms final numbers. Rows render grouped by
// `category`, in array order, and the roman numeral index counts across the
// whole list. `includes` / `duration` may be null — the sub-block is omitted
// entirely in that case (see TreatmentRow).
const treatments = [
  {
    category: "Signature Ayurvedic Therapies",
    name: "Full Body Keraliya Ayurvedic Massage",
    sanskritName: "Abhyanga",
    description:
      "A traditional Ayurvedic full-body oil massage that nourishes the body tissues, relieves stiffness and promotes deep relaxation and well-being.",
    includes: "Full Body Abhyanga, Head Massage, Foot Massage, Herbal Steam.",
    duration: "60 MIN",
    benefits: [
      "Relieves stress & fatigue",
      "Improves sleep & relaxation",
      "Nourishes skin & body tissues",
      "Improves circulation & mobility",
      "Balances Vata & restores vitality",
    ],
    image: "/images/treatments/abhyanga.jpg",
  },
  {
    category: "Signature Ayurvedic Therapies",
    name: "Shirodhara",
    sanskritName: "The Flow of Tranquillity",
    description:
      "A deeply calming Ayurvedic therapy where a continuous stream of warm medicated oil is poured over the forehead.",
    includes: "Head & Face Preparation, Shirodhara, Gentle Head Massage.",
    duration: "45 MIN",
    benefits: [
      "Mental relaxation & calmness",
      "Better quality of sleep",
      "Relief from stress & mental fatigue",
      "Relaxation of head, neck & sensory system",
      "Inner balance & well-being",
    ],
    image: "/images/treatments/shirodhara.jpg",
  },
  {
    category: "Signature Ayurvedic Therapies",
    name: "Full Body Ayurvedic Scrub",
    sanskritName: "Udvartana / Herbal Body Scrub",
    description:
      "A traditional herbal powder application and massage that gently exfoliates, detoxifies and revitalizes the skin and body.",
    includes: "Full Body Herbal Scrub, Ayurvedic Massage, Herbal Steam.",
    duration: "60 MIN",
    benefits: [
      "Removes dead skin cells",
      "Leaves skin smoother & refreshed",
      "Supports healthy skin circulation",
      "Reduces feeling of heaviness",
      "Traditionally used to support healthy body composition",
    ],
    image: "/images/treatments/udvartana.jpg",
  },
  {
    category: "Signature Ayurvedic Therapies",
    name: "Ayurvedic Face Pack",
    sanskritName: "Radiance. Rejuvenation. Balance.",
    description:
      "A complete Ayurvedic facial therapy that cleanses, nourishes and revitalizes your skin, leaving it naturally bright, fresh and glowing.",
    includes: "Ayurveda Facial, Feet Reflexology Massage, Head Massage.",
    duration: "45-60 MIN",
    benefits: [
      "Deeply cleanses & nourishes skin",
      "Improves complexion & glow",
      "Relieves stress & facial tension",
      "Promotes relaxation",
      "Enhances overall wellbeing",
    ],
    image: "/images/treatments/face-pack.jpg",
  },
  {
    category: "Signature Ayurvedic Therapies",
    name: "Feet Reflexology Massage",
    sanskritName: "Relax. Restore. Revive.",
    description:
      "A therapeutic massage of the feet focusing on pressure points that correspond to different organs and systems of the body.",
    includes: null,
    duration: "30 MIN",
    benefits: [
      "Improves circulation",
      "Relieves stress & fatigue",
      "Supports better sleep",
      "Promotes overall balance",
    ],
    image: "/images/treatments/feet-reflexology.jpg",
  },
  {
    category: "Signature Ayurvedic Therapies",
    name: "Head Massage",
    sanskritName: "Calm Mind. Clear Thoughts.",
    description:
      "A soothing Ayurvedic head massage that relaxes the scalp, neck and shoulders, promoting mental clarity and deep relaxation.",
    includes: null,
    duration: "30 MIN",
    benefits: [
      "Relaxes mind & body",
      "Relieves headache & tension",
      "Improves sleep quality",
      "Enhances focus & clarity",
    ],
    image: "/images/treatments/head-massage.jpg",
  },
  {
    category: "Personalised Wellness Programs",
    name: "Customised Body Detox",
    sanskritName: "Cleanse. Rebalance. Rejuvenate.",
    description:
      "A personalised detox program to eliminate accumulated toxins (Ama), reset metabolism and restore the body's natural balance using Ayurvedic therapies, medicines and guidance.",
    includes: null,
    duration: null,
    benefits: [
      "Eliminates toxins & impurities",
      "Improves digestion & metabolism",
      "Enhances energy & vitality",
      "Supports clear skin & better sleep",
      "Restores natural balance",
    ],
    image: "/images/treatments/body-detox.jpg",
  },
  {
    category: "Personalised Wellness Programs",
    name: "Gut Reset",
    sanskritName: "Heal Your Gut. Heal Your Body.",
    description:
      "A holistic approach to heal and strengthen your digestive system, restore gut flora balance and improve absorption for better immunity, energy and overall well-being.",
    includes: null,
    duration: null,
    benefits: [
      "Improves digestion & nutrient absorption",
      "Reduces bloating, acidity & constipation",
      "Balances gut microbiome",
      "Strengthens immunity",
      "Enhances overall well-being",
    ],
    image: "/images/treatments/gut-reset.jpg",
  },
  {
    category: "Personalised Wellness Programs",
    name: "Holistic Pain Management",
    sanskritName: "Move Freely. Live Fully.",
    description:
      "Ayurvedic solutions for acute and chronic pain conditions such as back pain, joint pain, arthritis, neck pain, spondylitis and more — addressing the root cause, not just symptoms.",
    includes: null,
    duration: null,
    benefits: [
      "Reduces pain & inflammation",
      "Improves mobility & flexibility",
      "Strengthens muscles & joints",
      "Enhances quality of life",
      "Long-term relief & prevention of recurrence",
    ],
    image: "/images/treatments/pain-management.jpg",
  },
  {
    category: "Personalised Wellness Programs",
    name: "Customised & Target Oriented Diet Planning",
    sanskritName: "Eat Right. Live Right.",
    description:
      "Personalised diet plans based on your Prakriti (body type), health goals and lifestyle to nourish your body, balance doshas and support long-term wellness.",
    includes: null,
    duration: null,
    benefits: [
      "Supports your health goals",
      "Balances doshas naturally",
      "Improves digestion & metabolism",
      "Enhances energy & immunity",
      "Sustainable & easy to follow",
    ],
    image: "/images/treatments/diet-planning.jpg",
  },
  {
    category: "Personalised Wellness Programs",
    name: "Weight Loss Treatments",
    sanskritName: "Healthy Weight. Happy You.",
    description:
      "Safe, effective and sustainable Ayurvedic programs to achieve healthy weight loss by improving metabolism, digestion and lifestyle habits.",
    includes: null,
    duration: null,
    benefits: [
      "Promotes healthy & sustainable weight loss",
      "Boosts metabolism",
      "Controls cravings & improves digestion",
      "Enhances energy & confidence",
      "Supports overall well-being",
    ],
    image: "/images/treatments/weight-loss.jpg",
  },
];

function toRoman(num) {
  const map = [
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let out = "";
  for (const [value, symbol] of map) {
    while (num >= value) {
      out += symbol;
      num -= value;
    }
  }
  return out;
}

export const metadata = {
  title: "Treatment Menu | Sahitam Healthcare & Wellness",
  description:
    "The full library of classical Ayurvedic therapies offered at Sahitam, grouped by focus.",
};

function TreatmentRow({ treatment, index }) {
  return (
    <article className="flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap items-start gap-x-8 gap-y-6">
      {/* Tablet/desktop: roman numeral in its own fixed-width column, top-aligned
          with the image. On mobile the index moves inline into the heading. */}
      <div className="hidden md:block md:w-12 lg:w-16 shrink-0 font-serif text-4xl lg:text-5xl leading-none text-deep-brown">
        {toRoman(index)}
      </div>

      {/*
        Mobile: name + sanskrit name, then the image, then description + sub-box —
        one column, matching the desktop text order but with the image dropped
        below the name instead of beside it.
        md+: image moves into a fixed left column beside the stacked text.
      */}
      <div className="flex-1 min-w-0 flex flex-col md:grid md:grid-cols-[210px_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-5">
        {/* Name + sanskrit name */}
        <div className="md:col-start-2 md:row-start-1 flex flex-col">
          <h3 className="font-sans font-bold text-2xl md:text-xl text-deep-brown leading-snug">
            {/* Mobile only: index sits inline before the name, e.g. "1) …". */}
            <span className="md:hidden">{index}){" "}</span>
            {treatment.name}
          </h3>
          <p className="font-sans italic text-sm text-wood mt-1">
            {treatment.sanskritName}
          </p>
        </div>

        {/*
          Source art is portrait (~2:3). A 3:4 box crops it only slightly, so the
          therapy image reads whole instead of being sliced top-and-bottom by
          object-cover. object-top keeps the ritual action (the oil pour) in frame.
        */}
        <img
          src={treatment.image}
          alt=""
          className="w-full md:w-[210px] aspect-[3/4] object-cover object-top rounded-[2px] mt-3 md:mt-0 md:col-start-1 md:row-start-1 md:row-span-2 md:self-start"
        />

        {/* Description + nested Includes / Duration sub-box */}
        <div className="md:col-start-2 md:row-start-2 md:self-start flex flex-col">
          <p className="font-body text-taupe mt-3 md:mt-4 max-w-[48ch]">
            {treatment.description}
          </p>

          {/* Only shown when there is something to show — several programs have
              neither an Includes list nor a fixed Duration. */}
          {(treatment.includes || treatment.duration) && (
            <div className="mt-4 bg-beige rounded-brand p-4 md:p-5 flex flex-col gap-3">
              {treatment.includes && (
                <div>
                  <p className="font-sans font-bold text-xs uppercase tracking-[0.08em] text-deep-brown">
                    Includes
                  </p>
                  <p className="font-sans text-sm text-taupe mt-1">
                    {treatment.includes}
                  </p>
                </div>
              )}
              {treatment.duration && (
                <div>
                  <p className="font-sans font-bold text-xs uppercase tracking-[0.08em] text-deep-brown">
                    Duration
                  </p>
                  <p className="font-sans text-sm text-taupe mt-1">
                    {treatment.duration}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Benefits — right sidebar on lg, full-width block below on md, stacked on mobile */}
      <div className="w-full lg:w-[240px] shrink-0 md:border-t md:border-taupe/25 md:pt-6 lg:border-t-0 lg:pt-0 lg:border-l lg:border-taupe/25 lg:pl-8">
        <h4 className="font-serif font-bold text-xl text-deep-brown mb-4">
          Benefits
        </h4>
        <ul className="flex flex-col gap-3">
          {treatment.benefits.map((benefit, i) => (
            <li key={i} className="flex items-start gap-2.5">
              {/* Quiet dash marker — fixed-width column so every marker lines
                  up regardless of how many lines the benefit text wraps to. */}
              <span
                aria-hidden="true"
                className="shrink-0 w-3 text-center font-sans text-sm text-wood select-none"
              >
                &ndash;
              </span>
              <span className="font-sans text-sm text-taupe">{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function TreatmentsPage() {
  // Group by category, preserving first-seen order.
  const categories = [];
  treatments.forEach((t) => {
    let group = categories.find((c) => c.name === t.category);
    if (!group) {
      group = { name: t.category, items: [] };
      categories.push(group);
    }
    group.items.push(t);
  });

  // 1-based index per treatment, counted across the whole list. Rendered as a
  // roman numeral on tablet/desktop and as "{n})" inline with the name on mobile.
  const indexByRef = new Map(treatments.map((t, i) => [t, i + 1]));

  return (
    <div className="min-h-screen bg-bone text-deep-brown">
      <Navbar solid />

      <main className="pt-24 md:pt-28 pb-24 md:pb-32">
        <div className="max-w-editorial mx-auto px-5 md:px-16">
          {/* Page header */}
          <header className="text-center pt-8 md:pt-12">
            <h1 className="font-display-h1 text-deep-brown">Treatment Menu</h1>
            <p className="font-eyebrow text-taupe tracking-[0.2em] mt-4">
              Beyond Relief. Towards Balance.
            </p>
          </header>

          <hr className="mt-10 md:mt-12 border-0 border-t border-taupe/25" />

          {/* Category groups */}
          <div className="mt-14 md:mt-16">
            {categories.map((cat) => (
              <section key={cat.name} className="mt-20 first:mt-0">
                <h2 className="font-display-h3 text-deep-brown">{cat.name}</h2>

                <div className="mt-10">
                  {cat.items.map((t, i) => (
                    <div key={t.name}>
                      {i > 0 && (
                        <hr className="my-10 md:my-12 border-0 border-t border-taupe/20" />
                      )}
                      <TreatmentRow treatment={t} index={indexByRef.get(t)} />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
