import React from "react";
import { motion } from "framer-motion";

const SparkleStar = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" fill="black"/>
  </svg>
);

export default function About() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Java", "Python", "SQL", "JavaScript"]
    },
    {
      title: "Web Technologies",
      skills: ["HTML", "CSS"]
    },
    {
      title: "Database",
      skills: ["PostgreSQL", "MongoDB"]
    },
    {
      title: "Tools & Platforms",
      skills: ["Git", "GitHub", "Figma", "Jupyter Notebook", "Power BI"]
    },
    {
      title: "Core Subjects",
      skills: ["Data Structures and Algorithms", "Object-Oriented Programming"]
    },
    {
      title: "Soft Skills",
      skills: ["Team Collaboration", "Time Management", "Adaptability", "Leadership"]
    }
  ];

  return (
    <section id="about" className="relative bg-[#FF2A2A] text-black pt-24 pb-36 px-6 select-none overflow-hidden">
      
      {/* Decorative Star 1 */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], rotate: [0, 45, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-12 right-12 w-8 h-8 opacity-25"
      >
        <SparkleStar className="w-full h-full" />
      </motion.div>

      {/* Decorative Star 2 */}
      <motion.div 
        animate={{ scale: [1, 1.15, 1], rotate: [0, -30, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-24 left-8 w-10 h-10 opacity-20"
      >
        <SparkleStar className="w-full h-full" />
      </motion.div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Lanyard Hanging Badge */}
        <div className="lg:col-span-5 flex flex-col items-center relative pt-12 lg:pt-20 min-h-[480px]">
          
          {/* Lanyard Band - suspended from the top */}
          <div className="absolute top-0 w-2.5 h-28 bg-neutral-900 shadow-md rounded-b-md z-20" />
          
          {/* Metal Clip */}
          <div className="absolute top-28 w-6 h-5 bg-zinc-400 border border-zinc-500 rounded-t-sm z-20 shadow-sm flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-neutral-800" />
          </div>

          {/* Developer Card Badge */}
          <motion.div
            initial={{ rotate: -8, y: 150, opacity: 0 }}
            whileInView={{ rotate: -3, y: 110, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            whileHover={{ rotate: 0, scale: 1.03, y: 100 }}
            transition={{ type: "spring", stiffness: 60, damping: 15 }}
            className="w-72 bg-zinc-900 border border-zinc-800 text-white rounded-2xl p-5 shadow-2xl flex flex-col items-center relative z-10"
          >
            {/* ID Barcode Header */}
            <div className="w-full flex justify-between items-center border-b border-zinc-800 pb-3 mb-4">
              <span className="text-[9px] tracking-widest text-[#FF2A2A] font-bold">SOFTWARE ENGINEERING</span>
              <span className="text-[9px] text-zinc-500 font-mono">EST. 2023</span>
            </div>

            {/* Profile Photo Wrapper */}
            <div className="w-56 h-60 bg-zinc-800 border border-zinc-700 rounded-xl overflow-hidden shadow-inner relative group">
              <img 
                src="/image_pose_1.png"
                alt="Niranjana L I"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent py-2 text-center">
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#FF2A2A]">Aspiring Software Engineer</span>
              </div>
            </div>

            {/* Dev Badge Info */}
            <div className="w-full mt-4 text-left font-sans text-xs flex flex-col gap-2">
              <div className="flex justify-between border-b border-zinc-800 pb-1.5">
                <span className="text-zinc-500 font-semibold uppercase text-[9px] tracking-wide">ORGANIZATION</span>
                <span className="text-white font-bold text-[10px]">RTC, COIMBATORE</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800 pb-1.5">
                <span className="text-zinc-500 font-semibold uppercase text-[9px] tracking-wide">MAJOR</span>
                <span className="text-white font-bold text-[10px]">B.E. CSE</span>
              </div>
              <div className="flex justify-between border-b border-zinc-800 pb-1.5">
                <span className="text-zinc-500 font-semibold uppercase text-[9px] tracking-wide">ACADEMICS</span>
                <span className="text-white font-bold text-[10px]">9.00 CGPA</span>
              </div>
            </div>

            {/* Barcode SVG */}
            <div className="w-full mt-5 opacity-40 hover:opacity-80 transition-opacity">
              <svg className="w-full h-6" viewBox="0 0 100 20" xmlns="http://www.w3.org/2000/svg">
                <rect width="100" height="20" fill="transparent" />
                <rect x="5" y="2" width="2" height="16" fill="white" />
                <rect x="9" y="2" width="4" height="16" fill="white" />
                <rect x="15" y="2" width="1" height="16" fill="white" />
                <rect x="18" y="2" width="2" height="16" fill="white" />
                <rect x="22" y="2" width="3" height="16" fill="white" />
                <rect x="27" y="2" width="1" height="16" fill="white" />
                <rect x="30" y="2" width="4" height="16" fill="white" />
                <rect x="36" y="2" width="2" height="16" fill="white" />
                <rect x="40" y="2" width="1" height="16" fill="white" />
                <rect x="43" y="2" width="3" height="16" fill="white" />
                <rect x="48" y="2" width="2" height="16" fill="white" />
                <rect x="52" y="2" width="4" height="16" fill="white" />
                <rect x="58" y="2" width="1" height="16" fill="white" />
                <rect x="61" y="2" width="2" height="16" fill="white" />
                <rect x="65" y="2" width="3" height="16" fill="white" />
                <rect x="70" y="2" width="1" height="16" fill="white" />
                <rect x="73" y="2" width="4" height="16" fill="white" />
                <rect x="79" y="2" width="2" height="16" fill="white" />
                <rect x="83" y="2" width="1" height="16" fill="white" />
                <rect x="86" y="2" width="3" height="16" fill="white" />
                <rect x="91" y="2" width="4" height="16" fill="white" />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Right Column: About Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-6xl md:text-7xl font-black font-outfit uppercase tracking-tighter leading-none mb-6">
              Hello!
            </h2>
            
            <p className="text-lg md:text-xl font-medium leading-relaxed max-w-2xl text-black">
              I am <span className="font-extrabold uppercase border-b-2 border-black pb-0.5">NIRANJANA L I</span>, an aspiring Software Engineer.
            </p>

            <p className="mt-4 text-base md:text-lg leading-relaxed text-black/85 max-w-xl font-light">
              Aspiring Software Engineer with a solid foundation in Java, web development, and database management. Passionate about building innovative, scalable solutions while continuously growing technical skills and contributing meaningfully to organizational success.
            </p>
          </motion.div>

          {/* Profile and certifications */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-black/15 pt-6 text-black">
            <div>
              <h4 className="text-xs uppercase font-extrabold tracking-wider text-black/60 mb-2">Professional Title</h4>
              <p className="font-bold text-sm font-outfit">Aspiring Software Engineer</p>
              <p className="text-xs text-black/75">Java • Web Development • Database Management</p>
            </div>
            <div>
              <h4 className="text-xs uppercase font-extrabold tracking-wider text-black/60 mb-2">Certifications</h4>
              <ul className="text-xs flex flex-col gap-1.5">
                <li>&bull; <span className="font-semibold">Introduction to Java</span> — DataCamp</li>
                <li>&bull; <span className="font-semibold">Data Analytics Job Simulation</span> — Deloitte</li>
              </ul>
            </div>
          </div>

          {/* Skills Grid */}
          <motion.div
            id="skills"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 pt-6 border-t border-black/15"
          >
            <h3 className="text-xs uppercase font-extrabold tracking-widest text-black/50 mb-4">Core Skills Portfolio</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {skillCategories.map((category) => (
                <div key={category.title} className="flex flex-col">
                  <span className="text-[10px] font-extrabold uppercase text-black/60 tracking-wider mb-2 font-mono">
                    {category.title}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((s) => (
                      <span 
                        key={s} 
                        className="text-[11px] font-semibold bg-white/15 px-2 py-1 rounded border border-black/10 hover:bg-black hover:text-white transition-colors duration-200"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Torn Paper Transition SVG */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg className="relative block w-full h-[60px]" viewBox="0 0 1200 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L20,38 L40,12 L60,40 L80,24 L100,50 L120,18 L140,44 L160,10 L180,36 L200,8 L220,48 L240,20 L260,35 L280,12 L300,44 L320,18 L340,52 L360,15 L380,38 L400,10 L420,46 L440,22 L460,38 L480,12 L500,42 L520,18 L540,49 L560,14 L580,37 L600,8 L620,44 L640,20 L660,38 L680,12 L700,42 L720,18 L740,49 L760,14 L780,37 L800,8 L820,44 L840,20 L860,38 L880,12 L900,42 L920,18 L940,49 L960,14 L980,37 L1000,8 L1020,44 L1040,20 L1060,38 L1080,12 L1100,42 L1120,18 L1140,49 L1160,14 L1180,37 L1200,0 L1200,120 L0,120 Z" fill="#FFFFFF"/>
        </svg>
      </div>

    </section>
  );
}
