"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote:
      "This platform has completely transformed our product development. Velocity increased by 40% and our globally distributed teams are now perfectly in sync.",
    name: "Marcus Thorne",
    role: "CTO, Zenith Global",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDsUEjR56CiWvuiPDGRFWgOax_WV3NcSITwH2GK35BPCqnqviqr9f_5XFhi7vlPjdvG2c_t3k2aHDa3H86Qo-SDW41n4UR5mK7nuQFhw_9EQ1BWqy9htRK4o9lPpTcVXKp42sCMBE6Qd499B7LK2kBY6Bia4BJip4t_r74wk3Zb-yFta5DokuGUXay0iYqpSV2fQqP_ueI-sYW9dMOlRs_R5L7gDo7HZL1LWiAAkFt_fc1ZguMmGRIRsIyFpW_a1sgiXlNgQuO7xKI",
  },
  {
    quote:
      "The precision and speed at which we can now deploy updates is unprecedented. The AI-first architecture feels like having an extra team of senior engineers.",
    name: "Elena Rodriguez",
    role: "VP Engineering, Stratus Tech",
    avatar: "https://i.pravatar.cc/150?img=47", // Placeholder avatar
  },
  {
    quote:
      "A masterclass in interface design. It doesn't just look incredible, it anticipates our workflow needs before we even realize them ourselves.",
    name: "David Chen",
    role: "Lead Product Designer, OmniCorp",
    avatar: "https://i.pravatar.cc/150?img=11", // Placeholder avatar
  },
];

const variants = {
  enter: (direction: number) => {
    return {
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    };
  },
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => {
    return {
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    };
  },
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

const Testimonials = () => {
  const [[page, direction], setPage] = useState([0, 0]);

  const activeIndex = Math.abs(page % testimonials.length);
  const activeTestimonial = testimonials[activeIndex];

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  const goToSlide = (index: number) => {
    const dir = index > activeIndex ? 1 : -1;
    // Calculate the difference to jump directly to the right modulo index
    const jumps = index - activeIndex;
    setPage([page + jumps, dir]);
  };

  return (
    <section className="py-20 lg:py-32 px-4 lg:px-20 bg-background-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10 w-full">
        <div className="flex flex-col gap-4 text-center mb-12 md:mb-16 z-10 w-full relative">
          <h2 className="text-primary font-bold tracking-[0.3em] uppercase text-sm font-sans">
            TESTIMONIALS
          </h2>
          <h3 className="text-white high-impact-heading text-3xl md:text-4xl lg:text-5xl leading-[1.1] max-w-3xl mx-auto">
            Don&apos;t just take our word for it.
          </h3>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[300px] md:min-h-[400px]">
          {/* Navigation Arrows */}
          <button
            className="absolute left-0 md:-left-12 z-20 text-white/50 hover:text-white transition-colors bg-white/5 hover:bg-white/10 size-12 flex items-center justify-center rounded-full backdrop-blur-sm border border-white/10 hidden md:flex"
            onClick={() => paginate(-1)}
          >
            <span className="material-symbols-outlined text-2xl m-0 leading-none">
              chevron_left
            </span>
          </button>

          <button
            className="absolute right-0 md:-right-12 z-20 text-white/50 hover:text-white transition-colors bg-white/5 hover:bg-white/10 size-12 flex items-center justify-center rounded-full backdrop-blur-sm border border-white/10 hidden md:flex"
            onClick={() => paginate(1)}
          >
            <span className="material-symbols-outlined text-2xl m-0 leading-none">
              chevron_right
            </span>
          </button>

          {/* Animated Content */}
          <div className="relative w-full h-full flex items-center justify-center shrink-0 perspective-1000">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={page}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);

                  if (swipe < -swipeConfidenceThreshold) {
                    paginate(1);
                  } else if (swipe > swipeConfidenceThreshold) {
                    paginate(-1);
                  }
                }}
                className="absolute w-full flex flex-col items-center gap-8 cursor-grab active:cursor-grabbing px-4 md:px-12"
              >
                <h2 className="text-white text-center font-display text-lg md:text-2xl font-medium leading-[1.4] max-w-2xl mx-auto">
                  &quot;{activeTestimonial.quote}&quot;
                </h2>

                <div className="flex flex-col items-center gap-4 mt-4 md:mt-6">
                  <div className="relative group">
                    <img
                      alt={activeTestimonial.name}
                      className="relative size-16 md:size-20 rounded-full border-2 border-primary/30 object-cover shadow-lg shadow-primary/20 group-hover:border-primary transition-colors"
                      src={activeTestimonial.avatar}
                    />
                    <div className="absolute inset-0 rounded-full bg-primary/20 blur-md -z-10 group-hover:blur-xl transition-all"></div>
                  </div>
                  <div className="flex flex-col gap-1 items-center">
                    <span className="text-white font-display font-semibold text-lg drop-shadow-md">
                      {activeTestimonial.name}
                    </span>
                    <span className="text-primary text-xs font-bold tracking-widest uppercase font-sans">
                      {activeTestimonial.role}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-3 mt-8 md:mt-16">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === activeIndex
                  ? "w-8 h-2 bg-primary shadow-[0_0_10px_rgba(29,78,216,0.6)]" // Active pill
                  : "w-2 h-2 bg-white/20 hover:bg-white/40" // Inactive dot
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Mobile Navigation Arrows (Visible only on very small screens if needed, otherwise dots are sufficient) */}
        <div className="flex md:hidden items-center justify-center gap-6 mt-4">
          <button
            className="text-white/50 hover:text-white transition-colors bg-white/5 size-10 flex items-center justify-center rounded-full"
            onClick={() => paginate(-1)}
          >
            <span className="material-symbols-outlined text-xl m-0 leading-none">
              chevron_left
            </span>
          </button>

          <button
            className="text-white/50 hover:text-white transition-colors bg-white/5 size-10 flex items-center justify-center rounded-full"
            onClick={() => paginate(1)}
          >
            <span className="material-symbols-outlined text-xl m-0 leading-none">
              chevron_right
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
