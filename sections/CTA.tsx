const CTA = () => {
  return (
    <section className="py-20 lg:py-32 px-4 lg:px-20 bg-background-dark text-center">
      <div className="max-w-7xl mx-auto flex flex-col gap-6 md:gap-8">
        <div className="flex flex-col gap-4 text-center relative z-10">
          <h2 className="text-primary font-bold tracking-[0.3em] uppercase text-xs sm:text-sm font-sans">
            GET STARTED
          </h2>
          <h3 className="text-white high-impact-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight max-w-4xl mx-auto">
            Ready to evolve?
          </h3>
        </div>
        <p className="text-slate-400 text-lg lg:text-xl font-normal font-sans max-w-2xl mx-auto">
          Join the top 1% of product teams building with System.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <button className="w-full sm:w-auto bg-primary text-white text-sm md:text-base font-bold px-6 md:px-10 py-3 md:py-5 rounded-lg hover:scale-105 transition-all tracking-tight font-display shadow-lg shadow-primary/20">
            Request early access
          </button>
          <button className="w-full sm:w-auto bg-white/5 border border-white/10 text-white text-sm md:text-base font-bold px-6 md:px-10 py-3 md:py-5 rounded-lg hover:bg-white/10 transition-all tracking-tight font-display">
            Talk to sales
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
