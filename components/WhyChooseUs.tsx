import { Award, Clock, Users, CreditCard, Shield, Zap } from "lucide-react";

const items = [
  {
    icon: Award,
    title: "Premium Quality",
    desc: "We use only the finest materials and proven construction methods to ensure lasting excellence.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    desc: "Our systematic approach guarantees project completion within the agreed timeline, every time.",
  },
  {
    icon: Users,
    title: "Expert Team",
    desc: "Our seasoned professionals bring decades of combined experience to every project we undertake.",
  },
  {
    icon: CreditCard,
    title: "Transparent Pricing",
    desc: "No hidden costs or surprises. We provide detailed estimates and maintain budget transparency.",
  },
  {
    icon: Shield,
    title: "Safety First",
    desc: "Industry-leading safety protocols protect our workers, clients, and communities on every job site.",
  },
  {
    icon: Zap,
    title: "Sustainable Building",
    desc: "Eco-conscious construction practices that minimize environmental impact without compromising quality.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative bg-[#090A0D] py-16 sm:py-20 lg:py-24 text-white overflow-hidden">
      {/* Subtle warm amber radial glow in background matching screenshot */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(850px,100vw)] h-[350px] sm:h-[550px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/12 via-amber-500/3 to-transparent blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Yellow Badge */}
        <div className="inline-flex items-center gap-2 rounded bg-accent px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.2em] text-black shadow-sm">
          <span>—</span>
          <span>Why Choose Us</span>
        </div>

        {/* Serif Heading */}
        <h2 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
          The BuildCraft Advantage
        </h2>

        {/* Subtitle */}
        <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base lg:text-lg text-slate-400 leading-relaxed px-2">
          What sets us apart from the competition and makes us the preferred
          choice for premium construction services.
        </p>

        {/* 6 Cards Grid */}
        <div className="mt-10 sm:mt-16 grid grid-cols-1 gap-5 sm:gap-6 text-left sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {items.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-white/[0.07] bg-[#13151F] p-6 sm:p-7 lg:p-8 transition-all duration-300 hover:border-amber-500/50 hover:bg-[#171511] hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/80"
            >
              {/* 3D 2-sided Icon Flip Box */}
              <div className="icon-flip-wrapper mb-5">
                <div className="icon-flip-box relative h-12 w-12 rounded-xl">
                  {/* Front Face (Normal) */}
                  <div className="icon-face-front absolute inset-0 flex items-center justify-center rounded-xl bg-[#382A17] border border-amber-500/20 text-accent shadow-sm">
                    <item.icon size={20} />
                  </div>
                  {/* Back Face (Hovered) */}
                  <div className="icon-face-back absolute inset-0 flex items-center justify-center rounded-xl bg-accent border border-accent text-[#1a1306] shadow-sm">
                    <item.icon size={20} />
                  </div>
                </div>
              </div>

              {/* Title - no color change on hover */}
              <h3 className="text-lg font-bold text-white">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-2.5 text-sm text-slate-400 leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

