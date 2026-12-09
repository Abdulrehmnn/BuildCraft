import Image from "next/image";
import { Home, Building2, Hammer, Palette, Ruler, ClipboardList } from "lucide-react";
import { services as serviceData } from "@/lib/data";

const iconMap = {
  residential: Home,
  commercial: Building2,
  renovation: Hammer,
  interior: Palette,
  architecture: Ruler,
  management: ClipboardList,
} as const;

const services = serviceData.map((s) => ({
  ...s,
  icon: iconMap[s.id as keyof typeof iconMap],
}));

export default function Services() {
  return (
    <section id="services" className="bg-gray-50 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
        <p className="mb-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-accent flex items-center justify-center gap-2">
          <span>—</span>
          <span>Our Services</span>
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-[1.1]">
          What We Offer
        </h2>
        <p className="mx-auto mt-4 sm:mt-5 max-w-xl text-sm sm:text-base text-gray-500 leading-relaxed px-2">
          Comprehensive construction services tailored to transform your
          ideas into extraordinary built environments.
        </p>

        <div className="mt-10 sm:mt-14 grid grid-cols-1 gap-6 sm:gap-8 text-left sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="group bg-white rounded-2xl border border-slate-100/80 shadow-md transition-all duration-300 hover:shadow-2xl hover:shadow-slate-200/70 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                <div className="relative w-full">
                  <div className="relative h-44 sm:h-52 w-full overflow-hidden rounded-t-2xl">
                    <Image
                      src={s.img}
                      alt={s.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="absolute bottom-0 left-5 sm:left-6 translate-y-1/2 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-white border-4 border-white text-accent shadow-md transition-all duration-300 group-hover:bg-accent group-hover:text-black group-hover:shadow-lg group-hover:shadow-amber-500/30 z-10">
                    <s.icon size={22} className="transition-colors duration-300" />
                  </div>
                </div>

                <div className="px-5 sm:px-6 pt-10 pb-2">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-black transition-colors">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-gray-500 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>

              {/* Always visible on mobile/touch; hover reveal on desktop */}
              <div className="px-5 sm:px-6 pb-6 pt-3 min-h-[44px]">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-all duration-300 opacity-100 translate-y-0 lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 hover:text-accentDark"
                >
                  <span>Learn More</span>
                  <span className="text-base transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
