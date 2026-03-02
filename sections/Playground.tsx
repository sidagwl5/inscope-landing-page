"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
    <section className="py-20 lg:py-32 px-4 lg:px-20 bg-background-dark">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 mb-12 md:mb-20 text-center">
          <h2 className="text-primary font-bold tracking-widest uppercase text-sm font-sans">
            EXPERIENCE THE AGENT ENGINE
          </h2>
          <h3 className="text-white high-impact-heading text-3xl md:text-4xl lg:text-5xl leading-[1.1] max-w-3xl mx-auto">
            Playground with Visual Task Contrast
          </h3>
        </div>
        <div className="bg-surface/40 border border-white/5 rounded-2xl p-4 md:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch min-h-[500px]">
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
              <button
                onClick={() =>
                  handleAction(
                    "scan_dupes",
                    "Deduped Backlog",
                    "Scanning backlog for duplicates...",
                  )
                }
                disabled={!!activeActionId}
                className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left group ${
                  activeActionId === "scan_dupes"
                    ? "bg-primary/10 border-primary/50"
                    : "bg-white/5 border-white/10 hover:border-primary/50 hover:bg-primary/5"
                } ${activeActionId && activeActionId !== "scan_dupes" ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <span className="material-symbols-outlined text-primary text-xl">
                  auto_awesome
                </span>
                <span
                  className={`text-sm font-medium font-sans ${activeActionId === "scan_dupes" ? "text-white" : "text-slate-300 group-hover:text-white"}`}
                >
                  Scan backlog for duplicates
                </span>
              </button>

              <button
                onClick={() =>
                  handleAction(
                    "map_infra",
                    "Mapped Infrastructure",
                    "Mapping infra dependencies...",
                  )
                }
                disabled={!!activeActionId}
                className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left group ${
                  activeActionId === "map_infra"
                    ? "bg-primary/10 border-primary/50"
                    : "bg-white/5 border-white/10 hover:border-primary/50 hover:bg-primary/5"
                } ${activeActionId && activeActionId !== "map_infra" ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <span className="material-symbols-outlined text-primary text-xl">
                  account_tree
                </span>
                <span
                  className={`text-sm font-medium font-sans ${activeActionId === "map_infra" ? "text-white" : "text-slate-300 group-hover:text-white"}`}
                >
                  Map infrastructure dependencies
                </span>
              </button>

              <button
                onClick={() =>
                  handleAction(
                    "calc_velocity",
                    "Calculated Velocity",
                    "Calculating team velocity delta...",
                  )
                }
                disabled={!!activeActionId}
                className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left group ${
                  activeActionId === "calc_velocity"
                    ? "bg-primary/10 border-primary/50"
                    : "bg-white/5 border-white/10 hover:border-primary/50 hover:bg-primary/5"
                } ${activeActionId && activeActionId !== "calc_velocity" ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <span className="material-symbols-outlined text-primary text-xl">
                  speed
                </span>
                <span
                  className={`text-sm font-medium font-sans ${activeActionId === "calc_velocity" ? "text-white" : "text-slate-300 group-hover:text-white"}`}
                >
                  Calculate team velocity delta
                </span>
              </button>

              <button
                onClick={() =>
                  handleAction(
                    "gen_manifest",
                    "Generated Manifest",
                    "Generating deployment manifest...",
                  )
                }
                disabled={!!activeActionId}
                className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left group ${
                  activeActionId === "gen_manifest"
                    ? "bg-primary/10 border-primary/50"
                    : "bg-white/5 border-white/10 hover:border-primary/50 hover:bg-primary/5"
                } ${activeActionId && activeActionId !== "gen_manifest" ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <span className="material-symbols-outlined text-primary text-xl">
                  terminal
                </span>
                <span
                  className={`text-sm font-medium font-sans ${activeActionId === "gen_manifest" ? "text-white" : "text-slate-300 group-hover:text-white"}`}
                >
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
                <div
                  className={`size-2 rounded-full bg-primary ${
                    activeActionId ? "animate-pulse" : ""
                  }`}
                ></div>
                <span className="text-white text-xs font-bold uppercase tracking-widest font-display">
                  System Output
                </span>
              </div>
              <div className="flex gap-2">
                <div className="size-2 rounded-full bg-white/10"></div>
                <div className="size-2 rounded-full bg-white/10"></div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 flex-1 h-full">
              {/* BACKLOG COLUMN */}
              <div className="border-b sm:border-b-0 sm:border-r border-white/5 p-4 flex flex-col gap-4 playground-scroll overflow-y-auto bg-black/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest font-sans">
                    Backlog
                  </span>
                  <span className="px-1.5 py-0.5 rounded-full bg-white/5 text-slate-400 text-[10px] font-mono">
                    {backlog.length} items
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <AnimatePresence>
                    {backlog.map((task) => (
                      <motion.div
                        key={task.id}
                        layout
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{
                          opacity: 0,
                          scale: 0.95,
                          transition: { duration: 0.2 },
                        }}
                        className={`p-3 rounded flex flex-col gap-2 relative overflow-hidden ${
                          task.status === "processing"
                            ? "bg-primary/5 border border-primary/20"
                            : "bg-[#121214] border border-white/5"
                        }`}
                      >
                        {task.status === "processing" && (
                          <div className="absolute inset-0 bg-primary/5 animate-pulse"></div>
                        )}
                        <div
                          className={`relative text-[11px] font-sans ${
                            task.status === "processing"
                              ? "text-primary font-bold"
                              : "text-slate-300 font-medium"
                          }`}
                        >
                          {task.title}
                        </div>
                        <div className="relative flex justify-between items-center">
                          <span
                            className={`text-[9px] font-mono uppercase ${
                              task.status === "processing"
                                ? "text-primary/60"
                                : "text-slate-600"
                            }`}
                          >
                            {task.ticketId}
                          </span>
                          {task.status === "processing" ? (
                            <span className="material-symbols-outlined text-[10px] text-primary animate-spin">
                              refresh
                            </span>
                          ) : (
                            <span className="size-3.5 rounded-full border border-white/10"></span>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* DONE COLUMN */}
              <div className="p-4 flex flex-col gap-4 bg-primary/[0.01] playground-scroll overflow-y-auto">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest font-sans">
                    Done
                  </span>
                  <span className="px-1.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-mono">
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
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`p-3 rounded flex flex-col gap-2 shadow-sm ${
                          task.isAgentAction
                            ? "border border-primary/20 bg-[#1c2431]"
                            : "bg-[#1c2128] border border-white/10"
                        }`}
                      >
                        <div
                          className={`text-[11px] font-medium font-sans ${
                            task.isAgentAction ? "text-white" : "text-slate-100"
                          }`}
                        >
                          {task.title}
                        </div>
                        <div className="flex justify-between items-center">
                          <span
                            className={`text-[9px] font-mono uppercase ${
                              task.isAgentAction
                                ? "text-primary"
                                : "text-slate-500"
                            }`}
                          >
                            {task.ticketId}
                          </span>
                          <span className="material-symbols-outlined text-primary text-[16px] font-bold">
                            check_circle
                          </span>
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
    </section>
  );
};

export default Playground;
