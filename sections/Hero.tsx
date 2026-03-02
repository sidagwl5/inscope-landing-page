"use client";

import React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import MeteorShower from "../components/MeteorShower";
import { useIsMobile } from "../app/hooks/use-is-mobile";

const Hero = () => {
  const isMobile = useIsMobile();
  const { scrollY } = useScroll();

  const rotateX = useTransform(scrollY, [0, 500], [25, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section className="py-16 lg:py-32 px-4 lg:px-20 overflow-hidden relative">
      <MeteorShower />
      {/* Top subtle fade gradient to blend with header */}
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-background-dark to-transparent z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col items-center gap-16 relative z-10">
        <motion.div
          className="w-full flex flex-col items-center text-center gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase font-sans"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            AI Core v2.0 Live
          </motion.div>
          <motion.h1
            variants={itemVariants}
            className="text-white high-impact-heading text-[34px] md:text-5xl lg:text-7xl leading-[1.05] max-w-5xl"
          >
            The product development system for teams and agents
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-slate-400 text-base md:text-lg lg:text-xl leading-relaxed max-w-2xl font-normal"
          >
            The high-performance workspace for precision product teams.
            Streamline your entire development lifecycle with an AI-first
            architecture.
          </motion.p>
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4 w-full sm:w-auto"
          >
            <button className="bg-primary text-white text-sm md:text-base font-bold px-6 md:px-8 py-3 md:py-4 rounded-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 tracking-wide font-display shadow-lg shadow-primary/20 w-full sm:w-auto">
              Initiate system
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </button>
            <button className="bg-transparent border border-white/10 text-white text-sm md:text-base font-bold px-6 md:px-8 py-3 md:py-4 rounded-lg hover:bg-white/5 transition-all tracking-wide font-display w-full sm:w-auto text-center">
              View demo
            </button>
          </motion.div>
        </motion.div>

        {!isMobile && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="w-full max-w-6xl relative mt-12 [perspective:2000px]"
          >
            <motion.div
              style={{
                rotateX,
                scale: 1,
                translateZ: 0,
                y: 0,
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
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Hero;
