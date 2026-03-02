"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ChevronRight } from "lucide-react";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How does the AI agent integrate with my existing workflow?",
      answer:
        "Our AI agent connects directly to your existing toolstack via native integrations with GitHub, Jira, and Slack. It observes your current sprint patterns and begins suggesting optimizations within 48 hours of deployment.",
    },
    {
      question: "Is my data secure and private?",
      answer:
        "Data security is our highest priority. We use enterprise-grade SOC2 Type II compliant infrastructure and never train our global models on your private repository data. Everything is encrypted at rest and in transit.",
    },
    {
      question: "Can I customize the agent's permission levels?",
      answer:
        "Yes, the system features a granular RBAC (Role-Based Access Control) engine. You can set agents to 'Observer' mode for read-only insights or 'Pilot' mode for automated task creation and repository maintenance.",
    },
  ];

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 lg:py-32 px-4 lg:px-20 bg-background-dark">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 mb-8 md:mb-16 text-center relative z-10">
          <h2 className="text-primary font-bold tracking-[0.3em] uppercase text-xs sm:text-sm font-sans">
            SUPPORT & INQUIRIES
          </h2>
          <h3 className="text-white high-impact-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[1.1] max-w-3xl mx-auto">
            Frequently asked questions
          </h3>
        </div>
        <div className="flex flex-col gap-4 max-w-3xl mx-auto">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`group bg-surface/30 rounded-xl border overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? "border-primary/50"
                    : "border-white/5 hover:border-primary/20"
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-4 md:p-6 cursor-pointer text-left select-none focus:outline-none"
                >
                  <span
                    className={`font-semibold font-sans transition-colors text-sm md:text-base ${isOpen ? "text-primary" : "text-white"}`}
                  >
                    {faq.question}
                  </span>
                  <div className="flex items-center justify-center text-primary/60 ml-4 shrink-0">
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      {isOpen ? (
                        <Minus className="size-5 md:size-6" />
                      ) : (
                        <Plus className="size-5 md:size-6" />
                      )}
                    </motion.div>
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-4 md:px-6 pb-4 md:pb-6 text-slate-400 font-normal leading-relaxed font-sans text-sm md:text-base">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        <div className="mt-10 text-center">
          <p className="text-slate-500 text-sm font-sans flex items-center justify-center gap-1.5">
            Still have questions?
            <a
              className="text-primary hover:text-primary/80 transition-all flex items-center gap-0.5 group"
              href="#"
            >
              Contact support
              <ChevronRight className="size-4 md:size-5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
