"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const Hero = () => {
  const { scrollY } = useScroll();

  const rotateX = useTransform(scrollY, [0, 500], [25, 0]);
  const translateZ = useTransform(scrollY, [0, 500], [0, 0]);
  const y = useTransform(scrollY, [0, 500], [0, 0]);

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
            The high-performance workspace for precision product teams.
            Streamline your entire development lifecycle with an AI-first
            architecture.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button className="bg-primary text-white text-base font-bold px-8 py-4 rounded-lg hover:bg-primary/90 transition-all flex items-center gap-2 tracking-wide font-display shadow-lg shadow-primary/20">
              Initiate system
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </button>
            <button className="bg-transparent border border-white/10 text-white text-base font-bold px-8 py-4 rounded-lg hover:bg-white/5 transition-all tracking-wide font-display">
              View demo
            </button>
          </div>
        </div>

        <div className="w-full max-w-6xl relative mt-12 [perspective:2000px]">
          <motion.div
            style={{
              rotateX,
              scale: 1,
              translateZ,
              y,
              transformOrigin: "top",
            }}
            className="rounded-xl border border-white/10 bg-surface/80 p-1 md:p-3 overflow-hidden shadow-2xl relative aspect-4-3"
          >
            <Image
              src="/hero-dashboard.png"
              alt="System Dashboard Mockup"
              fill
              className="object-cover rounded-lg"
              priority
            />
          </motion.div>
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-primary/10 blur-[120px] rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
