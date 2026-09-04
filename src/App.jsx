import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Process from './components/Process';
import Footer from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 1.8s allows the 1.6s clip-path fill animation to complete fully,
    // after which AnimatePresence will trigger the exit shutter transition.
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader key="preloader" />}
      </AnimatePresence>

      {/* Main website layout, loaded and visible underneath the preloader exit shutter */}
      <div className="relative min-h-screen bg-black text-white font-sans selection:bg-[#FF2A2A] selection:text-white">
        <Navbar />
        <Hero />
        <About />
        <Projects />
        <Process />
        <Footer />
      </div>
    </>
  );
}

export default App;
