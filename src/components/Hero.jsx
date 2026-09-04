import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";

export default function Hero() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const handlePlayToggle = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch((err) => {
          console.error("Video playback failed: ", err);
        });
      }
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
  };

  return (
    <section id="home" className="relative h-screen w-full flex items-center overflow-hidden bg-black">
      
      {/* Background Media (Plays local compiled video file with audio) */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <video
          ref={videoRef}
          src="/portfolio_video.mp4"
          poster="/image_pose_1.png"
          onEnded={handleVideoEnded}
          className="h-full w-full object-cover filter brightness-[0.38]"
          playsInline
        />
        
        {/* Dark vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent pointer-events-none" />
        {/* Global Dark overlay */}
        <div className="absolute inset-0 bg-black/35 z-0 pointer-events-none" />
      </div>

      {/* Hero Content Area */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center h-full pt-16">
        
        {/* Left Content Column */}
        <div className="md:col-span-7 flex flex-col justify-center text-left text-white select-none">
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1], delay: 1.4 }}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter leading-[0.9] font-outfit"
          >
            Hi, I'm a<br />
            <span className="text-stroke-white text-5xl sm:text-7xl md:text-8xl block mt-2 uppercase font-black">
              CS & Eng. Student
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 1.6 }}
            className="mt-6 text-base md:text-lg text-gray-300 font-light max-w-lg leading-relaxed font-outfit"
          >
            Passionate about bridging Python software engineering and clean UI/UX Design. Building intelligent, user-centric, and scalable solutions for cloud platforms.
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
          </motion.div>
        </div>

        {/* Right Play Reel Column */}
        <div className="md:col-span-5 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 1.6 }}
            className="flex flex-col items-center gap-4"
          >
            <button
              onClick={handlePlayToggle}
              className="relative w-28 h-28 md:w-36 md:h-36 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center transition-all duration-500 hover:border-[#FF2A2A]/50 hover:scale-110 active:scale-95 group glow-red-hover"
            >
              {/* Spinning border on play */}
              {isPlaying && (
                <div className="absolute inset-[-4px] rounded-full border-2 border-dashed border-[#FF2A2A] animate-spin" style={{ animationDuration: '12s' }} />
              )}
              
              {/* Inner Pulsing Ring */}
              <div className="absolute inset-2 rounded-full bg-white/10 group-hover:bg-[#FF2A2A]/20 transition-colors duration-300" />
              
              {/* Play/Pause Icon */}
              {isPlaying ? (
                <Pause size={36} className="text-white group-hover:scale-110 transition-transform duration-300" fill="white" />
              ) : (
                <Play size={36} className="text-white translate-x-1 group-hover:scale-110 transition-transform duration-300" fill="white" />
              )}
            </button>
            <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] text-gray-400 group-hover:text-white uppercase transition-colors">
              {isPlaying ? "PAUSE REEL" : "PLAY REEL"}
            </span>
          </motion.div>
        </div>
      </div>
      
      {/* Bottom fade out to next section */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
