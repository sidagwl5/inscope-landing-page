import React from 'react';

const Logos = () => {
  const logos = [
    "GITHUB", "VERCEL", "FRAMER", "FIGMA", "NOTION", "REPLIT", "SUPABASE", "LINEAR", "RAYCAST"
  ];

  return (
    <section className="py-16 bg-background-dark/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <p className="text-center text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mb-12 font-sans">
          Trusted by high-growth engineering teams
        </p>
        <div className="relative w-full overflow-hidden mask-fade">
          <div className="flex items-center gap-16 md:gap-24 animate-marquee whitespace-nowrap">
            <div className="flex items-center gap-24 flex-shrink-0">
              {logos.map((logo, idx) => (
                <span key={idx} className="text-lg font-bold tracking-tighter text-white/50 hover:text-white transition-colors font-display">
                  {logo}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-24 flex-shrink-0">
              {logos.map((logo, idx) => (
                <span key={`dup-${idx}`} className="text-lg font-bold tracking-tighter text-white/50 hover:text-white transition-colors font-display">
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
