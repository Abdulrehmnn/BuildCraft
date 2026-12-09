"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/data";

const filters = ["All", "Commercial", "Residential", "Hospitality"];

export default function Portfolio() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="bg-gray-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
        <p className="mb-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-accent flex items-center justify-center gap-2">
          <span>—</span>
          <span>Our Portfolio</span>
        </p>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-[1.1]">
          Featured Projects
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-gray-500 leading-relaxed px-2">
          Explore our portfolio of completed projects showcasing our
          commitment to quality, innovation, and architectural excellence.
        </p>

        <div className="mt-8 sm:mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
          {filters.map((f) => {
            const isActive = active === f;
            return (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`relative rounded-full px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-bold transition-colors duration-200 active:scale-95 ${
                  isActive
                    ? "text-slate-950"
                    : "bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 rounded-full bg-accent shadow-lg shadow-amber-500/25"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="mt-10 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-6 text-left sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((p) => (
              <div
                key={p.id}
                className="group relative aspect-[4/5] sm:aspect-square w-full overflow-hidden rounded-2xl sm:rounded-[26px] bg-slate-900 shadow-md transition-all duration-500 hover:shadow-2xl hover:shadow-slate-400/40 hover:-translate-y-1.5"
              >
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Always visible on mobile; stronger on hover/desktop */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent opacity-90 lg:opacity-0 transition-opacity duration-300 lg:group-hover:opacity-100" />

                <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
                  <span className="inline-block rounded-lg bg-[#f59e0b] px-3 py-1 text-[11px] sm:text-xs font-extrabold text-black shadow-md">
                    {p.category}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 z-10 transform translate-y-0 opacity-100 transition-all duration-300 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                    {p.title}
                  </h3>

                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                    <MapPin size={14} className="text-[#f59e0b] shrink-0" />
                    <span>{p.location}</span>
                  </p>

                  <div className="mt-3 sm:mt-4 flex items-center gap-6 border-t border-white/15 pt-3">
                    <div>
                      <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                        Area
                      </span>
                      <span className="text-xs font-bold text-white">
                        {p.area}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                        Year
                      </span>
                      <span className="text-xs font-bold text-white">
                        {p.year}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 sm:mt-14">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2.5 rounded-lg border border-slate-900 bg-white px-6 sm:px-7 py-3 text-sm font-bold text-slate-900 shadow-sm transition-all duration-300 hover:border-accent hover:text-accent"
          >
            <span>View All Projects</span>
            <ArrowRight size={18} className="text-slate-900 transition-colors duration-300 group-hover:text-accent" />
          </a>
        </div>
      </div>
    </section>
  );
}
