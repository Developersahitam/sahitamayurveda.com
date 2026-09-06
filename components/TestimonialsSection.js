"use client";

import { useState, useEffect, useRef } from "react";

const testimonials = [
  {
    id: "test-1",
    quote:
      "After visiting several healthcare centers over the years, this was one of the few places where I felt the focus was genuinely on patient care. The doctors took the time to understand my concerns, explained the purpose of each therapy, and never made me feel rushed.",
    name: "Abhishek Patil",
    location: "Google Review",
  },
  {
    id: "test-2",
    quote:
      "Had a very good experience at Sahitam Ayurveda Hospital. Dr. Jishnu and Dr. Poorna are friendly, knowledgeable, and genuinely care about their patients. The staff is supportive, and the overall environment is clean and peaceful.",
    name: "Shubhangi Boyane",
    location: "Google Review",
  },
  {
    id: "test-3",
    quote:
      "Excellent experience at Sahitam Ayurveda Hospital! Dr. Jishnu and Dr. Poorna are highly knowledgeable, caring, and approachable. The treatment was personalised, and the yoga classes were peaceful and very effective.",
    name: "Shreyas Jadhav",
    location: "Google Review",
  },
];

function TestimonialCard({ item }) {
  return (
    <figure className="flex flex-1 flex-col gap-4 border border-deep-brown rounded-[16px] p-4">
      <div className="flex flex-1 flex-col">
        <span
          aria-hidden="true"
          className="font-serif font-normal text-lotus/40 text-6xl leading-[0.7] mb-1 select-none"
        >
          &ldquo;
        </span>
        <blockquote className="font-sans italic font-medium text-[17px] leading-normal text-wood">
          {item.quote}
        </blockquote>
      </div>

      <hr className="border-0 border-t border-wood/50 w-16" />

      <figcaption className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex items-center justify-center w-[42px] h-[42px] rounded-full bg-beige text-wood font-sans font-medium text-sm shrink-0"
        >
          {item.name.charAt(0)}
        </span>
        <span className="font-sans font-medium text-sm text-deep-brown leading-tight">
          <span className="block">{item.name}</span>
          <span className="block text-taupe">{item.location}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function TestimonialsSection() {
  const scrollerRef = useRef(null);
  const resumeRef = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = (index) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
  };

  // Mobile only: auto-advance on a loop. Pauses while the reader is swiping and
  // resumes ~12s after they stop, so an unfinished read is never yanked away.
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      const el = scrollerRef.current;
      if (!el) return;
      const current = Math.round(el.scrollLeft / el.clientWidth);
      goTo((current + 1) % testimonials.length);
    }, 9000);
    return () => clearInterval(id);
  }, [paused]);

  // Keep the dots in sync with whatever the reader has swiped to.
  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setActive(Math.round(el.scrollLeft / el.clientWidth));
  };

  const holdAutoplay = () => {
    setPaused(true);
    clearTimeout(resumeRef.current);
    resumeRef.current = setTimeout(() => setPaused(false), 12000);
  };

  useEffect(() => () => clearTimeout(resumeRef.current), []);

  return (
    <section className="w-full bg-bone">
      <div className="max-w-editorial mx-auto px-5 md:px-16 py-10 md:py-[43px] flex flex-col items-center gap-9">
        <h2 className="font-serif font-bold text-deep-brown text-3xl md:text-[40px] leading-none tracking-tightest text-center">
          Words from Those We Have Guided
        </h2>

        {/* md+ (tablet / desktop): 3-up grid — unchanged */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 w-full">
          {testimonials.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>

        {/* Mobile: one card at a time — auto-rotates on a loop, and is also
            swipeable so an unfinished quote can be scrolled back to. */}
        <div className="md:hidden w-full">
          <div
            ref={scrollerRef}
            onScroll={handleScroll}
            onTouchStart={holdAutoplay}
            onPointerDown={holdAutoplay}
            className="flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((item) => (
              <div key={item.id} className="flex w-full shrink-0 snap-start">
                <TestimonialCard item={item} />
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-2 mt-5">
            {testimonials.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === active}
                onClick={() => {
                  holdAutoplay();
                  goTo(i);
                }}
                className={`h-2 rounded-full transition-all ${
                  i === active ? "w-6 bg-wood" : "w-2 bg-wood/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
