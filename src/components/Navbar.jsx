import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 1.2 }}
        className="fixed top-6 left-0 right-0 z-50 flex items-center justify-between mx-auto max-w-6xl px-6 py-4 md:py-3.5 backdrop-blur-md bg-black/35 border border-white/10 rounded-full w-[90%] md:w-[85%]"
      >
        {/* Left Side: Logo */}
        <a href="#home" className="text-xl md:text-2xl font-black tracking-tight font-outfit text-white whitespace-nowrap">
          Niranjana L  I<span className="text-[#FF2A2A]">.</span>
        </a>

        {/* Center: Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-3 lg:gap-6">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative text-xs lg:text-sm font-medium tracking-wide text-gray-300 hover:text-white transition-colors duration-200 group py-1"
            >
              {item.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#FF2A2A] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Right Side: CTA Button (Desktop) */}
        <div className="hidden md:block">
          <a
            href="mailto:niranjana221105@gmail.com"
            className="px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-white/5 border border-white/10 backdrop-blur-md transition-glow hover:bg-white hover:text-black hover:border-white glow-white-hover"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white hover:text-[#FF2A2A] transition-colors p-1"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.nav>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ type: "tween", duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-[#FF2A2A] flex flex-col justify-center items-center px-10 md:hidden"
          >
            <div className="flex flex-col gap-8 text-center">
              {menuItems.map((item, idx) => (
                <motion.a
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ delay: 0.1 * idx, duration: 0.4 }}
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-extrabold font-outfit uppercase tracking-tight text-white hover:text-black transition-colors duration-200"
                >
                  {item.name}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ delay: 0.1 * menuItems.length, duration: 0.4 }}
                href="mailto:niranjana221105@gmail.com"
                onClick={() => setIsOpen(false)}
                className="mt-6 px-10 py-4 rounded-full text-base font-bold uppercase tracking-wider text-black bg-white hover:bg-black hover:text-white transition-colors duration-300 text-center"
              >
                Hire Me
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
