import React from 'react';

const Hero = () => {
  return (
    <section className="px-6 lg:px-20 pt-20 pb-32">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-16">
        <div className="w-full flex flex-col items-center text-center gap-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase font-sans">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            AI Core v2.0 Live
          </div>
          <h1 className="text-white high-impact-heading text-5xl lg:text-7xl leading-[1.05] max-w-5xl">
            The product development system for teams and agents
          </h1>
          <p className="text-slate-400 text-lg lg:text-xl leading-relaxed max-w-2xl font-normal">
            The high-performance workspace for precision product teams. Streamline your entire development lifecycle with an AI-first architecture.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button className="bg-primary text-white text-base font-bold px-8 py-4 rounded hover:bg-primary/90 transition-all flex items-center gap-2 tracking-wide font-display">
              Initiate system
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
            <button className="bg-transparent border border-white/10 text-white text-base font-bold px-8 py-4 rounded hover:bg-white/5 transition-all tracking-wide font-display">
              View demo
            </button>
          </div>
        </div>

        <div className="w-full max-w-5xl relative mt-12">
          <div className="rounded-xl border border-white/10 bg-surface/80 p-1 md:p-3 overflow-hidden shadow-2xl relative aspect-4-3">
            <div className="bg-background-dark rounded-lg border border-white/5 overflow-hidden dashboard-grid h-full flex flex-col">
              <div className="flex items-center justify-between border-b border-white/5 p-4 bg-surface/40">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-red-500"></span>
                    <span className="size-2 rounded-full bg-yellow-500"></span>
                    <span className="size-2 rounded-full bg-green-500"></span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-500 text-sm font-sans">
                    <span className="material-symbols-outlined text-base">folder</span>
                    <span>Development</span>
                    <span className="text-slate-700">/</span>
                    <span className="text-white font-semibold">Sprint 42</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white/5 rounded px-2 py-1 text-[10px] font-mono text-primary flex items-center gap-1 border border-primary/20">
                    <span className="size-1.5 rounded-full bg-primary animate-pulse"></span>
                    AGENT_ACTIVE
                  </div>
                  <span className="material-symbols-outlined text-slate-500">search</span>
                  <span className="material-symbols-outlined text-slate-500">notifications</span>
                </div>
              </div>
              <div className="flex-1 overflow-hidden flex">
                <div className="w-16 border-r border-white/5 flex flex-col items-center py-6 gap-6 text-slate-600">
                  <span className="material-symbols-outlined text-white">dashboard</span>
                  <span className="material-symbols-outlined">layers</span>
                  <span className="material-symbols-outlined">analytics</span>
                  <span className="material-symbols-outlined">auto_awesome</span>
                  <div className="mt-auto">
                    <span className="material-symbols-outlined">settings</span>
                  </div>
                </div>
                <div className="flex-1 p-6 grid grid-cols-12 gap-6 overflow-y-auto font-sans">
                  <div className="col-span-12 lg:col-span-8 flex flex-col gap-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-white text-xs font-bold uppercase tracking-widest font-display">Active Sprint</h3>
                      <button className="text-xs text-primary font-bold flex items-center gap-1 font-sans">
                        <span className="material-symbols-outlined text-sm">add</span> Add task
                      </button>
                    </div>
                    <div className="p-4 rounded border border-white/5 bg-surface/60 flex items-center justify-between group hover:border-primary/30 transition-all">
                      <div className="flex items-center gap-4">
                        <span className="material-symbols-outlined text-green-500 text-base">check_circle</span>
                        <div>
                          <div className="text-white text-sm font-semibold">Implement CRDT Engine for real-time sync</div>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-[10px] text-slate-500 font-mono">SYS-204</span>
                            <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-bold">CORE</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex -space-x-2">
                          <div className="size-6 rounded-full bg-slate-800 border border-background-dark"></div>
                          <div className="size-6 rounded-full bg-slate-700 border border-background-dark"></div>
                        </div>
                        <span className="material-symbols-outlined text-slate-600">more_vert</span>
                      </div>
                    </div>
                    <div className="p-4 rounded border border-primary/30 bg-primary/5 flex flex-col gap-3 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-1">
                        <div className="bg-primary/20 text-primary text-[8px] font-bold px-2 py-0.5 rounded-bl font-display uppercase">AI AGENT ACTION</div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <span className="material-symbols-outlined text-primary text-base animate-pulse">refresh</span>
                          <div>
                            <div className="text-white text-sm font-semibold">Auto-optimizing dependency graph for v2.1</div>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-[10px] text-slate-500 font-mono">SYS-210</span>
                              <span className="text-[10px] text-primary flex items-center gap-1 font-medium">
                                <span className="material-symbols-outlined text-[10px]">auto_awesome</span>
                                Agent Nova
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">Status: In Progress (84%)</div>
                      </div>
                      <div className="bg-white/5 h-1 rounded-full overflow-hidden">
                        <div className="bg-primary h-full w-[84%]"></div>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-white text-xs font-bold uppercase tracking-widest font-display">Agent Activity</h3>
                      <span className="material-symbols-outlined text-slate-500 text-sm">history</span>
                    </div>
                    <div className="flex flex-col gap-3">
                      <div className="p-3 rounded bg-white/[0.02] border border-white/5 flex gap-3">
                        <div className="size-2 mt-1.5 rounded-full bg-primary/80"></div>
                        <div className="flex flex-col gap-1">
                          <p className="text-[11px] text-slate-300 font-medium"><span className="text-primary font-semibold">Agent Nova</span> updated status of 4 tasks</p>
                          <p className="text-[10px] text-slate-500">2 minutes ago</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-primary/10 blur-[120px] rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
