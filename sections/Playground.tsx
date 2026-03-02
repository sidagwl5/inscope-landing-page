"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Network,
  Gauge,
  Terminal,
  Loader2,
  CheckCircle2,
} from "lucide-react";

type TaskStatus = "backlog" | "processing" | "done";

interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  ticketId: string;
  isAgentAction?: boolean;
}

const initialBacklog: Task[] = [
  {
    id: "1",
    title: "Fix race condition in auth middleware",
    status: "backlog",
    ticketId: "TASK-402",
  },
  {
    id: "2",
    title: "Migrate legacy S3 buckets to CDN",
    status: "backlog",
    ticketId: "TASK-405",
  },
];

const initialDone: Task[] = [
  {
    id: "3",
    title: "Setup staging environment",
    status: "done",
    ticketId: "TASK-398",
  },
  {
    id: "4",
    title: "Audit security groups",
    status: "done",
    ticketId: "TASK-395",
  },
  {
    id: "5",
    title: "Optimized DB query latency",
    status: "done",
    ticketId: "AUTO_FIXED",
    isAgentAction: true,
  },
];

const Playground = () => {
  const [backlog, setBacklog] = useState<Task[]>(initialBacklog);
  const [done, setDone] = useState<Task[]>(initialDone);
  const [activeActionId, setActiveActionId] = useState<string | null>(null);

  const handleAction = (
    actionId: string,
    actionTitle: string,
    actionDesc: string,
  ) => {
    if (activeActionId) return; // Prevent multiple actions at once

    setActiveActionId(actionId);

    // 1. Add the processing task to the backlog
    const newAgentTask: Task = {
      id: `agent-${Date.now()}`,
      title: actionDesc,
      status: "processing",
      ticketId: "AGENT_ACTION",
      isAgentAction: true,
    };

    setBacklog((prev) => [...prev, newAgentTask]);

    // 2. Simulate processing delay
    setTimeout(() => {
      // Remove from backlog
      setBacklog((prev) => prev.filter((t) => t.id !== newAgentTask.id));

      // Add to done as completed
      setDone((prev) => [
        ...prev,
        { ...newAgentTask, status: "done", title: `Completed: ${actionTitle}` },
      ]);

      setActiveActionId(null);
    }, 2000); // 2 second mock delay
  };

  return (
    <section className="py-20 lg:py-32 px-4 lg:px-20 bg-background-dark overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 mb-8 md:mb-16 text-center relative z-10">
          <h2 className="text-primary font-bold tracking-widest uppercase text-xs sm:text-sm font-sans flex items-center justify-center gap-2">
            EXPERIENCE THE AGENT ENGINE
          </h2>
          <h3 className="text-white high-impact-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[1.1] max-w-3xl mx-auto">
            Playground with Visual Task Contrast
          </h3>
        </div>
        <div className="relative rounded-3xl border border-white/10 bg-surface/20 backdrop-blur-md overflow-hidden group p-4 md:p-6 lg:p-8 shadow-2xl">
          {/* Subtle glowing background aura behind the playground */}
          <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 -z-10 opacity-60 pointer-events-none transition-all duration-1000"></div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-12 items-stretch min-h-[500px] relative z-10">
            {/* LEFT SIDE - CONTROLS */}
            <div className="xl:col-span-5 flex flex-col gap-6 lg:gap-8">
              <div className="flex flex-col gap-3">
                <span className="text-primary text-xs font-bold uppercase tracking-widest font-sans flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                  </span>
                  System Controls
                </span>
                <h4 className="text-white text-xl sm:text-3xl lg:text-4xl font-display font-semibold">
                  Initiate AI Agents
                </h4>
                <p className="text-slate-400 text-sm font-sans mb-2 font-normal leading-relaxed max-w-sm">
                  Deploy autonomous agents to resolve engineering bottlenecks in
                  real-time. Watch the system execute commands instantly.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-2 h-full">
                {/* Button 1 */}
                <button
                  onClick={() =>
                    handleAction(
                      "scan_dupes",
                      "Deduped Backlog",
                      "Scanning backlog for duplicates...",
                    )
                  }
                  disabled={!!activeActionId}
                  className={`flex flex-col items-start gap-4 p-5 rounded-2xl border transition-all text-left group relative overflow-hidden outline-none ${
                    activeActionId === "scan_dupes"
                      ? "bg-primary/20 border-primary shadow-[0_0_30px_rgba(37,99,235,0.2)] scale-[0.98]"
                      : "bg-[#0B0B0F]/60 border-white/5 hover:border-primary/40 hover:bg-[#16161A]/80 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
                  } ${activeActionId && activeActionId !== "scan_dupes" ? "opacity-30 cursor-not-allowed scale-[0.98]" : ""}`}
                >
                  {activeActionId === "scan_dupes" && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-primary animate-pulse"></div>
                  )}
                  <div
                    className={`p-3 rounded-xl border transition-all duration-300 ${activeActionId === "scan_dupes" ? "bg-primary border-white/20 text-white shadow-lg shadow-primary/30" : "bg-white/5 border-white/10 text-primary group-hover:text-white group-hover:bg-primary/20"}`}
                  >
                    <Sparkles className="size-5" strokeWidth={2.5} />
                  </div>
                  <span
                    className={`text-sm font-bold font-sans tracking-wide leading-tight transition-colors mt-auto ${activeActionId === "scan_dupes" ? "text-white" : "text-slate-300 group-hover:text-white"}`}
                  >
                    Scan backlog for duplicates
                  </span>
                </button>

                {/* Button 2 */}
                <button
                  onClick={() =>
                    handleAction(
                      "map_infra",
                      "Mapped Infrastructure",
                      "Mapping infra dependencies...",
                    )
                  }
                  disabled={!!activeActionId}
                  className={`flex flex-col items-start gap-4 p-5 rounded-2xl border transition-all text-left group relative overflow-hidden outline-none ${
                    activeActionId === "map_infra"
                      ? "bg-primary/20 border-primary shadow-[0_0_30px_rgba(37,99,235,0.2)] scale-[0.98]"
                      : "bg-[#0B0B0F]/60 border-white/5 hover:border-primary/40 hover:bg-[#16161A]/80 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
                  } ${activeActionId && activeActionId !== "map_infra" ? "opacity-30 cursor-not-allowed scale-[0.98]" : ""}`}
                >
                  {activeActionId === "map_infra" && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-primary animate-pulse"></div>
                  )}
                  <div
                    className={`p-3 rounded-xl border transition-all duration-300 ${activeActionId === "map_infra" ? "bg-primary border-white/20 text-white shadow-lg shadow-primary/30" : "bg-white/5 border-white/10 text-primary group-hover:text-white group-hover:bg-primary/20"}`}
                  >
                    <Network className="size-5" strokeWidth={2.5} />
                  </div>
                  <span
                    className={`text-sm font-bold font-sans tracking-wide leading-tight transition-colors mt-auto ${activeActionId === "map_infra" ? "text-white" : "text-slate-300 group-hover:text-white"}`}
                  >
                    Map infrastructure dependencies
                  </span>
                </button>

                {/* Button 3 */}
                <button
                  onClick={() =>
                    handleAction(
                      "calc_velocity",
                      "Calculated Velocity",
                      "Calculating team velocity delta...",
                    )
                  }
                  disabled={!!activeActionId}
                  className={`flex flex-col items-start gap-4 p-5 rounded-2xl border transition-all text-left group relative overflow-hidden outline-none ${
                    activeActionId === "calc_velocity"
                      ? "bg-primary/20 border-primary shadow-[0_0_30px_rgba(37,99,235,0.2)] scale-[0.98]"
                      : "bg-[#0B0B0F]/60 border-white/5 hover:border-primary/40 hover:bg-[#16161A]/80 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
                  } ${activeActionId && activeActionId !== "calc_velocity" ? "opacity-30 cursor-not-allowed scale-[0.98]" : ""}`}
                >
                  {activeActionId === "calc_velocity" && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-primary animate-pulse"></div>
                  )}
                  <div
                    className={`p-3 rounded-xl border transition-all duration-300 ${activeActionId === "calc_velocity" ? "bg-primary border-white/20 text-white shadow-lg shadow-primary/30" : "bg-white/5 border-white/10 text-primary group-hover:text-white group-hover:bg-primary/20"}`}
                  >
                    <Gauge className="size-5" strokeWidth={2.5} />
                  </div>
                  <span
                    className={`text-sm font-bold font-sans tracking-wide leading-tight transition-colors mt-auto ${activeActionId === "calc_velocity" ? "text-white" : "text-slate-300 group-hover:text-white"}`}
                  >
                    Calculate team velocity delta
                  </span>
                </button>

                {/* Button 4 */}
                <button
                  onClick={() =>
                    handleAction(
                      "gen_manifest",
                      "Generated Manifest",
                      "Generating deployment manifest...",
                    )
                  }
                  disabled={!!activeActionId}
                  className={`flex flex-col items-start gap-4 p-5 rounded-2xl border transition-all text-left group relative overflow-hidden outline-none ${
                    activeActionId === "gen_manifest"
                      ? "bg-primary/20 border-primary shadow-[0_0_30px_rgba(37,99,235,0.2)] scale-[0.98]"
                      : "bg-[#0B0B0F]/60 border-white/5 hover:border-primary/40 hover:bg-[#16161A]/80 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
                  } ${activeActionId && activeActionId !== "gen_manifest" ? "opacity-30 cursor-not-allowed scale-[0.98]" : ""}`}
                >
                  {activeActionId === "gen_manifest" && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-primary animate-pulse"></div>
                  )}
                  <div
                    className={`p-3 rounded-xl border transition-all duration-300 ${activeActionId === "gen_manifest" ? "bg-primary border-white/20 text-white shadow-lg shadow-primary/30" : "bg-white/5 border-white/10 text-primary group-hover:text-white group-hover:bg-primary/20"}`}
                  >
                    <Terminal className="size-5" strokeWidth={2.5} />
                  </div>
                  <span
                    className={`text-sm font-bold font-sans tracking-wide leading-tight transition-colors mt-auto ${activeActionId === "gen_manifest" ? "text-white" : "text-slate-300 group-hover:text-white"}`}
                  >
                    Generate deployment manifest
                  </span>
                </button>
              </div>

              <div className="mt-4 flex items-center justify-center">
                <span className="px-5 py-2.5 rounded-full border border-white/10 bg-white/5 text-slate-400 text-xs font-sans font-medium hover:bg-white/10 transition-colors cursor-pointer">
                  + 12 more presets available in v2.1
                </span>
              </div>
            </div>

            {/* RIGHT SIDE - TERMINAL WINDOW */}
            <div
              className={`xl:col-span-7 bg-[#05050A]/90 backdrop-blur-3xl rounded-2xl border ${activeActionId ? "border-primary/40 shadow-[0_0_40px_rgba(37,99,235,0.15)]" : "border-white/10"} overflow-hidden flex flex-col min-h-[460px] relative transition-all duration-500`}
            >
              {/* Header Area (Mac Terminal Style) */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#0B0B0F] relative overflow-hidden z-20 shadow-md">
                <div className="flex gap-2 relative z-10">
                  <div className="size-3 rounded-full bg-slate-700/50 hover:bg-red-500/80 transition-colors cursor-pointer border border-white/5"></div>
                  <div className="size-3 rounded-full bg-slate-700/50 hover:bg-yellow-500/80 transition-colors cursor-pointer border border-white/5"></div>
                  <div className="size-3 rounded-full bg-slate-700/50 hover:bg-green-500/80 transition-colors cursor-pointer border border-white/5"></div>
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
                  <div
                    className={`size-2 rounded-full bg-primary ${
                      activeActionId
                        ? "animate-pulse shadow-[0_0_10px_2px_rgba(37,99,235,0.5)]"
                        : ""
                    }`}
                  ></div>
                  <span className="text-slate-400 text-[11px] font-semibold font-mono tracking-widest">
                    agent_engine_v1.0
                  </span>
                </div>
              </div>

              {/* Terminal Content (Columns) */}
              <div className="grid grid-cols-1 md:grid-cols-2 flex-1 h-full relative z-10 w-full overflow-hidden">
                {/* Active Action Scanline Overlay */}
                {activeActionId && (
                  <div className="absolute inset-0 z-30 pointer-events-none opacity-10">
                    <div className="w-full h-full bg-[linear-gradient(transparent_0%,rgba(37,99,235,1)_50%,transparent_100%)] bg-[length:100%_200%] animate-[scan_2s_linear_infinite]"></div>
                  </div>
                )}
                <style>{`
                  @keyframes scan {
                    0% { background-position: 0 -100%; }
                    100% { background-position: 0 200%; }
                  }
                `}</style>

                {/* BACKLOG COLUMN */}
                <div className="border-b md:border-b-0 md:border-r border-white/5 p-5 md:p-6 flex flex-col gap-5 bg-gradient-to-b from-transparent to-black/40 playground-scroll overflow-y-auto">
                  <div className="flex items-center justify-between mb-1 pb-2 border-b border-white/5">
                    <span className="text-slate-400 text-[11px] font-bold uppercase tracking-widest font-sans flex items-center gap-2">
                      Queue
                    </span>
                    <span className="px-2 py-0.5 rounded border border-white/10 bg-white/5 text-slate-300 text-[10px] font-mono shadow-inner">
                      {backlog.length} items
                    </span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <AnimatePresence>
                      {backlog.map((task) => (
                        <motion.div
                          key={task.id}
                          layout
                          initial={{
                            opacity: 0,
                            scale: 0.95,
                            filter: "blur(4px)",
                          }}
                          animate={{
                            opacity: 1,
                            scale: 1,
                            filter: "blur(0px)",
                          }}
                          exit={{
                            opacity: 0,
                            scale: 0.95,
                            filter: "blur(4px)",
                            transition: { duration: 0.2 },
                          }}
                          className={`p-4 rounded-xl flex flex-col gap-3 relative overflow-hidden transition-all shadow-md ${
                            task.status === "processing"
                              ? "bg-[#0F172A] border border-primary/40 shadow-[0_0_20px_rgba(37,99,235,0.2)] ring-1 ring-primary/20 scale-[1.02] z-10"
                              : "bg-[#111116] border border-white/5"
                          }`}
                        >
                          <div
                            className={`relative text-xs font-sans leading-relaxed ${
                              task.status === "processing"
                                ? "text-white font-bold"
                                : "text-slate-300 font-medium"
                            }`}
                          >
                            {task.title}
                          </div>
                          <div className="relative flex justify-between items-center mt-1">
                            <span
                              className={`text-[10px] font-mono uppercase font-semibold ${
                                task.status === "processing"
                                  ? "text-primary/70"
                                  : "text-slate-600"
                              }`}
                            >
                              {task.ticketId}
                            </span>
                            {task.status === "processing" ? (
                              <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-primary/20 text-primary text-[9px] font-bold uppercase tracking-wider backdrop-blur-sm border border-primary/30">
                                <Loader2
                                  className="size-3 animate-spin"
                                  strokeWidth={3}
                                />
                                Active
                              </div>
                            ) : (
                              <span className="size-2 rounded-full border border-white/20 bg-white/5"></span>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>

                {/* DONE COLUMN */}
                <div className="p-5 md:p-6 flex flex-col gap-5 bg-gradient-to-b from-transparent to-[#101828]/30 playground-scroll overflow-y-auto shadow-[inset_10px_0_20px_rgba(0,0,0,0.2)]">
                  <div className="flex items-center justify-between mb-1 pb-2 border-b border-white/5">
                    <span className="text-slate-400 text-[11px] font-bold uppercase tracking-widest font-sans">
                      Resolved
                    </span>
                    <span className="px-2 py-0.5 rounded border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-[10px] font-mono shadow-inner">
                      {Math.round(
                        (done.length / (backlog.length + done.length)) * 100,
                      )}
                      %
                    </span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <AnimatePresence>
                      {done.map((task) => (
                        <motion.div
                          key={task.id}
                          layout
                          initial={{ opacity: 0, y: -20, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          className={`p-4 rounded-xl flex flex-col gap-3 shadow-md transition-all ${
                            task.isAgentAction
                              ? "border border-primary/20 bg-[#0F172A] z-10"
                              : "bg-[#111116] border border-white/5 opacity-70"
                          }`}
                        >
                          <div
                            className={`text-xs font-semibold font-sans leading-relaxed ${
                              task.isAgentAction
                                ? "text-slate-100"
                                : "text-slate-400"
                            }`}
                          >
                            {task.title}
                          </div>
                          <div className="flex justify-between items-center mt-1">
                            <span
                              className={`text-[10px] font-mono uppercase font-semibold ${
                                task.isAgentAction
                                  ? "text-primary/80"
                                  : "text-slate-600"
                              }`}
                            >
                              {task.ticketId}
                            </span>
                            <div
                              className={`p-1.5 rounded-full ${task.isAgentAction ? "bg-primary/20 shadow-[0_0_10px_rgba(37,99,235,0.2)]" : "bg-emerald-500/10"}`}
                            >
                              <CheckCircle2
                                className={`size-3.5 ${task.isAgentAction ? "text-primary" : "text-emerald-500"}`}
                                strokeWidth={3}
                              />
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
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
