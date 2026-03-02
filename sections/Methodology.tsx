"use client";

import React from "react";
import { motion } from "framer-motion";

interface BoxProps {
  cx: number;
  cy: number;
  w: number;
  h: number;
  depth: number;
  delay?: number;
  className?: string;
  active?: boolean;
  color?: string;
}

// Dark Blue variants to match the new global primary color
const colors = ["#1e3a8a", "#1d4ed8", "#2563eb", "#3b82f6", "#1e40af"];

const IsometricBox = ({
  cx,
  cy,
  w,
  h,
  depth,
  delay = 0,
  className = "",
  active = false,
  color = "var(--color-primary)",
}: BoxProps) => {
  // Use hex colors with transparency for fills
  const topFill = active ? `${color}15` : "#0f0f14";
  const inactiveStroke = "rgba(255,255,255,0.25)";
  const topStroke = active ? color : inactiveStroke;
  const leftFill = active ? `${color}10` : "#08080d";
  const rightFill = active ? `${color}05` : "#05050a";
  const glow = active ? `drop-shadow(0 0 15px ${color}60)` : "none";

  return (
    <g
      className={`transition-all duration-700 ${className}`}
      style={{ filter: glow }}
    >
      {/* Left Face */}
      <motion.polygon
        initial={{ fillOpacity: 0 }}
        animate={{ fillOpacity: 1 }}
        transition={{ delay, duration: 1 }}
        points={`${cx - w / 2},${cy} ${cx},${cy + h / 2} ${cx},${cy + h / 2 + depth} ${cx - w / 2},${cy + depth}`}
        fill={leftFill}
        stroke={topStroke}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Right Face */}
      <motion.polygon
        initial={{ fillOpacity: 0 }}
        animate={{ fillOpacity: 1 }}
        transition={{ delay, duration: 1 }}
        points={`${cx + w / 2},${cy} ${cx},${cy + h / 2} ${cx},${cy + h / 2 + depth} ${cx + w / 2},${cy + depth}`}
        fill={rightFill}
        stroke={topStroke}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Top Face */}
      <motion.polygon
        initial={{ fillOpacity: 0 }}
        animate={{ fillOpacity: 1 }}
        transition={{ delay, duration: 1 }}
        points={`${cx},${cy - h / 2} ${cx + w / 2},${cy} ${cx},${cy + h / 2} ${cx - w / 2},${cy}`}
        fill={topFill}
        stroke={topStroke}
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </g>
  );
};

const RoadmappingSVG = () => {
  const w = 180;
  const h = 90;
  const cx = 200;
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-90 origin-top scale-75 md:scale-100 md:origin-center -translate-y-4 md:translate-y-0"
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <clipPath id="sunClip">
          <ellipse cx={cx} cy={80} rx={(w / 2) * 0.5} ry={(h / 2) * 0.5} />
        </clipPath>
      </defs>

      {/* 5 Base Stack Plates - Give some subtle inactive colors if desired, or keep monochrome */}
      {[210, 195, 180, 165, 150].map((cy, i) => (
        <IsometricBox
          key={i}
          cx={cx}
          cy={cy}
          w={w}
          h={h}
          depth={6}
          delay={0.1 * i}
        />
      ))}

      {/* Dotted connecting lines */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 2 }}
      >
        <line
          x1={cx}
          y1={80 + h / 2}
          x2={cx}
          y2={150 + h / 2}
          stroke={colors[1]}
          strokeDasharray="3 3"
          opacity={0.6}
        />
        <line
          x1={cx - w / 2}
          y1={80}
          x2={cx - w / 2}
          y2={150}
          stroke={colors[2]}
          strokeDasharray="3 3"
          opacity={0.6}
        />
        <line
          x1={cx + w / 2}
          y1={80}
          x2={cx + w / 2}
          y2={150}
          stroke={colors[3]}
          strokeDasharray="3 3"
          opacity={0.6}
        />
      </motion.g>

      {/* Floating Top Plate */}
      <motion.g
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <IsometricBox
          cx={cx}
          cy={80}
          w={w}
          h={h}
          depth={6}
          delay={0.6}
          active={true}
          color={colors[0]}
        />
        <ellipse
          cx={cx}
          cy={80}
          rx={(w / 2) * 0.5}
          ry={(h / 2) * 0.5}
          fill="none"
          stroke={colors[0]}
          strokeWidth="1"
          opacity="0.8"
        />
        <g clipPath="url(#sunClip)">
          {[64, 68, 72, 76, 80, 84, 88].map((ly, i) => (
            <motion.line
              key={ly}
              x1={cx - 100}
              y1={ly}
              x2={cx + 100}
              y2={ly}
              stroke={colors[i % colors.length]}
              strokeWidth="1"
              opacity={1}
              animate={{ x: [-35, 0, -35] }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          ))}
        </g>
      </motion.g>
    </svg>
  );
};

