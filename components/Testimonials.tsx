"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote:
      "BuildCraft transformed our vision into reality. Their attention to detail and commitment to excellence made our corporate headquarters a landmark building. Truly exceptional work.",
    name: "David Harrison",
    role: "CEO, Harrison Enterprises",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop",
  },
  {
    quote:
      "Working with BuildCraft was an outstanding experience. They delivered our luxury residential project ahead of schedule and under budget. The quality of craftsmanship is unmatched.",
    name: "Amanda Collins",
    role: "Real Estate Developer",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
  },
  {
    quote:
      "Their innovative approach to construction and project management set them apart. BuildCraft handled our mixed-use development with professionalism and precision from start to finish.",
    name: "Robert Chen",
    role: "Director, Pacific Holdings",
    img: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=200&auto=format&fit=crop",
  },
];

const variants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 160 : -160,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -160 : 160,
    opacity: 0,
  }),
};

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = () => {
    setDirection(1);
    setIndex((i) => (i + 1) % testimonials.length);
  };
  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[index];

  return (
    <section id="testimonials" className="bg-[#F5F5F7] py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">

        {/* Badge */}
        <p className="mb-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-accent flex items-center justify-center gap-2">
          <span>—</span>
          <span>Testimonials</span>
        </p>

        {/* Heading */}
        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-slate-900 leading-[1.1]">
          What Our Clients Say
        </h2>

        {/* Subtitle */}
        <p className="mx-auto mt-4 max-w-xl text-base text-gray-500 leading-relaxed">
          Hear from the people who&apos;ve experienced the BuildCraft difference firsthand.
        </p>

        {/* Card with Smooth Slide Animation */}
        <div className="mt-12 overflow-hidden rounded-2xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="rounded-2xl bg-white px-10 py-12 shadow-sm border border-slate-100 text-center"
            >
              {/* Gold Quote Icon */}
              <div className="flex justify-center mb-5">
                <svg width="34" height="28" viewBox="0 0 34 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 28V17.6C0 11.947 1.893 7.28 5.68 3.6 9.467 0 14.507 0 20.8 0v5.6c-3.307 0-5.84.987-7.6 2.96C11.44 10.533 10.56 13.12 10.56 16.32H16V28H0Zm18 0V17.6c0-5.653 1.893-10.32 5.68-14C27.467 0 32.507 0 38.8 0v5.6c-3.307 0-5.84.987-7.6 2.96C29.44 10.533 28.56 13.12 28.56 16.32H34V28H18Z" fill="#F59E0B"/>
                </svg>
              </div>

              {/* 5 Stars */}
              <div className="mb-5 flex justify-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
                ))}
              </div>

              {/* Quote Text */}
              <p className="italic text-slate-600 text-base leading-relaxed max-w-lg mx-auto">
                &ldquo;{current.quote}&rdquo;
              </p>

              {/* Avatar + Name */}
              <div className="mt-8 flex flex-col items-center gap-2">
                <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-slate-100 shadow-md">
                  <Image
                    src={current.img}
                    alt={current.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="font-bold text-slate-900 text-sm">{current.name}</p>
                <p className="text-xs font-semibold text-accent">{current.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-500 shadow-sm transition hover:border-accent hover:text-accent"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dot Indicators */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-6 bg-accent"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-500 shadow-sm transition hover:border-accent hover:text-accent"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
