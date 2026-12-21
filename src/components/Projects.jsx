import React from "react";
import { motion } from "framer-motion";
import { Activity, Database, GraduationCap, MapPin } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Smart Prescription Validator with Drug Interaction Checker",
      subtitle: "AI-Based Prescription Safety",
      description: [
        "Built an AI-based prescription analysis system using OCR to extract and validate prescription details.",
        "Detects potential drug interactions and dosage errors, with real-time alerts to enhance patient safety and help reduce medication mistakes."
      ],
      tags: ["React.js", "Node.js", "PostgreSQL", "OCR"],
      icon: <Activity size={24} className="text-[#FF2A2A]" />
    },
    {
      title: "Student Performance Analysis Dashboard",
      subtitle: "Power BI Analytics Project",
      description: [
        "Designed an interactive Power BI dashboard using 1,000+ student records to analyze attendance, academic performance, and grade distribution.",
        "Interactive KPI cards, charts, and filters reveal data-driven insights for academic decisions."
      ],
      tags: ["Power BI"],
      icon: <Database size={24} className="text-[#FF2A2A]" />
    },
    {
      title: "Tourist - Travel Website",
      subtitle: "Tenkasi Travel Discovery & Booking",
      description: [
        "A multi-page travel website for discovering Tenkasi, with destination filters and detailed views for eight destinations.",
        "Includes trip-type and package guides, reviews, contact pages, and a multi-step demo booking flow."
      ],
      tags: ["React", "TypeScript", "Vite", "React Router", "Motion", "lucide-react"],
      icon: <MapPin size={24} className="text-[#FF2A2A]" />
    },
    {
      title: "EduMentor - AI-Powered Student Performance Predictor & Personalized Learning Assistant",
      subtitle: "AI-Powered Educational Application",
      description: [
        "Predicts student academic performance using a trained machine learning model and answers academic questions through Retrieval-Augmented Generation (RAG).",
        "Generates personalized daily study schedules, weekly timetables, and exam preparation strategies."
      ],
      tags: ["Python", "Streamlit", "LangChain", "Groq Llama 3.1", "FAISS", "HuggingFace Embeddings", "Scikit-learn", "Pandas", "NumPy"],
      icon: <GraduationCap size={24} className="text-[#FF2A2A]" />
    }
  ];

  return (
    <section id="projects" className="relative bg-zinc-950 text-white py-28 px-6 overflow-hidden border-t border-neutral-900">
      
      {/* Decorative background radial glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#FF2A2A]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#FF2A2A]/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="inline-block text-[10px] font-bold tracking-[0.25em] uppercase text-[#FF2A2A] mb-3">
            Featured Creations
          </span>
          <h2 className="text-4xl md:text-5xl font-black font-outfit uppercase tracking-tighter leading-none mb-6">
            Projects Portfolio
          </h2>
          <p className="text-gray-400 font-light text-base max-w-lg mx-auto leading-relaxed">
            Four projects spanning healthcare, academic analytics, travel, and personalized learning.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-zinc-900/40 border border-white/5 hover:border-[#FF2A2A]/20 backdrop-blur-md p-8 md:p-10 rounded-3xl flex flex-col justify-between transition-all duration-300 shadow-xl group hover:shadow-[#FF2A2A]/5"
            >
              <div>
                {/* Header Info */}
                <div className="flex justify-between items-start gap-4 mb-6">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5 group-hover:bg-[#FF2A2A]/10 group-hover:border-[#FF2A2A]/20 transition-all duration-300">
                    {proj.icon}
                  </div>
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pt-2">
                    0{idx + 1} / PROJECT
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-black font-outfit uppercase tracking-tight leading-tight mb-2 group-hover:text-[#FF2A2A] transition-colors duration-200">
                  {proj.title}
                </h3>
                
                {/* Subtitle */}
                <span className="block text-xs font-semibold text-neutral-400 tracking-wider mb-6 font-mono">
                  {proj.subtitle}
                </span>

                {/* Description Bullets */}
                <ul className="text-sm font-light text-gray-300 space-y-3 mb-8">
                  {proj.description.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="text-[#FF2A2A] mt-1.5 shrink-0 block w-1.5 h-1.5 rounded-full" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {proj.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="text-[10px] font-semibold font-mono bg-white/5 border border-white/10 text-neutral-300 py-1 px-2.5 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
}
