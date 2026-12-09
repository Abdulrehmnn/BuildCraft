import Image from "next/image";
import { Linkedin, Twitter, Mail } from "lucide-react";
import { team } from "@/lib/data";

export default function Team() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 text-center">
        <p className="mb-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-accent flex items-center justify-center gap-2">
          <span>—</span>
          <span>Our Team</span>
        </p>

        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-[1.1]">
          Meet the Experts
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-gray-500 leading-relaxed px-2">
          Our talented team of professionals brings passion, expertise, and
          dedication to every project.
        </p>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div
              key={member.name}
              className="group relative overflow-hidden rounded-xl bg-white text-left transition-all duration-300"
            >
              <div
                className="relative w-full overflow-hidden rounded-t-xl"
                style={{ aspectRatio: "3/4" }}
              >
                <Image
                  src={member.img}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />

                {/* Soft gradient always on mobile so photo isn't flat */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:hidden" />
              </div>

              <div className="p-3 sm:p-4 bg-white">
                <p className="font-bold text-slate-900 text-sm">{member.name}</p>
                <p className="mt-0.5 text-sm font-semibold text-accent">{member.role}</p>
                {/* Bio always visible on mobile */}
                <p className="mt-2 text-xs text-slate-500 leading-snug lg:hidden">
                  {member.bio}
                </p>
                <div className="mt-3 flex items-center gap-2 lg:hidden">
                  <button type="button" aria-label="LinkedIn" className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-slate-600 hover:bg-accent hover:text-dark transition-all">
                    <Linkedin size={13} />
                  </button>
                  <button type="button" aria-label="Twitter" className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-slate-600 hover:bg-accent hover:text-dark transition-all">
                    <Twitter size={13} />
                  </button>
                  <button type="button" aria-label="Mail" className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-slate-600 hover:bg-accent hover:text-dark transition-all">
                    <Mail size={13} />
                  </button>
                </div>
              </div>

              {/* Desktop hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 via-50% to-transparent opacity-0 transition-all duration-400 group-hover:opacity-100 hidden lg:flex flex-col justify-end p-4 pb-6 z-10">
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
