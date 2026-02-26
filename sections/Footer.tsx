import React from "react";

const Footer = () => {
  return (
    <footer className="border-t border-white/5 py-24 px-6 lg:px-20 bg-surface/20">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-5 gap-12">
        <div className="col-span-2 flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <div className="size-5 text-primary">
              <svg
                fill="none"
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z"
                  fill="currentColor"
                ></path>
              </svg>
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
        <div className="flex flex-col gap-4 font-sans">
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
        <div className="flex flex-col gap-4 font-sans">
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
        <div className="flex flex-col gap-4 font-sans">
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
      <div className="max-w-[1080px] mx-auto mt-16 pt-8 border-t border-white/5 flex justify-between items-center text-slate-600 text-xs font-sans">
        <p>© 2024 System AI Infrastructure. All rights reserved.</p>
        <div className="flex gap-6">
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
