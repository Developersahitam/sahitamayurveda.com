"use client";

import { useState } from "react";

/**
 * Corporate "brochure" block — the three health areas HR teams most often ask
 * about. Each card shows a short summary; "See more" expands the detail
 * (what we address, how we help, what the organisation can book) in place.
 */
const areas = [
  {
    id: "sleep-mental-wellbeing",
    label: "Mind",
    title: "Sleep & Mental Wellbeing",
    summary:
      "For restless nights, racing thoughts, work stress and the mental fatigue that quietly drains focus and energy.",
    image: "/images/treatments/shirodhara.jpg",
    imageAlt: "Shirodhara therapy — warm oil poured gently over the forehead",
    addresses: [
      "Difficulty switching off after work",
      "Disrupted or poor-quality sleep",
      "Persistent stress and mental overload",
      "Low energy, irritability and burnout signs",
    ],
    approach:
      "Calming Ayurvedic therapies, sleep-rhythm correction and mind–body practices help employees sleep more restoratively, manage pressure better and recover their clarity. Care begins with a physician assessment, so every recommendation fits the individual.",
    services: [
      "Stress & sleep awareness workshops",
      "Confidential one-to-one physician consultations",
      "Calming therapies — Shirodhara, Abhyanga, head massage",
      "Guided breathwork (pranayama) and relaxation sessions",
      "Personalised sleep and daily-routine plans",
    ],
  },
  {
    id: "spine-muscle-care",
    label: "Body",
    title: "Spine, Joint & Muscle Care",
    summary:
      "For desk-bound backs, stiff necks and shoulders, postural strain and the aches that come with long working hours.",
    image: "/images/treatments/pain-management.jpg",
    imageAlt: "Ayurvedic therapy for back and muscle pain",
    addresses: [
      "Lower-back and neck discomfort",
      "Shoulder, wrist and joint stiffness",
      "Postural strain from long hours at a desk",
      "Restricted mobility and recurring muscle tension",
    ],
    approach:
      "Condition-specific Ayurvedic therapies, therapeutic movement and simple at-desk routines aim to ease discomfort, support mobility and prevent strain from building up again — so relief carries on beyond the session.",
    services: [
      "Posture and musculoskeletal health screening",
      "Holistic pain management consultations",
      "Therapies — Abhyanga, Udvartana, Marma-based care",
      "Desk stretching and mobility sessions for teams",
      "Personalised home and workplace exercise guidance",
    ],
  },
  {
    id: "yoga-diet-lifestyle",
    label: "Lifestyle",
    title: "Yoga, Diet & Lifestyle",
    summary:
      "For the everyday habits behind energy, digestion, weight and long-term health — food, movement and routine.",
    image: "/images/treatments/diet-planning.jpg",
    imageAlt: "Personalised Ayurvedic diet planning",
    addresses: [
      "Irregular meals, acidity and poor digestion",
      "Weight gain and metabolic risk",
      "Sedentary routines and low fitness",
      "Unsustainable, one-size-fits-all health advice",
    ],
    approach:
      "Each employee's constitution (Prakriti) guides practical changes to food, movement and daily routine. Yoga, pranayama and personalised diet planning build habits people can actually keep.",
    services: [
      "Prakriti (body-type) and lifestyle assessments",
      "Personalised diet planning and gut reset guidance",
      "Weekly or on-site yoga and pranayama sessions",
      "Healthy eating and nutrition workshops",
      "Weight and metabolic wellness programmes",
    ],
  },
];

function Plus({ open }) {
  return (
    <span
      aria-hidden="true"
      className="relative inline-block w-3 h-3 shrink-0"
    >
      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-[1.5px] bg-current" />
      <span
        className={`absolute top-0 left-1/2 -translate-x-1/2 h-3 w-[1.5px] bg-current transition-transform duration-300 ${
          open ? "scale-y-0" : "scale-y-100"
        }`}
      />
    </span>
  );
}

function DetailList({ heading, items }) {
  return (
    <div className="flex flex-col gap-2">
      <h4 className="font-eyebrow text-wood tracking-tracked text-xs">
        {heading}
      </h4>
      <ul className="flex flex-col gap-1.5">
        {items.map((item) => (
          <li
            key={item}
            className="font-body text-taupe text-[15px] leading-snug flex gap-2.5"
          >
            <span
              aria-hidden="true"
              className="mt-[7px] w-1.5 h-1.5 rotate-45 border border-wood/60 shrink-0"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AreaCard({ area, index }) {
  const [open, setOpen] = useState(false);
  const panelId = `${area.id}-details`;

  return (
    <article
      id={area.id}
      className="bg-beige flex flex-col scroll-mt-24"
    >
      <img
        src={area.image}
        alt={area.imageAlt}
        className="w-full h-[220px] md:h-[240px] object-cover"
      />

      <div className="flex flex-col gap-3 p-6 md:p-7 flex-1">
        <div className="flex items-center gap-3">
          <span className="font-serif font-bold text-wood/70 text-3xl leading-none">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="font-eyebrow text-wood tracking-tracked text-xs">
            {area.label}
          </span>
        </div>

        <h3 className="font-serif font-bold text-deep-brown text-2xl md:text-[26px] leading-tight tracking-tightest">
          {area.title}
        </h3>
        <p className="font-body text-taupe text-[15px]">{area.summary}</p>

        <div
          id={panelId}
          hidden={!open}
          className={`${
            open ? "flex" : "hidden"
          } flex-col gap-5 pt-3 mt-1 border-t border-wood/15`}
        >
          <DetailList heading="What we address" items={area.addresses} />
          <div className="flex flex-col gap-2">
            <h4 className="font-eyebrow text-wood tracking-tracked text-xs">
              How we help
            </h4>
            <p className="font-body text-taupe text-[15px]">{area.approach}</p>
          </div>
          <DetailList heading="Services for your teams" items={area.services} />
          <a
            href="#enquire"
            className="self-start font-manrope font-bold text-xs uppercase tracking-button text-olive underline underline-offset-4 decoration-olive/40 hover:decoration-olive focus-ring"
          >
            Enquire about this programme
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="mt-auto pt-2 self-start inline-flex items-center gap-2.5 font-manrope font-bold text-sm uppercase tracking-button text-wood hover:text-deep-brown focus-ring"
        >
          {open ? "See less" : "See more"}
          <Plus open={open} />
        </button>
      </div>
    </article>
  );
}

export default function CorporateFocusAreas() {
  return (
    <section id="focus-areas" className="w-full bg-bone scroll-mt-24">
      <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px] flex flex-col gap-9">
        <div className="flex flex-col gap-4 max-w-[760px]">
          <span className="font-eyebrow text-wood tracking-tracked">
            Focus Areas
          </span>
          <h2 className="font-serif font-bold text-deep-brown text-4xl md:text-5xl leading-none tracking-tightest">
            WHAT YOUR PEOPLE NEED MOST
          </h2>
          <p className="font-body text-taupe">
            Three areas that shape how employees feel and perform every day.
            Open each one to see what we address, how we help and the services
            your teams can access.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {areas.map((area, i) => (
            <AreaCard key={area.id} area={area} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
