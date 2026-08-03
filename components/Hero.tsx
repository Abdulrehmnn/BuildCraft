"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── counter hook ────────────────────────────────────────────────
function useCountUp(target: number, duration = 1800, started: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    setCount(0);
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const eased =
        progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [started, target, duration]);

  return count;
}

// ─── individual stat item ─────────────────────────────────────────
type Stat = { value: number; suffix: string; label: string };

function StatItem({ stat, started }: { stat: Stat; started: boolean }) {
  const count = useCountUp(stat.value, 1800, started);
  return (
    <div className="flex flex-col justify-center">
      <p
        style={{
          fontFamily: "var(--font-inter), sans-serif",
          fontWeight: 900,
          color: "#E5A22E",
          fontSize: "clamp(2rem,4vw,3rem)",
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
        }}
      >
        {count}
        {stat.suffix}
      </p>
      <p className="mt-1 text-sm sm:text-base font-medium text-gray-400">
        {stat.label}
      </p>
    </div>
  );
}

// ─── stats data ───────────────────────────────────────────────────
const stats: Stat[] = [
  { value: 850, suffix: "+", label: "Projects Completed" },
  { value: 25, suffix: "+", label: "Years Experience" },
  { value: 200, suffix: "+", label: "Expert Team Members" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

// ─── Hero ─────────────────────────────────────────────────────────
export default function Hero() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect(); // only once
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="home"
      className="relative text-white flex flex-col justify-between overflow-hidden"
      style={{
        backgroundColor: "#0B0F17",
        minHeight: "90vh",
        paddingTop: "7rem",
      }}
    >
      {/* ── Background image ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url('https://images.unsplash.com/photo-1541976590-713941681591?q=80&w=2070&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
        {/* left-to-right dark overlay */}
        {/* left-to-right dark overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, rgba(11,15,23,0.85) 20%, rgba(11,15,23,0.55) 60%, rgba(11,15,23,0.3) 100%)",
          }}
        />
        {/* top-to-bottom dark overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, transparent 40%, rgba(7,10,15,0.85) 100%)",
          }}
        />
        {/* subtle warm/orange tint overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(229, 162, 46, 0.12)",
            mixBlendMode: "multiply",
          }}
        />
      </div>

      {/* ── Main content ── */}
      <div
        className="relative w-full mx-auto max-w-7xl px-6 lg:px-8"
        style={{ zIndex: 10, paddingBottom: "4rem", paddingTop: "2rem" }}
      >
        <div style={{ maxWidth: "48rem" }}>
          {/* Badge */}
          <div className="mb-6 flex flex-col gap-3 animate-fade-slide-up delay-100">
            <div
              style={{
                height: "4px",
                width: "48px",
                backgroundColor: "#E5A22E",
                borderRadius: "9999px",
              }}
            />
            <p
              className="text-xs sm:text-sm font-bold uppercase"
              style={{ color: "#E5A22E", letterSpacing: "0.2em" }}
            >
              Award-Winning Construction Company
            </p>
          </div>

          {/* Heading */}
          <h1
            className="font-serif font-extrabold text-white animate-fade-slide-up delay-200"
            style={{ fontSize: "clamp(2.4rem,5.5vw,4.5rem)", lineHeight: 1.15 }}
          >
            We Build{" "}
            <span
              style={{
                fontFamily: "var(--font-serif), serif",
                fontWeight: 800,
                color: "#E5A22E",
                position: "relative",
                display: "inline-block",
                borderBottom: "3.5px solid rgba(245, 192, 96, 0.5)",
                paddingBottom: "2px",
              }}
            >
              Your Vision
            </span>{" "}
            Into Reality
          </h1>

          {/* Subtitle */}
          <p
            className="mt-6 text-gray-300 font-normal animate-fade-slide-up delay-300"
            style={{
              fontSize: "clamp(1rem,1.6vw,1.2rem)",
              lineHeight: 1.75,
              maxWidth: "36rem",
            }}
          >
            From concept to completion, we deliver exceptional construction
            services backed by 25+ years of excellence, innovation, and
            unwavering commitment to quality.
          </p>

          {/* CTA buttons */}
          <div
            className="flex flex-wrap items-center gap-4 animate-fade-slide-up delay-400"
            style={{ marginTop: "2.5rem" }}
          >
            <Link
              href="/contact"
              className="group flex items-center gap-2 rounded-md font-bold text-black transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[inset_0_0_25px_8px_rgba(0,0,0,0.3),0_8px_20px_-2px_rgba(229,162,46,0.5)] active:scale-95"
              style={{
                backgroundColor: "#E5A22E",
                padding: "14px 28px",
                fontSize: "1rem",
              }}
            >
              <span>Start Your Project</span>
              <ArrowRight
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/projects"
              className="group flex items-center gap-3 rounded-md font-semibold text-white transition-all duration-300 active:scale-95"
              style={{
                border: "1px solid rgba(255,255,255,0.25)",
                backgroundColor: "rgba(255,255,255,0.05)",
                padding: "14px 28px",
                fontSize: "1rem",
              }}
            >
              <div
                className="flex items-center justify-center rounded-full transition-colors group-hover:bg-[#E5A22E] group-hover:text-black"
                style={{
                  width: "28px",
                  height: "28px",
                  backgroundColor: "rgba(229,162,46,0.2)",
                  color: "#E5A22E",
                }}
              >
                <Play size={13} className="fill-current ml-0.5" />
              </div>
              <span>View Our Work</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Stats bar ── */}
      <div
        ref={statsRef}
        className="relative w-full"
        style={{
          zIndex: 10,
          borderTop: "1px solid rgba(255,255,255,0.08)",
          backgroundColor: "rgba(7,10,15,0.92)",
          backdropFilter: "blur(8px)",
        }}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-8 lg:py-10">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:gap-12">
            {stats.map((s) => (
              <StatItem key={s.label} stat={s} started={statsVisible} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
