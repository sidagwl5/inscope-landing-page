import React from "react";

const Logos = () => {
  const logos = [
    "GITHUB",
    "VERCEL",
    "FRAMER",
    "FIGMA",
    "NOTION",
    "REPLIT",
    "SUPABASE",
    "LINEAR",
    "RAYCAST",
  ];

  return (
    <section className="py-20 lg:py-32 bg-background-dark">
      <div className="max-w-7xl mx-auto px-4 lg:px-20">
        <div className="flex flex-col gap-4 mb-8 md:mb-16 text-center relative z-10">
          <h2 className="text-primary font-bold tracking-[0.3em] uppercase text-xs sm:text-sm font-sans">
            PARTNERS
          </h2>
          <h3 className="text-white high-impact-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[1.1] max-w-3xl mx-auto">
            Trusted by high-growth engineering teams
          </h3>
        </div>
      </div>

      <div className="relative w-full overflow-hidden mask-fade">
        {/* First Row: Left-to-Right */}
        <div className="flex items-center animate-marquee whitespace-nowrap mb-0">
          <div className="flex items-center flex-shrink-0">
            {logos.map((logo, idx) => (
              <div
                key={idx}
                className="w-48 h-24 md:w-64 md:h-32 border-l border-y gradient-border-logo flex items-center justify-center hover:bg-white/5 transition-colors group cursor-default"
              >
                <span className="text-xl font-bold tracking-tighter text-white/50 group-hover:text-white transition-colors font-display">
                  {logo}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center flex-shrink-0">
            {logos.map((logo, idx) => (
              <div
                key={`dup-${idx}`}
                className="w-48 h-24 md:w-64 md:h-32 border-l border-y gradient-border-logo flex items-center justify-center hover:bg-white/5 transition-colors group cursor-default"
              >
                <span className="text-xl font-bold tracking-tighter text-white/50 group-hover:text-white transition-colors font-display">
                  {logo}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Second Row: Right-to-Left (Reverse) */}
        <div className="flex items-center animate-marquee-reverse whitespace-nowrap">
          <div className="flex items-center flex-shrink-0">
            {[...logos].reverse().map((logo, idx) => (
              <div
                key={`rev-${idx}`}
                className="w-48 h-24 md:w-64 md:h-32 border-l border-b gradient-border-logo flex items-center justify-center hover:bg-white/5 transition-colors group cursor-default"
              >
                <span className="text-xl font-bold tracking-tighter text-white/50 group-hover:text-white transition-colors font-display">
                  {logo}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center flex-shrink-0">
            {[...logos].reverse().map((logo, idx) => (
              <div
                key={`rev-dup-${idx}`}
                className="w-48 h-24 md:w-64 md:h-32 border-l border-b gradient-border-logo flex items-center justify-center hover:bg-white/5 transition-colors group cursor-default"
              >
                <span className="text-xl font-bold tracking-tighter text-white/50 group-hover:text-white transition-colors font-display">
                  {logo}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Logos;
