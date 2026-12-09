"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/lib/data";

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
    <section id="testimonials" className="bg-[#F5F5F7] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <p className="mb-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-accent flex items-center justify-center gap-2">
          <span>—</span>
          <span>Testimonials</span>
        </p>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-[1.1]">
          What Our Clients Say
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-gray-500 leading-relaxed px-2">
          Hear from the people who&apos;ve experienced the BuildCraft difference firsthand.
        </p>

        <div className="mt-10 sm:mt-12 overflow-hidden rounded-2xl">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="rounded-2xl bg-white px-5 py-8 sm:px-10 sm:py-12 shadow-sm border border-slate-100 text-center"
            >
              <div className="flex justify-center mb-5">
                <svg width="34" height="28" viewBox="0 0 34 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 28V17.6C0 11.947 1.893 7.28 5.68 3.6 9.467 0 14.507 0 20.8 0v5.6c-3.307 0-5.84.987-7.6 2.96C11.44 10.533 10.56 13.12 10.56 16.32H16V28H0Zm18 0V17.6c0-5.653 1.893-10.32 5.68-14C27.467 0 32.507 0 38.8 0v5.6c-3.307 0-5.84.987-7.6 2.96C29.44 10.533 28.56 13.12 28.56 16.32H34V28H18Z" fill="#F59E0B"/>
                </svg>
              </div>

              <div className="mb-5 flex justify-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
                ))}
              </div>

              <p className="italic text-slate-600 text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
                &ldquo;{current.quote}&rdquo;
              </p>

              <div className="mt-8 flex flex-col items-center gap-2">
                <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-slate-100 shadow-md">
                  <Image
                    src={current.img}
                    alt={current.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <p className="font-bold text-slate-900 text-sm">{current.name}</p>
                <p className="text-xs font-semibold text-accent">{current.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-500 shadow-sm transition hover:border-accent hover:text-accent"
          >
            <ChevronLeft size={18} />
          </button>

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
            className="flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-500 shadow-sm transition hover:border-accent hover:text-accent"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
