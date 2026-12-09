import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { FiDownload, FiExternalLink } from 'react-icons/fi';
import { useProfile } from '../../ProfileContext';
import { useMediaQuery } from '../../utils/useIsMobile';
import './About.css';

const TECHS = [
  'React.js', 'Node.js', 'Express.js', 'MongoDB',
  'PostgreSQL', 'Prisma ORM', 'JavaScript ES6+', 'Git & GitHub',
];

const parseMetric = (str, defaultNum, defaultSuffix) => {
  const match = String(str || '').match(/^(\d+)(.*)$/);
  if (!match) return { target: defaultNum, suffix: defaultSuffix };
  return { target: parseInt(match[1], 10), suffix: match[2] || '' };
};

const CountMetric = ({ target, suffix, label, active }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return undefined;
    let raf;
    const duration = 1100;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return (
    <div className="poster-metric">
      <span className="poster-metric-val">
        {count}
        {suffix}
      </span>
      <span className="poster-metric-lbl">{label}</span>
    </div>
  );
};

const About = () => {
  const { profile, resolveMediaUrl } = useProfile();
  const sectionRef = useRef(null);
  const [metricsActive, setMetricsActive] = useState(false);
  const isMobile = useMediaQuery('(max-width: 860px)');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 25,
    restDelta: 0.001,
  });

  const titleY = useTransform(smooth, [0, 0.5, 1], [64, 0, -48]);
  const titleScale = useTransform(smooth, [0, 0.45, 1], [0.92, 1, 1.07]);
  const cutoutY = useTransform(smooth, [0, 0.5, 1], [85, 0, -28]);
  const cutoutScale = useTransform(smooth, [0, 0.5, 1], [0.94, 1, 1.06]);
  const bioY = useTransform(smooth, [0, 0.5, 1], [54, 0, -32]);
  const signatureY = useTransform(smooth, [0, 0.5, 1], [32, 0, -18]);
  const glowScale = useTransform(smooth, [0, 0.5, 1], [0.88, 1.05, 1.2]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMetricsActive(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const years = parseMetric(profile.yearsExp, 2, '+');
  const projects = parseMetric(profile.projectsCount, 15, '+');
  const commitment = parseMetric(profile.commitment, 100, '%');
  const resumeHref = resolveMediaUrl(profile.resumeUrl) || '/Muhammed-Anas-KT-Resume.pdf';
  const aboutImgSrc = resolveMediaUrl(profile.aboutImage) || '/image/anas_hero_cutout.png';

  return (
    <section className="about-poster-section" id="about" ref={sectionRef}>
      <div className="about-poster-bg" aria-hidden="true">
        <motion.div className="about-crimson-glow" style={isMobile ? undefined : { scale: glowScale }} />
        <div className="about-vignette" />
      </div>

      <div className="about-poster-stage">
        <motion.div
          className="about-giant-wrap"
          style={isMobile ? undefined : { y: titleY, scale: titleScale }}
          initial={isMobile ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 'some' }}
        >
          <h2 className="about-giant-title" aria-label="About Me">
            <span className="about-word-white">ABOUT</span>{' '}
            <span className="about-word-crimson">ME</span>
          </h2>
        </motion.div>

        <div className="about-poster-foreground">
          <motion.div
            className="about-cutout-col"
            style={isMobile ? undefined : { y: cutoutY, scale: cutoutScale }}
            initial={isMobile ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 'some' }}
          >
            <div className="about-cutout-halo" aria-hidden="true" />
            <img
              src={aboutImgSrc}
              alt={profile.name}
              className="about-cutout-img"
              decoding="async"
              onError={(e) => {
                e.currentTarget.src = '/image/anas_hero_cutout.png';
              }}
            />

            {!isMobile && (
              <motion.div
                className="about-signature-block"
                style={{ y: signatureY }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, amount: 'some' }}
              >
                <span className="about-signature-script">Muhammed Anas</span>
                <span className="about-signature-sub">
                  {profile.role} · {profile.location}
                </span>
              </motion.div>
            )}
          </motion.div>

          <motion.div
            className="about-bio-col"
            style={isMobile ? undefined : { y: bioY }}
            initial={isMobile ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 'some' }}
          >
            <span className="about-eyebrow-tag">01 // WHO I AM</span>

            <p className="about-poster-bio">{profile.aboutBio}</p>

            <div className="about-resume-row">
              <a
                href={resumeHref}
                download="Muhammed-Anas-KT-Resume.pdf"
                className="about-resume-btn"
                id="about-download-resume"
              >
                <FiDownload size={15} />
                <span>Download Resume</span>
                <span className="about-resume-badge">PDF</span>
              </a>
              <a
                href={resumeHref}
                target="_blank"
                rel="noreferrer"
                className="about-resume-preview"
                id="about-view-resume"
              >
                <span>View CV</span>
                <FiExternalLink size={13} />
              </a>
            </div>

            <div className="about-poster-rule" />

            <div className="about-poster-metrics">
              <CountMetric target={years.target} suffix={years.suffix} label="Years Exp" active={metricsActive} />
              <CountMetric target={projects.target} suffix={projects.suffix} label="Projects" active={metricsActive} />
              <CountMetric target={commitment.target} suffix={commitment.suffix} label="Commitment" active={metricsActive} />
            </div>

            <div className="about-poster-tags">
              {TECHS.map((tech, idx) => (
                <motion.span
                  key={tech}
                  className="about-poster-chip"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
