import React from "react";

const FAQ = () => {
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

  return (
    <section className="py-24 lg:py-32 px-6 lg:px-20 bg-background-dark">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 mb-20 text-center relative z-10">
          <h2 className="text-primary font-bold tracking-[0.3em] uppercase text-sm font-sans">
            SUPPORT & INQUIRIES
          </h2>
          <h3 className="text-white high-impact-heading text-4xl lg:text-5xl leading-[1.1] max-w-3xl mx-auto">
            Frequently asked questions
          </h3>
        </div>
        <div className="flex flex-col gap-4 max-w-3xl mx-auto">
          {faqs.map((faq, idx) => (
            <details
              key={idx}
              className="group bg-surface/30 rounded-xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-primary/20"
            >
              <summary className="flex items-center justify-between p-6 cursor-pointer select-none">
                <span className="text-white font-semibold font-sans">
                  {faq.question}
                </span>
                <div className="flex items-center justify-center text-primary/60">
                  <span className="material-symbols-outlined icon-plus text-2xl">
                    add
                  </span>
                  <span className="material-symbols-outlined icon-minus text-2xl">
                    remove
                  </span>
                </div>
              </summary>
              <div className="px-6 pb-6 text-slate-400 font-normal leading-relaxed font-sans">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
        <div className="mt-10 text-center">
          <p className="text-slate-500 text-sm font-sans flex items-center justify-center gap-1.5">
            Still have questions?
            <a
              className="text-primary hover:text-primary/80 transition-all flex items-center gap-0.5 group"
              href="#"
            >
              Contact support
              <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-0.5">
                chevron_right
              </span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