const VelocitySVG = () => {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80 origin-top scale-[0.7] md:scale-100 md:origin-center -translate-y-4 md:-translate-y-12"
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
    >
      <g transform="translate(0, 0)">
        {/* Box 1: Active, Light Blue */}
        <motion.g
          animate={{ y: [0, -12, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0,
          }}
        >
          <IsometricBox
            cx={190}
            cy={100}
            w={80}
            h={40}
            depth={80}
            delay={0.1}
            active
            color={colors[1]}
          />
        </motion.g>

        {/* Box 2: Active, Teal */}
        <motion.g
          animate={{ y: [0, -10, 0] }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        >
          <IsometricBox
            cx={260}
            cy={140}
            w={80}
            h={40}
            depth={60}
            delay={0.5}
            active
            color={colors[2]}
          />
        </motion.g>

        {/* Box 3: Active, Primary Cyan */}
        <motion.g
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          <IsometricBox
            cx={130}
            cy={160}
            w={80}
            h={40}
            depth={90}
            delay={0.3}
            active
            color={colors[0]}
            className="glow-box"
          />
        </motion.g>

        {/* Box 4: Active, Deep Blue */}
        <motion.g
          animate={{ y: [0, 12, 0] }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        >
          <IsometricBox
            cx={200}
            cy={210}
            w={80}
            h={40}
            depth={50}
            delay={0.7}
            active
            color={colors[3]}
          />
        </motion.g>
      </g>
    </svg>
  );
};

const VerticalPane = ({ cx, cy, w, h, height, delay = 0 }: any) => (
  <motion.g
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay, duration: 1 }}
  >
    {/* Stand up pane from back-left edge */}
    <polygon
      points={`${cx},${cy - h / 2} ${cx - w / 2},${cy} ${cx - w / 2},${cy - height} ${cx},${cy - h / 2 - height}`}
      fill="#0B0B0F"
      stroke="rgba(255,255,255,0.3)"
      strokeLinejoin="round"
      strokeWidth="1"
    />
    <polygon
      points={`${cx},${cy - h / 2} ${cx},${cy - h / 2 - height} ${cx + 4},${cy - h / 2 - height + 2} ${cx + 4},${cy - h / 2 + 2}`}
      fill="#05050A"
      stroke="rgba(255,255,255,0.15)"
      strokeWidth="1"
      strokeLinejoin="round"
    />
    <motion.g
      animate={{ y: [0, -10, 0], opacity: [0.6, 1, 0.6] }}
      transition={{ duration: 3, repeat: Infinity }}
    >
      {/* Multi-colored drawing lines */}
      <line
        x1={cx - 15}
        y1={cy - h / 2 - 20}
        x2={cx - 50}
        y2={cy - 15}
        stroke={colors[0]}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <line
        x1={cx - 20}
        y1={cy - h / 2 - 35}
        x2={cx - 35}
        y2={cy - 25}
        stroke={colors[2]}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <line
        x1={cx - 40}
        y1={cy - h / 2 - 40}
        x2={cx - 60}
        y2={cy - 25}
        stroke={colors[1]}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <line
        x1={cx - 25}
        y1={cy - h / 2 - 55}
        x2={cx - 55}
        y2={cy - 35}
        stroke={colors[3]}
        strokeWidth="1"
        strokeLinecap="round"
      />
    </motion.g>
  </motion.g>
);

const DeveloperSVG = () => {
  const steps = 8;
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80 origin-top scale-[0.65] md:scale-100 md:origin-center translate-y-2 md:translate-y-0"
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
    >
      <g transform="translate(60, 40)">
        <VerticalPane
          cx={240 - 7 * 15}
          cy={240 - 7 * 15}
          w={120}
          h={60}
          height={120}
          delay={0.1}
        />
        {[...Array(steps)].map((_, i) => {
          const stepIndex = steps - 1 - i;
          const cx = 240 - stepIndex * 15;
          const cy = 240 - stepIndex * 15;

          // Make the top 3 steps active with alternating colors
          const isActive = stepIndex < 3;
          const stepColor = colors[stepIndex % colors.length];

          return (
            <motion.g
              key={stepIndex}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 4,
                delay: stepIndex * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <IsometricBox
                cx={cx}
                cy={cy}
                w={120}
                h={60}
                depth={8}
                delay={0.2 + stepIndex * 0.1}
                active={isActive}
                color={stepColor}
              />
            </motion.g>
          );
        })}
      </g>
    </svg>
  );
};

