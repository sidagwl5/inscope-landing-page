import React from "react";

const Methodology = () => {
  return (
    <section className="py-24 lg:py-32 px-6 lg:px-20 bg-background-dark">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 mb-20 text-center">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm font-sans">
            THE METHODOLOGY
          </h2>
          <h3 className="text-white high-impact-heading text-4xl lg:text-5xl leading-[1.1] max-w-3xl mx-auto">
            Engineered for focus. Built for absolute precision.
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
          <div className="bento-card md:col-span-2 md:row-span-2 group">
            <div className="absolute inset-0 neural-bg opacity-30"></div>
            <div className="relative h-full p-8 flex flex-col justify-end">
              <div className="mb-6 inline-flex p-4 rounded-xl border border-primary/20 bg-primary/5 text-primary">
                <span className="material-symbols-outlined text-4xl">
                  account_tree
                </span>
              </div>
              <h4 className="text-white high-impact-heading text-2xl mb-3">
                Roadmapping intelligence
              </h4>
              <p className="text-slate-400 font-normal leading-relaxed max-w-sm font-sans">
                Automated backlog grooming and prioritization powered by neural
                task clustering. System intelligence that adapts to your team's
                unique velocity.
              </p>
            </div>
          </div>
          <div className="bento-card group">
            <div className="relative h-full p-6 flex flex-col justify-end">
              <div className="mb-auto inline-flex p-3 rounded-lg border border-white/5 bg-white/5 text-primary">
                <span className="material-symbols-outlined">analytics</span>
              </div>
              <h4 className="text-white high-impact-heading text-lg mb-1">
                Velocity tracking
              </h4>
              <p className="text-slate-500 text-sm font-normal font-sans">
                Real-time throughput metrics & analytics.
              </p>
            </div>
          </div>
          <div className="bento-card group">
            <div className="relative h-full p-6 flex flex-col justify-end">
              <div className="mb-auto inline-flex p-3 rounded-lg border border-white/5 bg-white/5 text-primary">
                <span className="material-symbols-outlined">terminal</span>
              </div>
              <h4 className="text-white high-impact-heading text-lg mb-1">
                Developer tools
              </h4>
              <p className="text-slate-500 text-sm font-normal font-sans">
                Deep integration with your CLI workflows.
              </p>
            </div>
          </div>
          <div className="bento-card md:col-span-3 h-48 group">
            <div className="relative h-full p-8 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-2">
                <span className="material-symbols-outlined text-primary">
                  keyboard_command_key
                </span>
                <h4 className="text-white high-impact-heading text-xl">
                  Keyboard native interface
                </h4>
              </div>
              <p className="text-slate-400 font-normal leading-relaxed max-w-2xl font-sans">
                A command-first interface designed for power users. Navigate the
                entire development lifecycle without ever lifting your hands
                from the keys. Optimized for low-latency interactions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Methodology;
