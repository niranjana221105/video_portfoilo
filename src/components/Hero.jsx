import { motion } from "framer-motion";
import { Download } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen md:h-screen w-full flex items-center overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-[#120708] pointer-events-none" />
      <div className="absolute right-0 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-[#FF2A2A]/10 blur-[140px] pointer-events-none" />

      {/* Hero Content Area */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center min-h-screen md:h-full pt-24 pb-16 md:pt-16 md:pb-0">
        
        {/* Left Content Column */}
        <div className="md:col-span-7 flex flex-col justify-center text-left text-white select-none">
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1], delay: 1.4 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tighter leading-[0.9] font-outfit"
          >
            Hi, I'm Niranjana<br />
            <span className="text-stroke-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl block mt-2 uppercase font-black">
              Aspiring Software Engineer
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 1.6 }}
            className="mt-6 text-base md:text-lg text-gray-300 font-light max-w-lg leading-relaxed font-outfit"
          >
            Aspiring Software Engineer with a solid foundation in Java, web development, and database management. Passionate about building innovative, scalable solutions while continuously growing technical skills and contributing meaningfully to organizational success.
          </motion.p>

          {/* CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 1.8 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a 
              href="#projects"
              className="px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-wider text-black bg-white hover:bg-[#FF2A2A] hover:text-white transition-all duration-300 transform hover:scale-105"
            >
              View My Work
            </a>
            <a 
              href="mailto:niranjana221105@gmail.com"
              className="px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-wider text-white border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white hover:text-black transition-all duration-300"
            >
              Contact Me
            </a>
            <a
              href="/Niranjana%20Resume.pdf"
              download="Niranjana-L-I-Resume.pdf"
              className="px-8 py-3.5 rounded-full text-sm font-semibold uppercase tracking-wider text-white border border-white/20 bg-white/5 backdrop-blur-md hover:bg-white hover:text-black transition-all duration-300 inline-flex items-center gap-2"
            >
              <Download size={16} />
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Right Profile Image */}
        <div className="md:col-span-5 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 1.6 }}
            className="relative w-full max-w-[380px] md:max-w-[400px] lg:max-w-[460px]"
          >
            <div className="absolute inset-8 rounded-full bg-[#FF2A2A]/10 blur-[80px]" />
            <motion.img
              src="/image_pose_2.png"
              alt="Niranjana L I"
              width="1024"
              height="1024"
              loading="eager"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 1.8 }}
              className="relative block h-auto max-h-[66vh] w-full rounded-2xl object-contain drop-shadow-[0_18px_48px_rgba(255,42,42,0.2)]"
            />
          </motion.div>
        </div>
      </div>
      
      {/* Bottom fade out to next section */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
