import React from "react";

const Testimonials = () => {
  return (
    <section className="py-24 lg:py-32 px-6 lg:px-20 bg-background-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-12 relative z-10">
        <span className="text-primary font-bold tracking-[0.3em] uppercase font-sans">
          TESTIMONIALS
        </span>
        <h2 className="text-white font-display text-2xl md:text-3xl lg:text-4xl font-medium leading-[1.3] max-w-4xl mx-auto">
          &quot;This platform has completely transformed our product
          development. Velocity increased by 40% and our globally distributed
          teams are now perfectly in sync.&quot;
        </h2>
        <div className="flex flex-col items-center gap-4">
          <div className="relative">
            <img
              alt="Marcus Thorne"
              className="relative size-16 rounded-full border-2 border-white/10 object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsUEjR56CiWvuiPDGRFWgOax_WV3NcSITwH2GK35BPCqnqviqr9f_5XFhi7vlPjdvG2c_t3k2aHDa3H86Qo-SDW41n4UR5mK7nuQFhw_9EQ1BWqy9htRK4o9lPpTcVXKp42sCMBE6Qd499B7LK2kBY6Bia4BJip4t_r74wk3Zb-yFta5DokuGUXay0iYqpSV2fQqP_ueI-sYW9dMOlRs_R5L7gDo7HZL1LWiAAkFt_fc1ZguMmGRIRsIyFpW_a1sgiXlNgQuO7xKI"
            />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-white font-display font-semibold text-lg">
              Marcus Thorne
            </span>
            <span className="text-slate-500 text-xs font-bold tracking-widest uppercase font-sans">
              CTO, Zenith Global
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
