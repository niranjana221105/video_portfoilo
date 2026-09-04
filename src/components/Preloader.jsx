import React from "react";
import { motion } from "framer-motion";

export default function Preloader() {
  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ 
        y: "-100vh",
        transition: { 
          duration: 1.0, 
          ease: [0.85, 0, 0.15, 1],
          delay: 0.3
        } 
      }}
      className="fixed inset-0 bg-[#FF2A2A] z-[100000] flex items-center justify-center overflow-hidden"
    >
      <motion.div 
        initial={{ opacity: 1, scale: 1 }}
        exit={{ 
          opacity: 0,
          scale: 0.9,
          transition: { duration: 0.6, ease: [0.85, 0, 0.15, 1] }
        }}
        className="relative select-none text-center px-4"
      >
        {/* Background Layer: Dark Transparent Text */}
        <div className="text-[10vw] md:text-[6.5vw] font-black tracking-tighter text-black/15 font-outfit uppercase leading-none">
          Niranjana L  I.
        </div>
        
        {/* Foreground Layer: White Text with rising clip-path */}
        <motion.div 
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ 
            clipPath: "inset(0% 0% 0% 0%)" 
          }}
          transition={{ 
            duration: 1.6, 
            ease: [0.76, 0, 0.24, 1],
            delay: 0.2
          }}
          className="absolute inset-0 text-[10vw] md:text-[6.5vw] font-black tracking-tighter text-white font-outfit uppercase leading-none text-center px-4"
          style={{ width: "100%" }}
        >
          Niranjana L  I.
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
