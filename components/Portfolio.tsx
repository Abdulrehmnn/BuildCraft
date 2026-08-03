"use client";

import { useState } from "react";
import Image from "next/image";
import { MapPin, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const filters = ["All", "Commercial", "Residential", "Hospitality"];

const projects = [
  {
    id: "skyline-tower",
    title: "Skyline Tower",
    category: "Commercial",
    location: "Manhattan, NY",
    area: "450,000 sq ft",
    year: "2024",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "oasis-residence",
    title: "The Oasis Residence",
    category: "Residential",
    location: "Beverly Hills, CA",
    area: "12,500 sq ft",
    year: "2023",
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "horizon-business",
    title: "Horizon Business Park",
    category: "Commercial",
    location: "Chicago, IL",
    area: "280,000 sq ft",
    year: "2023",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "grand-resort",
    title: "Grand Resort & Spa",
    category: "Hospitality",
    location: "Miami, FL",
    area: "180,000 sq ft",
    year: "2024",
    img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "modern-loft",
    title: "Modern Loft Interior",
    category: "Residential",
    location: "New York, NY",
    area: "4,200 sq ft",
    year: "2023",
    img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "metro-mall",
    title: "Metro Shopping Mall",
    category: "Commercial",
    location: "Austin, TX",
    area: "350,000 sq ft",
    year: "2024",
    img: "https://images.unsplash.com/photo-1567449303078-57ad995bd301?q=80&w=800&auto=format&fit=crop",
  },
];

export default function Portfolio() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6 text-center">
        {/* Section Header Badge */}
        <p className="mb-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-accent flex items-center justify-center gap-2">
          <span>—</span>
          <span>Our Portfolio</span>
        </p>

        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-slate-900 leading-[1.1]">
          Featured Projects
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-base text-gray-500 leading-relaxed">
          Explore our portfolio of completed projects showcasing our
          commitment to quality, innovation, and architectural excellence.
        </p>

        {/* Filter Buttons with Animated Sliding Indicator */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {filters.map((f) => {
            const isActive = active === f;
            return (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`relative rounded-full px-6 py-2.5 text-sm font-bold transition-colors duration-200 active:scale-95 ${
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

        {/* Filtered Grid with Pure In-Place Opacity Fade Animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="mt-12 grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((p) => (
              <div
                key={p.id}
                className="group relative aspect-square w-full overflow-hidden rounded-[26px] bg-slate-900 shadow-md transition-all duration-500 hover:shadow-2xl hover:shadow-slate-400/40 hover:-translate-y-1.5"
              >
                {/* Project Image */}
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Orange Pill Category Badge at Top-Left */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-block rounded-lg bg-[#f59e0b] px-3.5 py-1 text-xs font-extrabold text-black shadow-md">
                    {p.category}
                  </span>
                </div>

                {/* Bottom Content Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10 transform translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <h3 className="text-xl font-bold text-white leading-snug">
                    {p.title}
                  </h3>

                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                    <MapPin size={14} className="text-[#f59e0b] shrink-0" />
                    <span>{p.location}</span>
                  </p>

                  {/* Area & Year Stats Row */}
                  <div className="mt-4 flex items-center gap-6 border-t border-white/15 pt-3">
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

        {/* View All Projects Button - yellow border & text on hover */}
        <div className="mt-14">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2.5 rounded-lg border border-slate-900 bg-white px-7 py-3 text-sm font-bold text-slate-900 shadow-sm transition-all duration-300 hover:border-accent hover:text-accent"
          >
            <span>View All Projects</span>
            <ArrowRight size={18} className="text-slate-900 transition-colors duration-300 group-hover:text-accent" />
          </a>
        </div>
      </div>
    </section>
  );
}



