import React, { useState, useCallback } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import '../App.css';
import Preloader from '../components/Preloader/Preloader';
import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Skills from '../components/Skills/Skills';
import Projects from '../components/Projects/Projects';
import Experience from '../components/Experience/Experience';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';

function Portfolio() {
  const [loading, setLoading] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return !sessionStorage.getItem('anas_preloaded');
    } catch {
      return true;
    }
  });

  const handleFinish = useCallback(() => {
    try {
      sessionStorage.setItem('anas_preloaded', '1');
    } catch {
      // ignore storage failure
    }
    setLoading(false);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <>
      {loading && <Preloader onFinish={handleFinish} />}

      <motion.div
        className="scroll-progress-bar"
        style={{ scaleX, transformOrigin: '0% 50%', width: '100%' }}
        aria-hidden="true"
      />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default Portfolio;
