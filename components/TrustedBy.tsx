const logos = [
  "Worldwide Corp",
  "GreenCore",
  "Cornerstone",
  "GlobalBuild",
  "SteelPeak",
];

export default function TrustedBy() {
  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="mb-6 sm:mb-8 text-center text-xs sm:text-sm font-semibold uppercase tracking-widest text-gray-400">
          Trusted By Industry Leaders
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-12 gap-y-4 sm:gap-y-6">
          {logos.map((logo) => (
            <span
              key={logo}
              className="text-base sm:text-lg font-bold text-gray-300 grayscale"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
