import React from "react";

const Header = () => {
  return (
    <header className="flex items-center gap-4 justify-between px-6 py-4 lg:px-8 max-w-5xl mx-auto mt-6 border border-white/10 rounded-2xl sticky top-6 bg-background-dark/80 backdrop-blur-sm z-50">
      <div className="flex items-center gap-2">
        <div className="size-6 text-primary">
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
        <h2 className="text-white text-xl font-bold tracking-tighter uppercase font-display">
          System
        </h2>
      </div>

      {/* Divider 1 */}
      <div className="hidden md:block w-px h-6 bg-white/10" />

      <nav className="hidden md:flex items-center gap-10">
        <a
          className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
          href="#"
        >
          System engine
        </a>
        <a
          className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
          href="#"
        >
          Methodology
        </a>
        <a
          className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
          href="#"
        >
          Resources
        </a>
        <a
          className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
          href="#"
        >
          Enterprise
        </a>
      </nav>

      {/* Divider 2 */}
      <div className="hidden md:block w-px h-6 bg-white/10" />

      <div className="flex items-center gap-4">
        <button className="text-slate-400 hover:text-white text-sm font-medium px-2 py-2">
          Log in
        </button>
        <button className="bg-primary hover:bg-primary/90 text-white text-sm font-bold px-5 py-2 rounded transition-all font-display">
          Get started
        </button>
      </div>
    </header>
  );
};

export default Header;
