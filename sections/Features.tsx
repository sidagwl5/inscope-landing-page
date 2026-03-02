import React from "react";

const Features = () => {
  return (
    <section className="py-16 lg:py-32 px-4 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative rounded-xl overflow-hidden border border-white/10 group aspect-video">
              <img
                alt="System Interface"
                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOL9SSoI4LFg1NTxHlqrmCRqjuXajbSD_hfCsWquK99V--j-3AL3D0sqeFHsCf5Z42lPJMbuvFhGSuu9r9jrsrPfNFSI0N7sNvNmMmY6PUrknRxZkqH9UJidM7H8UjWxKe6eLepStAyHQASFYDimXEBE74IGucaSo7sAxQySaudcmMyLuFbGuoRYHSfhlHCu6NX5B-pGcBJad77aKEAccU55jlKRsDMNDpwM773JTgYgGyO-wI2ES8lFQsIBQKONl3yCFNurggq-k"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
            </div>
          </div>
          <div className="order-1 lg:order-2 flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <h2 className="text-primary font-bold tracking-[0.3em] uppercase text-sm font-sans">
                CORE CAPABILITIES
              </h2>
              <h3 className="text-white high-impact-heading text-3xl md:text-4xl lg:text-5xl leading-[1.1]">
                Master the flow of information.
              </h3>
            </div>
            <p className="text-slate-400 text-lg font-normal leading-relaxed font-sans">
              Linearity is the enemy of progress. Our system uses
              multi-dimensional graphs to map dependencies, ensuring your team
              sees the full picture before writing a single line of code.
            </p>
            <ul className="flex flex-col gap-4 mt-4 font-sans">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-xl">
                  check_circle
                </span>
                <span className="text-slate-200 font-medium">
                  Real-time dependency mapping
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-xl">
                  check_circle
                </span>
                <span className="text-slate-200 font-medium">
                  Automated sprint balancing
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-xl">
                  check_circle
                </span>
                <span className="text-slate-200 font-medium">
                  Git-native integration flow
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
