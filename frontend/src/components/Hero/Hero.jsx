import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { removeBackgroundRMBG3 } from '../../utils/removeBackground';
import { useProfile } from '../../ProfileContext';
import { useMediaQuery } from '../../utils/useIsMobile';
import './Hero.css';

const HERO_SOURCE_IMAGE = import.meta.env.VITE_HERO_SOURCE_IMAGE;

const Hero = () => {
  const { profile, resolveMediaUrl } = useProfile();
  const [briaCutoutUrl, setBriaCutoutUrl] = useState(null);
  const heroRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 860px)');

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const wordY = useTransform(smoothProgress, [0, 1], [0, 96]);
  const wordScale = useTransform(smoothProgress, [0, 1], [1, 1.07]);
  const wordOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.12]);

  const copyY = useTransform(smoothProgress, [0, 1], [0, -64]);
  const copyOpacity = useTransform(smoothProgress, [0, 0.72], [1, 0]);

  const modelY = useTransform(smoothProgress, [0, 1], [0, 46]);
  const modelScale = useTransform(smoothProgress, [0, 1], [1, 1.09]);
  const modelOpacity = useTransform(smoothProgress, [0, 0.92], [1, 0.25]);

  const spotlightScale = useTransform(smoothProgress, [0, 1], [1, 1.26]);
  const spotlightX = useTransform(smoothProgress, [0, 1], ['0%', '-6%']);

  useEffect(() => {
    if (!HERO_SOURCE_IMAGE) return undefined;
    let active = true;
    removeBackgroundRMBG3(HERO_SOURCE_IMAGE)
      .then((url) => {
        if (active && url) setBriaCutoutUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const portraitSrc = briaCutoutUrl || resolveMediaUrl(profile.heroImage);
  const taglineLines = (profile.heroTagline || '').split('\n');

  return (
    <section className="editorial-hero" id="home" ref={heroRef}>
      {/* Ambient obsidian + crimson studio lighting */}
      <div className="editorial-hero-bg" aria-hidden="true">
        <motion.div
          className="hero-crimson-spotlight"
          style={isMobile ? undefined : { scale: spotlightScale, x: spotlightX }}
        />
        <div className="hero-crimson-ambient" />
        <div className="hero-vignette" />
      </div>

      <div className="editorial-hero-stage">
        {/* Giant Serif Backdrop Title */}
        <motion.div
          className="hero-portfolio-wrap"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={isMobile ? undefined : { y: wordY, scale: wordScale, opacity: wordOpacity }}
        >
          <span className="hero-portfolio-word" aria-label="Portfolio">
            PORTFOLIO
          </span>
        </motion.div>

        {/* Left Column Editorial Typography */}
        <motion.div
          className="hero-left-copy"
          style={isMobile ? undefined : { y: copyY, opacity: copyOpacity }}
        >
          <motion.h1
            className="hero-role-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          >
            {profile.role}
          </motion.h1>

          <motion.p
            className="hero-tagline"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {taglineLines.map((line, i) => (
              <React.Fragment key={i}>
                {line}
                {i < taglineLines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </motion.p>

          <motion.div
            className="hero-crimson-rule"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left center' }}
          />
        </motion.div>

        {/* Right Side Model Cutout Anchored Flush to Bottom */}
        <motion.div
          className="hero-model-wrap"
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          style={isMobile ? undefined : { y: modelY, scale: modelScale, opacity: modelOpacity }}
        >
          <div className="hero-model-halo" aria-hidden="true" />
          <img
            src={portraitSrc}
            alt={`${profile.name} — ${profile.role}`}
            className="hero-model-img"
            onError={(e) => {
              e.currentTarget.src = '/image/hero-waist-cutout.png';
            }}
          />
        </motion.div>
      </div>

      {/* Bottom crimson divider line */}
      <div className="hero-bottom-divider" aria-hidden="true" />
    </section>
  );
};

export default Hero;
