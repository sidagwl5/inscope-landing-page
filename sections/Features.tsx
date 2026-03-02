import React from "react";
import { Check } from "lucide-react";

const Features = () => {
  return (
    <section className="py-20 lg:py-32 px-4 lg:px-20 overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-0 items-center">
          {/* Text Content Area */}
          <div className="flex flex-col gap-6 lg:gap-8 lg:pr-12">
            <div className="flex flex-col gap-4">
              <h2 className="text-primary font-bold tracking-[0.3em] uppercase text-xs sm:text-sm font-sans flex items-center gap-2">
                <span className="w-8 h-[1px] bg-primary"></span>
                Core Capabilities
              </h2>
              <h3 className="text-white high-impact-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[1.1]">
                Master the flow of information.
              </h3>
            </div>
            <p className="text-slate-400 text-base sm:text-lg font-normal leading-relaxed font-sans max-w-lg">
              Linearity is the enemy of progress. Our system uses
              multi-dimensional graphs to map dependencies, ensuring your team
              sees the full picture before writing a single line of code.
            </p>

            <ul className="flex flex-col gap-4 sm:gap-5 mt-2 sm:mt-4 font-sans max-w-md">
              <li className="flex items-start gap-4">
                <div className="flex-shrink-0 size-7 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 mt-0.5">
                  <Check className="size-[14px] text-primary" strokeWidth={3} />
                </div>
                <span className="text-slate-200 text-sm md:text-base font-medium leading-relaxed">
                  Real-time dependency mapping across all active repositories
                </span>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex-shrink-0 size-7 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 mt-0.5">
                  <Check className="size-[14px] text-primary" strokeWidth={3} />
                </div>
                <span className="text-slate-200 text-sm md:text-base font-medium leading-relaxed">
                  Automated sprint balancing based on historical team velocity
                </span>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex-shrink-0 size-7 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 mt-0.5">
                  <Check className="size-[14px] text-primary" strokeWidth={3} />
                </div>
                <span className="text-slate-200 text-sm md:text-base font-medium leading-relaxed">
                  Git-native integration flows with instant rollback support
                </span>
              </li>
            </ul>
          </div>

          {/* Image Area - Overflowing Dashboard Effect */}
          <div className="relative h-[300px] sm:h-[400px] lg:h-full lg:min-h-[600px] w-full mt-8 lg:mt-0 flex items-center justify-center lg:justify-end overflow-hidden lg:overflow-visible rounded-2xl lg:rounded-none">
            <div className="relative w-full lg:w-[130%] h-full lg:h-[90%] lg:translate-x-12 lg:rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
              <img
                alt="System Interface Dashboard"
                className="w-full h-full object-cover lg:object-left object-center"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOL9SSoI4LFg1NTxHlqrmCRqjuXajbSD_hfCsWquK99V--j-3AL3D0sqeFHsCf5Z42lPJMbuvFhGSuu9r9jrsrPfNFSI0N7sNvNmMmY6PUrknRxZkqH9UJidM7H8UjWxKe6eLepStAyHQASFYDimXEBE74IGucaSo7sAxQySaudcmMyLuFbGuoRYHSfhlHCu6NX5B-pGcBJad77aKEAccU55jlKRsDMNDpwM773JTgYgGyO-wI2ES8lFQsIBQKONl3yCFNurggq-k"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
