import React from "react";
import { Check } from "lucide-react";

const Features = () => {
  return (
    <section className="py-20 lg:py-32 px-4 lg:px-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Main Spotlight Bento Card */}
        <div className="relative rounded-3xl border border-white/10 bg-surface/20 backdrop-blur-md overflow-hidden group">
          {/* Subtle glowing background aura */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-50 pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center relative z-10">
            {/* Text Content Area */}
            <div className="flex flex-col gap-8 p-8 md:p-12 lg:p-16">
              <div className="flex flex-col gap-4">
                <h2 className="text-primary font-bold tracking-[0.3em] uppercase text-sm font-sans flex items-center gap-2">
                  <span className="w-8 h-[1px] bg-primary"></span>
                  Core Capabilities
                </h2>
                <h3 className="text-white high-impact-heading text-3xl md:text-4xl lg:text-5xl leading-[1.1]">
                  Master the flow of information.
                </h3>
              </div>
              <p className="text-slate-400 text-lg font-normal leading-relaxed font-sans max-w-lg">
                Linearity is the enemy of progress. Our system uses
                multi-dimensional graphs to map dependencies, ensuring your team
                sees the full picture before writing a single line of code.
              </p>

              <ul className="flex flex-col gap-5 mt-4 font-sans max-w-md">
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 size-7 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 mt-0.5">
                    <Check
                      className="size-[14px] text-primary"
                      strokeWidth={3}
                    />
                  </div>
                  <span className="text-slate-200 font-medium leading-relaxed">
                    Real-time dependency mapping across all active repositories
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 size-7 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 mt-0.5">
                    <Check
                      className="size-[14px] text-primary"
                      strokeWidth={3}
                    />
                  </div>
                  <span className="text-slate-200 font-medium leading-relaxed">
                    Automated sprint balancing based on historical team velocity
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <div className="flex-shrink-0 size-7 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 mt-0.5">
                    <Check
                      className="size-[14px] text-primary"
                      strokeWidth={3}
                    />
                  </div>
                  <span className="text-slate-200 font-medium leading-relaxed">
                    Git-native integration flows with instant rollback support
                  </span>
                </li>
              </ul>
            </div>

            {/* Image Area - Overflowing Dashboard Effect */}
            <div className="relative h-full min-h-[400px] lg:min-h-[600px] w-full flex items-center justify-end overflow-hidden lg:overflow-visible pr-0 lg:pr-0 pl-8 lg:pl-0 pb-8 lg:pb-0">
              {/* Fade mask to make the image bleed into the background on the left */}
              <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-surface/20 to-transparent z-10 hidden lg:block"></div>

              <div className="relative w-[120%] lg:w-[130%] h-[90%] lg:translate-x-12 rounded-l-2xl border-y border-l border-white/10 shadow-2xl overflow-hidden bg-background-dark">
                <img
                  alt="System Interface Dashboard"
                  className="w-full h-full object-cover object-left"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOL9SSoI4LFg1NTxHlqrmCRqjuXajbSD_hfCsWquK99V--j-3AL3D0sqeFHsCf5Z42lPJMbuvFhGSuu9r9jrsrPfNFSI0N7sNvNmMmY6PUrknRxZkqH9UJidM7H8UjWxKe6eLepStAyHQASFYDimXEBE74IGucaSo7sAxQySaudcmMyLuFbGuoRYHSfhlHCu6NX5B-pGcBJad77aKEAccU55jlKRsDMNDpwM773JTgYgGyO-wI2ES8lFQsIBQKONl3yCFNurggq-k"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
