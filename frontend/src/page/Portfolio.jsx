import React, { useState } from 'react';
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
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <>
      {loading && <Preloader onFinish={() => setLoading(false)} />}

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
