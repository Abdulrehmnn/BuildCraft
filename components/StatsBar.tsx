"use client";

import { useEffect, useState, useRef } from "react";

const stats = [
  { numericValue: 850, suffix: "+", label: "Projects Completed" },
  { numericValue: 25, suffix: "+", label: "Years Experience" },
  { numericValue: 200, suffix: "+", label: "Expert Team Members" },
  { numericValue: 98, suffix: "%", label: "Client Satisfaction" },
];

function CountUp({
  end,
  suffix = "",
  duration = 2200,
}: {
  end: number;
  suffix?: string;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime: number | null = null;

          const animateCount = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease-out cubic formula for smooth slowdown at the end
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOutProgress * end));

            if (progress < 1) {
              requestAnimationFrame(animateCount);
            } else {
              setCount(end);
            }
          };

          requestAnimationFrame(animateCount);
        }
      },
      { threshold: 0.25 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function StatsBar() {
  return (
    <section className="relative bg-[#090A0D] border-y border-white/[0.08] py-12 sm:py-16 text-white overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(600px,100vw)] h-[250px] bg-amber-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-2 gap-6 sm:gap-8 px-4 sm:px-6 text-center sm:grid-cols-4 lg:gap-12">
        {stats.map((s) => (
          <div key={s.label}>
            <p className="text-2xl sm:text-3xl font-bold text-accent lg:text-4xl">
              <CountUp end={s.numericValue} suffix={s.suffix} />
            </p>
            <p className="mt-1 text-xs sm:text-sm text-gray-400">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

