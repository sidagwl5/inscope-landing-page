import React from "react";
import { Boxes } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-white/5 py-24 px-4 lg:px-20 bg-surface/20">
      {/* Main Links Area - Centered Grid */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12 lg:gap-24 relative z-10 w-full">
        {/* Brand/Logo Column */}
        <div className="flex flex-col gap-6 md:w-1/3">
          <div className="flex items-center gap-2">
            <div className="text-primary">
              <Boxes className="size-5" />
            </div>
            <h2 className="text-white text-lg font-bold tracking-tighter uppercase font-display">
              System
            </h2>
          </div>
          <p className="text-slate-500 text-sm max-w-xs font-normal font-sans">
            Building the future of collective intelligence for product
            engineering teams.
          </p>
        </div>

        {/* Navigation Links Columns */}
        <div className="flex flex-wrap md:flex-nowrap gap-12 lg:gap-24 justify-between md:justify-end w-full md:w-2/3">
          <div className="flex flex-col gap-4 font-sans min-w-[120px]">
            <h5 className="text-white text-sm font-bold uppercase tracking-widest font-display">
              Product
            </h5>
            <a
              className="text-slate-500 hover:text-primary text-sm transition-colors font-medium"
              href="#"
            >
              Features
            </a>
            <a
              className="text-slate-500 hover:text-primary text-sm transition-colors font-medium"
              href="#"
            >
              Pricing
            </a>
            <a
              className="text-slate-500 hover:text-primary text-sm transition-colors font-medium"
              href="#"
            >
              Integrations
            </a>
          </div>

          <div className="flex flex-col gap-4 font-sans min-w-[120px]">
            <h5 className="text-white text-sm font-bold uppercase tracking-widest font-display">
              Company
            </h5>
            <a
              className="text-slate-500 hover:text-primary text-sm transition-colors font-medium"
              href="#"
            >
              About
            </a>
            <a
              className="text-slate-500 hover:text-primary text-sm transition-colors font-medium"
              href="#"
            >
              Blog
            </a>
            <a
              className="text-slate-500 hover:text-primary text-sm transition-colors font-medium"
              href="#"
            >
              Careers
            </a>
          </div>

          <div className="flex flex-col gap-4 font-sans min-w-[120px]">
            <h5 className="text-white text-sm font-bold uppercase tracking-widest font-display">
              Connect
            </h5>
            <a
              className="text-slate-500 hover:text-primary text-sm transition-colors font-medium"
              href="#"
            >
              Twitter
            </a>
            <a
              className="text-slate-500 hover:text-primary text-sm transition-colors font-medium"
              href="#"
            >
              GitHub
            </a>
            <a
              className="text-slate-500 hover:text-primary text-sm transition-colors font-medium"
              href="#"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="max-w-7xl mx-auto w-full mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-600 text-xs font-sans relative z-10">
        <p className="text-center md:text-left">
          © 2024 System AI Infrastructure. All rights reserved.
        </p>
        <div className="flex gap-6 justify-center">
          <a className="hover:text-slate-400 font-medium" href="#">
            Privacy policy
          </a>
          <a className="hover:text-slate-400 font-medium" href="#">
            Terms of service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
