import React from "react";

const Playground = () => {
  return (
    <section className="py-16 lg:py-32 px-6 lg:px-20 bg-background-dark">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 mb-20 text-center">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm font-sans">
            EXPERIENCE THE AGENT ENGINE
          </h2>
          <h3 className="text-white high-impact-heading text-3xl md:text-4xl lg:text-5xl leading-[1.1] max-w-3xl mx-auto">
            Playground with Visual Task Contrast
          </h3>
        </div>
        <div className="bg-surface/40 border border-white/5 rounded-2xl p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch min-h-[500px]">
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-slate-500 text-xs font-bold uppercase tracking-widest font-sans">
                Command Input
              </span>
              <h4 className="text-white font-display font-semibold">
                Initiate AI Agent actions
              </h4>
            </div>
            <div className="flex flex-col gap-3">
              <button className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-primary/5 transition-all text-left group">
                <span className="material-symbols-outlined text-primary text-xl">
                  auto_awesome
                </span>
                <span className="text-slate-300 group-hover:text-white text-sm font-medium font-sans">
                  Scan backlog for duplicates
                </span>
              </button>
              <button className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-primary/5 transition-all text-left group">
                <span className="material-symbols-outlined text-primary text-xl">
                  account_tree
                </span>
                <span className="text-slate-300 group-hover:text-white text-sm font-medium font-sans">
                  Map infrastructure dependencies
                </span>
              </button>
              <button className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-primary/5 transition-all text-left group">
                <span className="material-symbols-outlined text-primary text-xl">
                  speed
                </span>
                <span className="text-slate-300 group-hover:text-white text-sm font-medium font-sans">
                  Calculate team velocity delta
                </span>
              </button>
              <button className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-primary/5 transition-all text-left group">
                <span className="material-symbols-outlined text-primary text-xl">
                  terminal
                </span>
                <span className="text-slate-300 group-hover:text-white text-sm font-medium font-sans">
                  Generate deployment manifest
                </span>
              </button>
            </div>
            <div className="mt-auto p-4 rounded-xl border border-dashed border-white/10 flex items-center justify-center">
              <p className="text-slate-500 text-xs font-sans italic text-center">
                More presets coming soon in v2.1
              </p>
            </div>
          </div>
          <div className="lg:col-span-8 bg-background-dark/50 rounded-xl border border-white/5 overflow-hidden flex flex-col min-h-[460px]">
            <div className="flex items-center justify-between p-4 border-b border-white/5 bg-surface/40">
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-primary animate-pulse"></div>
                <span className="text-white text-xs font-bold uppercase tracking-widest font-display">
                  System Output
                </span>
              </div>
              <div className="flex gap-2">
                <div className="size-2 rounded-full bg-white/10"></div>
                <div className="size-2 rounded-full bg-white/10"></div>
              </div>
            </div>
            <div className="grid grid-cols-2 flex-1 h-full">
              <div className="border-r border-white/5 p-4 flex flex-col gap-4 playground-scroll overflow-y-auto bg-black/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest font-sans">
                    Backlog
                  </span>
                  <span className="px-1.5 py-0.5 rounded-full bg-white/5 text-slate-400 text-[10px] font-mono">
                    12 items
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="p-3 rounded bg-[#121214] border border-white/5 flex flex-col gap-2">
                    <div className="text-[11px] text-slate-300 font-medium font-sans">
                      Fix race condition in auth middleware
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] text-slate-600 font-mono uppercase">
                        TASK-402
                      </span>
                      <span className="size-3.5 rounded-full border border-white/10"></span>
                    </div>
                  </div>
                  <div className="p-3 rounded bg-[#121214] border border-white/5 flex flex-col gap-2">
                    <div className="text-[11px] text-slate-300 font-medium font-sans">
                      Migrate legacy S3 buckets to CDN
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] text-slate-600 font-mono uppercase">
                        TASK-405
                      </span>
                      <span className="size-3.5 rounded-full border border-white/10"></span>
                    </div>
                  </div>
                  <div className="p-3 rounded bg-primary/5 border border-primary/20 flex flex-col gap-2 relative overflow-hidden">
                    <div className="absolute inset-0 bg-primary/5 animate-pulse"></div>
                    <div className="relative text-[11px] text-primary font-bold font-sans">
                      Processing sync logic...
                    </div>
                    <div className="relative flex justify-between items-center">
                      <span className="text-[9px] text-primary/60 font-mono uppercase">
                        AGENT_ACTION
                      </span>
                      <span className="material-symbols-outlined text-[10px] text-primary animate-spin">
                        refresh
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-4 flex flex-col gap-4 bg-primary/[0.01] playground-scroll overflow-y-auto">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest font-sans">
                    Done
                  </span>
                  <span className="px-1.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-mono">
                    94%
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="p-3 rounded bg-[#1c2128] border border-white/10 flex flex-col gap-2 shadow-sm">
                    <div className="text-[11px] text-slate-100 font-medium font-sans">
                      Setup staging environment
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] text-slate-500 font-mono uppercase">
                        TASK-398
                      </span>
                      <span className="material-symbols-outlined text-primary text-[16px] font-bold">
                        check_circle
                      </span>
                    </div>
                  </div>
                  <div className="p-3 rounded bg-[#1c2128] border border-white/10 flex flex-col gap-2 shadow-sm">
                    <div className="text-[11px] text-slate-100 font-medium font-sans">
                      Audit security groups
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] text-slate-500 font-mono uppercase">
                        TASK-395
                      </span>
                      <span className="material-symbols-outlined text-primary text-[16px] font-bold">
                        check_circle
                      </span>
                    </div>
                  </div>
                  <div className="p-3 rounded border border-primary/20 bg-[#1c2431] flex flex-col gap-2">
                    <div className="text-[11px] text-white font-medium font-sans">
                      Optimized DB query latency
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] text-primary font-mono uppercase">
                        AUTO_FIXED
                      </span>
                      <span className="material-symbols-outlined text-primary text-[16px] font-bold">
                        check_circle
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Playground;
