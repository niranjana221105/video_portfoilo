import React from "react";
import { motion } from "framer-motion";

const ProcessCard = ({ num, date, title, description, rotationClass, alignLeft }) => {
  return (
    <div className={`w-full flex ${alignLeft ? "justify-start md:pr-12" : "justify-end md:pl-12"} my-8`}>
      <motion.div
        initial="inactive"
        whileInView="active"
        viewport={{ once: false, amount: 0.6 }}
        variants={{
          inactive: {
            backgroundColor: "#FFFFFF",
            color: "#111111",
            borderColor: "rgba(17, 17, 17, 0.15)",
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
            scale: 0.96,
          },
          active: {
            backgroundColor: "#FF2A2A",
            color: "#FFFFFF",
            borderColor: "#FF2A2A",
            boxShadow: "0 20px 40px rgba(255, 42, 42, 0.45)",
            scale: 1.02,
          }
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`w-full md:w-[450px] border p-8 rounded-3xl relative overflow-hidden select-none cursor-default ${rotationClass}`}
      >
        {/* Dark Red Overlay on Active (managed through CSS transition) */}
        <div className="absolute inset-0 bg-[#bd1515] opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />

        {/* Number Badge */}
        <div className="flex justify-between items-center mb-6">
          <span className="text-4xl font-black font-outfit opacity-20">{num}</span>
          <span className="text-xs font-bold tracking-widest uppercase py-1 px-3 rounded-full border border-current/25 bg-current/5">
            {date}
          </span>
        </div>

        {/* Card Title */}
        <h3 className="text-2xl font-black tracking-tight font-outfit uppercase mb-3">
          {title}
        </h3>

        {/* Description */}
        <div className="text-sm font-normal leading-relaxed opacity-85">
          {description}
        </div>

        {/* Decorative corner block */}
        <div className="absolute right-0 bottom-0 w-8 h-8 bg-current opacity-10 rounded-tl-2xl" />
      </motion.div>
    </div>
  );
};

export default function Process() {
  return (
    <section id="experience" className="relative bg-white text-black py-28 px-6 grid-pattern overflow-hidden">
      
      {/* Container */}
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-20 relative">
          <span className="inline-block text-xs font-bold tracking-widest text-white bg-[#FF2A2A] px-4 py-1.5 rounded-full uppercase mb-4">
            My Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter font-outfit uppercase leading-[0.95] mb-6">
            Education & Experience
          </h2>
          <p className="text-gray-500 font-light text-base leading-relaxed">
            A snapshot of my academic background and hands-on data science experience.
          </p>

          {/* Hand-Drawn Sketch Arrow SVG */}
          <div className="absolute right-[-40px] bottom-[-30px] hidden lg:block select-none opacity-70 pointer-events-none">
            <svg className="w-24 h-24 text-[#FF2A2A]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 20 C 35 15, 65 30, 50 65 C 45 75, 25 85, 35 60" />
              <path d="M25 60 L38 58 L32 72" />
            </svg>
          </div>
        </div>

        {/* Timeline Timeline Wrapper */}
        <div className="relative">
          
          {/* Central Vertical Line (Desktop only) */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-neutral-200 -translate-x-1/2 hidden md:block" />
          
          {/* Timeline Cards Container */}
          <div className="relative flex flex-col gap-4">
            
            <ProcessCard 
              num="01" 
              date="2023 – Present"
              title="B.E. Computer Science and Engineering"
              description={<>
                <p className="font-semibold">Rathinam Technical Campus, Coimbatore</p>
                <p className="mt-2">CGPA: 9.00</p>
              </>}
              rotationClass="transform md:rotate-1" 
              alignLeft={false} 
            />

            <ProcessCard 
              num="02" 
              date="2022 – 2023"
              title="Higher Secondary"
              description={<>
                <p className="font-semibold">Oxford Matric Higher Secondary School, Tenkasi</p>
                <p className="mt-2">Percentage: 86.83%</p>
              </>}
              rotationClass="transform md:-rotate-1" 
              alignLeft={true} 
            />

            <ProcessCard
              num="03"
              date="November 2026 – Present"
              title="AI Developer Intern"
              description={<>
                <p className="font-semibold">ISM Data Technology – Tenkasi</p>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>Working on AI-driven application development by exploring machine learning concepts and integrating intelligent solutions into real-world applications.</li>
                  <li>Assisting in building and improving AI-powered features through Python programming, data processing, API integration, and application testing.</li>
                </ul>
              </>}
              rotationClass="transform md:rotate-2"
              alignLeft={false}
            />

            <ProcessCard 
              num="04" 
              date="January 2026 – June 2026"
              title="Data Science Intern"
              description={<>
                <p className="font-semibold">Sabudh Foundation — Remote, Punjab</p>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  <li>Analyzed and cleaned datasets using Python, Pandas, and NumPy to prepare data for modeling.</li>
                  <li>Built and evaluated machine learning models to generate insights from real-world data.</li>
                </ul>
              </>}
              rotationClass="transform md:rotate-2"
              alignLeft={true}
            />

          </div>

        </div>

        {/* Bottom Section */}
        <div className="text-center mt-24">
          <motion.p 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-playfair italic text-[#FF2A2A] transform -rotate-2 select-none"
          >
            Growing with every experience.
          </motion.p>
        </div>

      </div>

    </section>
  );
}
