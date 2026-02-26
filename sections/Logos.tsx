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
    <section className="py-16 bg-background-dark/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="flex flex-col gap-4 mb-16 text-center relative z-10">
          <h2 className="text-primary font-bold tracking-[0.3em] uppercase text-sm font-sans">
            PARTNERS
          </h2>
          <h3 className="text-white high-impact-heading text-4xl lg:text-5xl leading-[1.1] max-w-3xl mx-auto">
            Trusted by high-growth engineering teams
          </h3>
        </div>
        <div className="relative w-full overflow-hidden mask-fade">
          <div className="flex items-center gap-16 md:gap-24 animate-marquee whitespace-nowrap">
            <div className="flex items-center gap-24 flex-shrink-0">
              {logos.map((logo, idx) => (
                <span
                  key={idx}
                  className="text-lg font-bold tracking-tighter text-white/50 hover:text-white transition-colors font-display"
                >
                  {logo}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-24 flex-shrink-0">
              {logos.map((logo, idx) => (
                <span
                  key={`dup-${idx}`}
                  className="text-lg font-bold tracking-tighter text-white/50 hover:text-white transition-colors font-display"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Logos;
