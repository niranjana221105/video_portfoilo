import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#111111] text-[#F4F4F4] pt-24 pb-12 px-6 select-none overflow-hidden border-t border-neutral-900">
      
      <div className="max-w-6xl mx-auto flex flex-col justify-between h-full gap-16">
        
        {/* Top Information Grid: Three Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start text-left">
          
          {/* Column 1: Monospace Domains */}
          <div className="flex flex-col gap-1.5 font-mono text-[10px] md:text-xs text-[#D4D4D4] uppercase tracking-widest">
            <span className="hover:text-white transition-colors duration-200">/ UI/UX Design</span>
            <span className="hover:text-white transition-colors duration-200">/ Data Science</span>
            <span className="hover:text-white transition-colors duration-200">/ Web Development</span>
            <span className="hover:text-white transition-colors duration-200">/ Python Development</span>
          </div>

          {/* Column 2: Experience / Learning Timeline */}
          <div className="flex flex-col justify-center items-start md:items-center text-left md:text-center">
            <p className="text-xs md:text-sm text-neutral-400 font-light tracking-wide uppercase">
              Experience Timeline
            </p>
            <p className="text-sm md:text-base font-medium mt-1">
              2+ Years of Learning
            </p>
            <a 
              href="#about"
              className="text-xs font-bold uppercase tracking-wider text-white border-b border-[#FF2A2A] hover:border-white transition-all duration-300 mt-2 pb-0.5"
            >
              View Work
            </a>
          </div>

          {/* Column 3: Opportunities / Status */}
          <div className="flex flex-col items-start md:items-end text-left md:text-right">
            <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-[#FF2A2A] uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF2A2A] animate-pulse" />
              Open to Opportunities
            </span>
            <span className="text-xs text-neutral-400 font-mono mt-1.5">
              EST. 2026 / YEAR {currentYear}
            </span>
          </div>

        </div>

        {/* Center Hero Branding: Massive Typography */}
        <div className="w-full text-center">
          <h2 className="text-[10vw] sm:text-[11vw] md:text-[12vw] font-black font-outfit text-zinc-800/60 lowercase tracking-tighter select-none leading-none border-b border-neutral-900/50 pb-4 whitespace-nowrap">
            niranjana l  i
          </h2>
        </div>

        {/* Bottom Contact Grid: Three Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center text-xs text-neutral-500 font-light pt-4">
          
          {/* Left Column: Copyright */}
          <div className="text-left">
            <span>&copy; {currentYear} Niranjana L I. All rights reserved.</span>
          </div>

          {/* Center Column: Email Contact */}
          <div className="text-left md:text-center">
            <a 
              href="mailto:niranjana221105@gmail.com" 
              className="text-sm font-semibold tracking-wide text-neutral-300 hover:text-white hover:underline transition-colors"
            >
              niranjana221105@gmail.com
            </a>
          </div>

          {/* Right Column: Links */}
          <div className="text-left md:text-right flex gap-4 md:justify-end">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>&bull;</span>
            <a href="#home" className="hover:text-white transition-colors">Back to Top</a>
          </div>

        </div>

      </div>

    </footer>
  );
}
