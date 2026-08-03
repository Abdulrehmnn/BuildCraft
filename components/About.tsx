import Image from "next/image";
import { Check, ArrowRight } from "lucide-react";

const points = [
  "Licensed and insured professionals",
  "Comprehensive project planning",
  "Sustainable building practices",
  "State-of-the-art equipment",
  "24/7 project monitoring",
  "Industry-leading warranty",
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column: Image with Floating Badge */}
          <div className="relative mx-auto lg:mx-0 w-full max-w-lg lg:max-w-none pr-4 pb-20 sm:pr-8 sm:pb-24">
            <div className="relative h-[360px] sm:h-[440px] w-full overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1000&auto=format&fit=crop"
                alt="Construction planning"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* 25+ Years of Excellence Floating Badge - Shifted further down */}
            <div className="absolute bottom-0 right-2 sm:right-3 transform translate-y-16 sm:translate-y-22 rounded-2xl bg-accent p-5 sm:p-6 text-black shadow-2xl shadow-amber-500/35 flex flex-col items-center justify-center min-w-[130px] sm:min-w-[140px] text-center z-10">
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-none">
                25+
              </span>
              <span className="mt-1.5 text-xs sm:text-sm font-semibold leading-tight">
                Years of
              </span>
              <span className="text-xs sm:text-sm font-extrabold leading-tight">
                Excellence
              </span>
            </div>
          </div>

          {/* Right Column: Content */}
          <div className="flex flex-col justify-center">
            <p className="mb-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-accent flex items-center gap-2">
              <span>—</span>
              <span>About BuildCraft</span>
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1]">
              Building the Future
              <br />
              <span className="text-accent">With Excellence</span>
            </h2>

            <p className="mt-6 text-base text-slate-600 leading-relaxed">
              Since 1999, BuildCraft has been at the forefront of the
              construction industry, delivering premium projects that stand the
              test of time. Our team of expert architects, engineers, and
              project managers work seamlessly to transform your vision into
              architectural masterpieces.
            </p>

            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              We combine cutting-edge technology with time-tested craftsmanship
              to create spaces that inspire, function beautifully, and exceed
              expectations at every level.
            </p>

            {/* Points Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-6">
              {points.map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="mt-10">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-bold text-black shadow-lg shadow-amber-500/20 transition-all duration-300 hover:bg-accentDark hover:shadow-amber-500/30 hover:-translate-y-0.5"
              >
                <span>Discover More</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

