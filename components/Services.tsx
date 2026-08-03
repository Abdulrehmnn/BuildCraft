import Image from "next/image";
import { Home, Building2, Hammer, Palette, Ruler, ClipboardList } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Residential Construction",
    desc: "Crafting dream homes with precision engineering and premium materials from single-family homes to luxury estates.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: Building2,
    title: "Commercial Construction",
    desc: "Building modern commercial spaces that drive growth. Office buildings, retail, and mixed-use developments.",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: Hammer,
    title: "Renovation & Remodeling",
    desc: "Transforming existing spaces with expert craftsmanship. Complete interior and exterior renovations.",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: Palette,
    title: "Interior Design",
    desc: "Creating stunning interiors that blend aesthetics with functionality. Customized design solutions for every space.",
    img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: Ruler,
    title: "Architecture & Planning",
    desc: "Innovative architectural designs that push boundaries while respecting environmental and structural principles.",
    img: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=800&auto=format&fit=crop",
  },
  {
    icon: ClipboardList,
    title: "Project Management",
    desc: "End-to-end project oversight ensuring timely budget adherence, and quality standards at every phase.",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <p className="mb-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-accent flex items-center justify-center gap-2">
          <span>—</span>
          <span>Our Services</span>
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-slate-900 leading-[1.1]">
          What We Offer
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base text-gray-500 leading-relaxed">
          Comprehensive construction services tailored to transform your
          ideas into extraordinary built environments.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-8 text-left sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="group bg-white rounded-2xl border border-slate-100/80 shadow-md transition-all duration-300 hover:shadow-2xl hover:shadow-slate-200/70 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                {/* Image container with hanging icon badge */}
                <div className="relative w-full">
                  <div className="relative h-52 w-full overflow-hidden rounded-t-2xl">
                    <Image
                      src={s.img}
                      alt={s.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Icon badge - White bg & yellow stroke icon in normal state; yellow bg & black stroke icon on hover */}
                  <div className="absolute bottom-0 left-6 translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-2xl  border-4 border-white text-accent shadow-md transition-all duration-300 group-hover:bg-accent group-hover:text-black group-hover:shadow-lg group-hover:shadow-amber-500/30 z-10">
                    <s.icon size={22} className="transition-colors duration-300" />
                  </div>
                </div>

                {/* Card body content */}
                <div className="px-6 pt-10 pb-2">
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-black transition-colors">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-gray-500 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>

              {/* Learn More link - hidden in normal state (Image 1), appears on hover (Image 2) */}
              <div className="px-6 pb-6 pt-3 min-h-[44px]">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-all duration-300 opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:text-accentDark"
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


