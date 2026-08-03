import Image from "next/image";
import { Linkedin, Twitter, Mail } from "lucide-react";

const team = [
  {
    name: "Jonathan Mitchell",
    role: "CEO & Founder",
    bio: "25+ years leading landmark construction projects across North America.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Sarah Chen",
    role: "Lead Architect",
    bio: "Award-winning architect with a passion for sustainable modern design.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Michael Rodriguez",
    role: "Chief Engineer",
    bio: "Structural engineering expert overseeing complex builds worldwide.",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Emily Thompson",
    role: "Project Director",
    bio: "Delivers projects on time and budget with meticulous attention to detail.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=600&auto=format&fit=crop",
  },
];

export default function Team() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 text-center">

        {/* Badge */}
        <p className="mb-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-accent flex items-center justify-center gap-2">
          <span>—</span>
          <span>Our Team</span>
        </p>

        {/* Heading */}
        <h2 className="font-serif text-4xl sm:text-5xl font-bold text-slate-900 leading-[1.1]">
          Meet the Experts
        </h2>

        {/* Subtitle */}
        <p className="mx-auto mt-4 max-w-xl text-base text-gray-500 leading-relaxed">
          Our talented team of professionals brings passion, expertise, and
          dedication to every project.
        </p>

        {/* 4-column grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div
              key={member.name}
              className="group relative overflow-hidden rounded-xl bg-white text-left transition-all duration-300"
            >
              {/* Portrait Photo */}
              <div
                className="relative w-full overflow-hidden rounded-t-xl"
                style={{ aspectRatio: "3/4" }}
              >
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Name & Role below photo */}
              <div className="p-3 bg-white">
                <p className="font-bold text-slate-900 text-sm">{member.name}</p>
                <p className="mt-0.5 text-sm font-semibold text-accent">{member.role}</p>
              </div>

              {/* Hover Gradient Overlay: Fades smoothly upwards from bottom to transparent */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 via-50% to-transparent opacity-0 transition-all duration-400 group-hover:opacity-100 flex flex-col justify-end p-4 pb-6 z-10">
                {/* Social Icons (Non-functional click effect) */}
                <div className="flex items-center gap-2 mb-2 translate-y-2 transition-transform duration-300 group-hover:translate-y-0">
                  <button
                    type="button"
                    aria-label="LinkedIn"
                    className="flex h-7 w-7 items-center justify-center rounded-md bg-white/20 text-white hover:bg-accent hover:text-dark active:scale-90 transition-all cursor-pointer"
                  >
                    <Linkedin size={13} />
                  </button>
                  <button
                    type="button"
                    aria-label="Twitter"
                    className="flex h-7 w-7 items-center justify-center rounded-md bg-white/20 text-white hover:bg-accent hover:text-dark active:scale-90 transition-all cursor-pointer"
                  >
                    <Twitter size={13} />
                  </button>
                  <button
                    type="button"
                    aria-label="Mail"
                    className="flex h-7 w-7 items-center justify-center rounded-md bg-white/20 text-white hover:bg-accent hover:text-dark active:scale-90 transition-all cursor-pointer"
                  >
                    <Mail size={13} />
                  </button>
                </div>

                {/* Bio text (No name inside hover) */}
                <p className="text-xs text-slate-300 leading-snug translate-y-2 transition-transform duration-300 delay-75 group-hover:translate-y-0">
                  {member.bio}
                </p>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
