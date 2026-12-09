import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function CTA() {
  return (
    <section className="bg-[#0A0A0C] py-16 sm:py-20 lg:py-24 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 sm:gap-10 px-4 sm:px-6 lg:px-12 md:flex-row md:items-center">
        
        {/* Left Column: Heading & Description */}
        <div className="max-w-xl text-left w-full">
          {/* Badge */}
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-accent flex items-center gap-2">
            <span>—</span>
            <span>START YOUR PROJECT TODAY</span>
          </p>

          {/* Title */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight">
            <span className="text-white block">Ready to Build</span>
            <span className="text-accent block mt-1">Something</span>
            <span className="text-accent block">Extraordinary?</span>
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-md text-sm sm:text-base text-gray-400 leading-relaxed">
            Let&apos;s discuss your project and bring your vision to life. Our
            team is ready to deliver excellence.
          </p>
        </div>

        {/* Right Column: CTA Action Buttons */}
        <div className="flex flex-col gap-3.5 w-full sm:w-[260px]">
          {/* Get Free Quote Button */}
          <Link
            href="/contact"
            className="flex items-center justify-center gap-2.5 rounded-lg bg-accent px-6 py-3.5 text-sm font-bold text-black shadow-[0_10px_25px_-5px_rgba(245,158,11,0.4)] transition-all duration-300 hover:bg-amber-400 hover:shadow-[0_12px_30px_-4px_rgba(245,158,11,0.6)] active:scale-95 cursor-pointer"
          >
            <span>Get Free Quote</span>
            <ArrowRight size={18} className="text-black" />
          </Link>

          {/* Phone Button (Hover turns text, icon & outline border yellow) */}
          <a
            href="tel:+15552345678"
            className="flex items-center justify-center gap-2.5 rounded-lg border border-white/25 bg-[#0e0e10] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:border-accent hover:text-accent active:scale-95 cursor-pointer group"
          >
            <Phone size={16} className="text-white fill-white transition-colors duration-300 group-hover:text-accent group-hover:fill-accent" />
            <span>+1 (555) 234-5678</span>
          </a>
        </div>

      </div>
    </section>
  );
}
