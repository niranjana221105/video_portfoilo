import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="relative bg-[#111111] text-[#F4F4F4] pt-24 pb-12 px-6 select-none overflow-hidden border-t border-neutral-900">
      
      <div className="max-w-6xl mx-auto flex flex-col justify-between h-full gap-16">
        
        {/* Top Information Grid: Three Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start text-left">
          
          {/* Column 1: Skills */}
          <div className="flex flex-col gap-1.5 font-mono text-[10px] md:text-xs text-[#D4D4D4] uppercase tracking-widest">
            <span>/ Java • Python • SQL</span>
            <span>/ HTML • CSS • JavaScript</span>
            <span>/ PostgreSQL • MongoDB</span>
          </div>

          {/* Column 2: Experience / Learning Timeline */}
          <div className="flex flex-col justify-center items-start md:items-center text-left md:text-center">
            <p className="text-xs md:text-sm text-neutral-400 font-light tracking-wide uppercase">
              Education & Experience
            </p>
            <p className="text-sm md:text-base font-medium mt-1">
              Rathinam Technical Campus • 2023–Present
            </p>
            <a 
              href="#experience"
              className="text-xs font-bold uppercase tracking-wider text-white border-b border-[#FF2A2A] hover:border-white transition-all duration-300 mt-2 pb-0.5"
            >
              View Work
            </a>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col items-start md:items-end text-left md:text-right">
            <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] text-[#FF2A2A] uppercase flex items-center gap-2">
              Let&apos;s connect
            </span>
            <div className="mt-4 flex flex-wrap gap-3 md:justify-end">
              <a
                href="https://github.com/niranjana2211"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-neutral-300 transition-colors hover:border-[#FF2A2A]/50 hover:text-white"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.3 9.39 7.87 10.91.58.1.79-.25.79-.56v-2.16c-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.3-1.7-1.3-1.7-1.07-.73.08-.72.08-.72 1.18.08 1.8 1.2 1.8 1.2 1.05 1.8 2.75 1.28 3.42.98.1-.76.41-1.28.75-1.57-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.2-3.1-.12-.3-.52-1.48.11-3.07 0 0 .98-.31 3.2 1.18a11.2 11.2 0 0 1 5.82 0C18.15 4.77 19.13 5.1 19.13 5.1c.63 1.59.23 2.77.11 3.07.75.81 1.2 1.84 1.2 3.1 0 4.43-2.7 5.4-5.27 5.69.42.36.8 1.06.8 2.15v3.18c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
                </svg>
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/niranjanailango/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-neutral-300 transition-colors hover:border-[#FF2A2A]/50 hover:text-white"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.024-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.369 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM6.814 20.452H3.861V9h2.953v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
              <a
                href="mailto:niranjana221105@gmail.com"
                aria-label="Email Niranjana"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-neutral-300 transition-colors hover:border-[#FF2A2A]/50 hover:text-white"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                Email
              </a>
            </div>
          </div>

        </div>

        {/* Center Hero Branding: Massive Typography */}
        <div className="w-full text-center">
          <h2 className="text-[10vw] sm:text-[11vw] md:text-[12vw] font-black font-outfit text-zinc-800/60 lowercase tracking-tighter select-none leading-none border-b border-neutral-900/50 pb-4 whitespace-nowrap">
            niranjana l  i
          </h2>
        </div>

        {/* Bottom Contact Grid: Three Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-center text-xs text-neutral-500 font-light pt-4">
          
          {/* Left Column: Copyright */}
          <div className="text-left">
            <span>&copy; {currentYear} Niranjana L I. All rights reserved.</span>
          </div>

          {/* Email Contact */}
          <div className="text-left">
            <a 
              href="mailto:niranjana221105@gmail.com" 
              className="text-sm font-semibold tracking-wide text-neutral-300 hover:text-white hover:underline transition-colors"
            >
              niranjana221105@gmail.com
            </a>
          </div>

          <div className="text-left lg:text-right">
            <a href="#home" className="hover:text-white transition-colors">Back to Top</a>
          </div>

        </div>

      </div>

    </footer>
  );
}