const KeyboardSVG = () => {
  const getCoord = (u: number, v: number) => {
    const originX = 600;
    const originY = 220; // Lower on the screen to use full height 300
    const dxU = -60,
      dyU = -30;
    const dxV = 60,
      dyV = -30;
    return {
      cx: originX + u * dxU + v * dxV,
      cy: originY + u * dyU + v * dyV,
    };
  };

  const keys = [];
  // Center is u=0, v=0. Loop back-to-front.
  for (let u = 2; u >= -2; u--) {
    for (let v = 2; v >= -2; v--) {
      // clip corners for a nice diamond cluster
      if (Math.abs(u) + Math.abs(v) > 3) continue;

      const { cx, cy } = getCoord(u, v);
      const isCmd = u === 0 && v === 0;

      if (isCmd) {
        keys.push(
          <motion.g
            key={`cmd-${u}-${v}`}
            animate={{ y: [-5, -20, -5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <IsometricBox
              cx={cx}
              cy={cy - 10}
              w={100}
              h={50}
              depth={20}
              active={true}
              color={colors[0]}
              delay={0}
            />
            {/* simple floating isometric diamond icon in Primary Cyan */}
            <motion.polygon
              points={`${cx},${cy - 35} ${cx + 15},${cy - 27} ${cx},${cy - 19} ${cx - 15},${cy - 27}`}
              fill="rgba(0, 240, 255, 0.5)"
              animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.g>,
        );
      } else {
        // random movement and scattered colors
        const delayStr = Math.abs(u) + Math.abs(v);
        const yMove = (u * v) % 2 === 0 ? -10 : 10;

        // Randomly make some adjacent keys active with variant colors
        const randColorIndex = (u * 3 + v * 7 + 10) % colors.length;
        const makesActive =
          Math.abs(u * v) === 2 ||
          (u === -1 && v === 2) ||
          (u === 1 && v === -1);

        keys.push(
          <motion.g
            key={`${u}-${v}`}
            animate={{ y: [0, yMove, 0] }}
            transition={{
              duration: 2 + delayStr * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <IsometricBox
              cx={cx}
              cy={cy}
              w={100}
              h={50}
              depth={8}
              delay={delayStr * 0.1}
              active={makesActive}
              color={colors[randColorIndex]}
            />
          </motion.g>,
        );
      }
    }
  }

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none opacity-80 origin-top scale-[0.6] md:scale-100 md:origin-center -translate-y-4 md:translate-y-0 md:translate-x-32 lg:translate-x-64"
      viewBox="0 0 1200 300"
      preserveAspectRatio="xMidYMid slice"
    >
      <g transform="translate(0, -20)">{keys}</g>
    </svg>
  );
};

const Methodology = () => {
  return (
    <section className="py-20 lg:py-32 px-4 lg:px-20 bg-background-dark">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 mb-8 md:mb-16 text-center relative z-10">
          <h2 className="text-primary font-bold tracking-widest uppercase text-xs sm:text-sm font-sans">
            THE METHODOLOGY
          </h2>
          <h3 className="text-white high-impact-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[1.1] max-w-3xl mx-auto">
            Engineered for focus. Built for absolute precision.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 auto-rows-[350px] md:auto-rows-[280px]">
          {/* Roadmapping Card */}
          <div className="bento-card md:col-span-2 md:row-span-2 relative overflow-hidden bg-[#05050A]">
            <RoadmappingSVG />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05050A] via-[#05050A]/20 to-transparent pointer-events-none z-0"></div>
            <div className="relative h-full p-4 sm:p-6 lg:p-8 flex flex-col justify-end z-10">
              <h4 className="text-white high-impact-heading text-xl sm:text-2xl mb-2">
                Built for purpose
              </h4>
              <p className="text-slate-400 text-sm sm:text-base font-normal font-sans leading-relaxed max-w-sm">
                Automated backlog grooming and prioritization powered by neural
                task clustering. System intelligence that adapts to your
                team&apos;s unique velocity.
              </p>
            </div>
          </div>

          {/* Velocity Tracking Card */}
          <div className="bento-card relative overflow-hidden bg-[#05050A]">
            <VelocitySVG />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05050A] via-[#05050A]/20 to-transparent pointer-events-none z-0"></div>
            <div className="relative h-full p-4 sm:p-6 lg:p-8 flex flex-col justify-end z-10">
              <h4 className="text-white high-impact-heading text-xl sm:text-2xl mb-2">
                Powered by AI agents
              </h4>
              <p className="text-slate-400 text-sm sm:text-base font-normal font-sans">
                Real-time throughput metrics and advanced analytics, updated
                every second for total operational visibility.
              </p>
            </div>
          </div>

          {/* Developer Tools Card */}
          <div className="bento-card relative overflow-hidden bg-[#05050A]">
            <DeveloperSVG />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05050A] via-[#05050A]/40 to-transparent pointer-events-none z-0"></div>
            <div className="relative h-full p-4 sm:p-6 lg:p-8 flex flex-col justify-end z-10">
              <h4 className="text-white high-impact-heading text-xl sm:text-2xl mb-2">
                Designed for speed
              </h4>
              <p className="text-slate-400 text-sm sm:text-base font-normal font-sans">
                Deep CLI and local workflow integration to accelerate
                engineering velocity and streamline management.
              </p>
            </div>
          </div>

          {/* Keyboard Interface Card */}
          <div className="bento-card md:col-span-3 relative overflow-hidden bg-[#05050A]">
            <KeyboardSVG />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05050A] via-[#05050A]/60 to-[#05050A]/10 pointer-events-none z-0"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#05050A] via-transparent to-[#05050A] pointer-events-none z-0"></div>
            <div className="relative h-full p-4 sm:p-6 lg:p-8 flex flex-col justify-end z-10">
              <h4 className="text-white high-impact-heading text-xl sm:text-2xl mb-2">
                Keyboard native interface
              </h4>
              <p className="text-slate-400 text-sm sm:text-base font-normal font-sans max-w-xl">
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
