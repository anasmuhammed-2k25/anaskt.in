import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink, FiChevronLeft, FiChevronRight, FiBookOpen, FiArrowUpRight, FiLayers } from 'react-icons/fi';
import './Projects.css';

import { API_URL, apiFetch } from '../../api';
import { useMediaQuery } from '../../utils/useIsMobile';

const fallbackProjects = [
  {
    _id: 'p1',
    title: 'Freshora – Online Fruit & Vegetable Market',
    category: 'Full-Stack E-Commerce',
    description:
      'Full-stack e-commerce platform with search filters, JWT authentication, role-based access for admins and customers, RESTful APIs for products & cart, Razorpay payment integration, and clean MVC architecture.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay'],
    github: 'https://github.com/anasmuhammed-2k25/Freshora-market.git',
    demo: 'https://github.com/anasmuhammed-2k25/Freshora-market.git',
  },
  {
    _id: 'p2',
    title: 'GrandFort – Event & Catering Platform',
    category: 'Full-Stack Booking System',
    description:
      'Event and catering booking platform supporting multiple event types, JWT authentication, role-based admin/customer access, worker assignment APIs, and optimized dynamic React rendering under MVC architecture.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth'],
    github: 'https://github.com/anasmuhammed-2k25/catering',
    demo: 'https://github.com/anasmuhammed-2k25/catering',
  },
  {
    _id: 'p3',
    title: 'Multi-Industry ERP Platform',
    category: 'Enterprise Resource Planning',
    description:
      'Multi-tenant ERP system for retail, restaurant, gym, salon, laundry, medical, and textile businesses. Built inventory & sales workflows (products, purchases, stock transfers, invoicing) with Prisma/PostgreSQL, RBAC, barcode/QR generation, and PDF/Excel exports.',
    tags: ['Next.js', 'Node.js', 'Express.js', 'PostgreSQL', 'Prisma ORM'],
    github: 'https://github.com/misriyaa/erp-intern.git',
    demo: 'https://github.com/misriyaa/erp-intern.git',
  },
];

const resolveProjectImgUrl = (path) => {
  if (!path) return '';
  if (path.includes('ChatGPT Image Apr 26, 2026')) return '';
  if (path.startsWith('http') || path.startsWith('/image/')) return encodeURI(path);
  if (path.startsWith('/')) return encodeURI(`${API_URL || ''}${path}`);
  return encodeURI(`${API_URL || ''}/images/${path}`);
};

/* ── Editorial Case-Study Preview Frame (Image or Bespoke UI Mockup) ─ */
const ProjectPreviewFrame = ({ project, folioNum }) => {
  const rawSrc = resolveProjectImgUrl(project?.thumbnail || project?.image);
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(rawSrc) && !imgFailed;

  return (
    <div className="book-img-frame">
      {showImage ? (
        <img
          src={rawSrc}
          alt={project.title}
          className="book-img"
          decoding="async"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <div className="book-mockup-cover" aria-hidden="true">
          <div className="mockup-browser-bar">
            <span className="mockup-dots">
              <span /><span /><span />
            </span>
            <span className="mockup-domain">anaskt.in // project-{folioNum}</span>
          </div>
          <div className="mockup-canvas">
            <span className="mockup-big-num">{folioNum}</span>
            <div className="mockup-badge-line">
              <FiLayers size={14} />
              <span>{project.category || 'Full-Stack App'}</span>
            </div>
            <div className="mockup-title-ghost">{project.title}</div>
            <div className="mockup-stack-row">
              {(project.tags || []).slice(0, 3).map((tag) => (
                <span key={tag} className="mockup-chip">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      )}
      <div className="book-img-overlay" aria-hidden="true" />
      <div className="book-img-corner-badge">
        <span>CASE STUDY {folioNum}</span>
        <FiArrowUpRight size={13} />
      </div>
    </div>
  );
};

/* ── Single 3D Flipping Book Page Spread (Desktop) ── */
const BookPageSpread = ({ p, i, total, progress, isActive }) => {
  const isLast = i === total - 1;
  const slice = 1 / total;
  const turnStart = i * slice + slice * 0.12;
  const turnEnd = (i + 1) * slice;
  const enterStart = Math.max(0, (i - 1) * slice + slice * 0.25);
  const enterEnd = i * slice + slice * 0.08;

  const rotateY = useTransform(
    progress,
    isLast ? [0, 1] : [turnStart, turnEnd],
    isLast ? [0, 0] : [0, -92]
  );
  const translateX = useTransform(
    progress,
    isLast ? [0, 1] : [turnStart, turnEnd],
    isLast ? ['0%', '0%'] : ['0%', '-16%']
  );
  const pageScale = useTransform(
    progress,
    i === 0 ? [0, 1] : [enterStart, enterEnd],
    i === 0 ? [1, 1] : [0.95, 1]
  );
  const pageOpacity = useTransform(
    progress,
    isLast
      ? [Math.max(0, enterStart), Math.max(0.01, enterEnd)]
      : [turnStart, turnEnd - slice * 0.18, turnEnd],
    isLast ? (i === 0 ? [1, 1] : [0.45, 1]) : [1, 1, 0]
  );

  const folioNum = String(i + 1).padStart(2, '0');

  return (
    <motion.article
      className={`book-page ${isActive ? 'book-page--active' : ''}`}
      style={{
        zIndex: total - i,
        rotateY,
        x: translateX,
        scale: pageScale,
        opacity: pageOpacity,
        transformOrigin: 'left center',
      }}
    >
      <div className="book-spine-crease" aria-hidden="true" />
      <div className="book-page-watermark" aria-hidden="true">
        {folioNum}
      </div>

      {/* Left Spread: Floating Preview Frame */}
      <div className="book-spread-media">
        <ProjectPreviewFrame project={p} folioNum={folioNum} />
      </div>

      {/* Right Spread: Clean Editorial Typography & Actions */}
      <div className="book-spread-content">
        <div className="book-content-top">
          <div className="book-meta-row">
            <span className="book-page-folio">
              {folioNum} / {String(total).padStart(2, '0')}
            </span>
            <span className="book-cat-pill">{p.category || 'Full-Stack'}</span>
          </div>
          <h3 className="book-project-title">{p.title}</h3>
          <div className="book-title-accent" />
          <p className="book-project-desc">{p.description}</p>
        </div>

        <div className="book-content-bottom">
          <div className="book-tags">
            {(p.tags || []).map((t) => (
              <span key={t} className="book-tech-pill">
                {t}
              </span>
            ))}
          </div>

          <div className="book-links">
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noreferrer"
                className="book-btn-primary"
                id={`project-demo-${i}`}
              >
                <FiExternalLink size={14} /> Live Demo
              </a>
            )}
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="book-btn-secondary"
                id={`project-github-${i}`}
              >
                <FaGithub size={14} /> Source Code
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

/* ── Desktop 3D Book Container (only mounted on > 860px) ─────── */
const DesktopProjectsBook = ({ projects }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      projects.length - 1,
      Math.max(0, Math.floor(latest * projects.length))
    );
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  const jumpToPage = (idx) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(projects.length - 1, idx));
    const maxScroll = el.offsetHeight - window.innerHeight;
    const targetProgress = (clamped + 0.05) / projects.length;
    window.scrollTo({
      top: el.offsetTop + maxScroll * Math.min(1, targetProgress),
      behavior: 'smooth',
    });
  };

  return (
    <section
      className="projects-book-section"
      id="projects"
      ref={trackRef}
      style={{ '--book-pages': projects.length }}
    >
      <div className="projects-book-sticky">
        <div className="projects-book-inner">
          <div className="book-header-bar">
            <div className="projects-header">
              <span className="projects-num">03</span>
              <div>
                <p className="section-eyebrow">Selected Work</p>
                <h2 className="book-section-heading">
                  FEATURED <span className="book-heading-accent">PROJECTS</span>
                </h2>
              </div>
            </div>

            <div className="book-controls">
              <span className="book-hint">
                <FiBookOpen size={14} /> Scroll to flip pages
              </span>
              <div className="book-nav-pills">
                <button
                  type="button"
                  className="book-arrow-btn"
                  onClick={() => jumpToPage(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project page"
                >
                  <FiChevronLeft size={16} />
                </button>
                {projects.map((p, idx) => (
                  <button
                    key={p._id || idx}
                    type="button"
                    className={`book-dot-btn ${activeIndex === idx ? 'active' : ''}`}
                    onClick={() => jumpToPage(idx)}
                    aria-label={`Jump to project ${idx + 1}`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </button>
                ))}
                <button
                  type="button"
                  className="book-arrow-btn"
                  onClick={() => jumpToPage(activeIndex + 1)}
                  disabled={activeIndex === projects.length - 1}
                  aria-label="Next project page"
                >
                  <FiChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="book-deck-perspective">
            <div className="book-deck-stage">
              {projects.map((p, i) => (
                <BookPageSpread
                  key={p._id || i}
                  p={p}
                  i={i}
                  total={projects.length}
                  progress={smoothProgress}
                  isActive={activeIndex === i}
                />
              ))}
            </div>
          </div>

          <div className="book-progress-track" aria-hidden="true">
            <motion.div
              className="book-progress-fill"
              style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── Mobile Swipeable Editorial Book Deck (only mounted on <= 860px) ─ */
const MobileProjectsDeck = ({ projects }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef(null);
  const cardRefs = useRef([]);

  const handleTrackScroll = () => {
    const track = carouselRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let minDistance = Infinity;
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = i;
      }
    });
    setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
  };

  const scrollToCard = (idx) => {
    const clamped = Math.max(0, Math.min(projects.length - 1, idx));
    const card = cardRefs.current[clamped];
    const track = carouselRef.current;
    if (!card || !track) return;
    const targetLeft = card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2;
    track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    setActiveIndex(clamped);
  };

  const progressRatio = projects.length > 0 ? (activeIndex + 1) / projects.length : 1;

  return (
    <section className="projects-book-section projects-mobile-section" id="projects">
      <div className="projects-mobile-header-wrap">
        <div className="projects-header">
          <span className="projects-num">03</span>
          <div>
            <p className="section-eyebrow">Selected Work</p>
            <h2 className="book-section-heading">
              FEATURED <span className="book-heading-accent">PROJECTS</span>
            </h2>
          </div>
        </div>

        <div className="mobile-book-toolbar">
          <span className="book-hint">
            <FiBookOpen size={13} /> Swipe cards
          </span>

          <div className="book-nav-pills">
            <button
              type="button"
              className="book-arrow-btn"
              onClick={() => scrollToCard(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
            >
              <FiChevronLeft size={16} />
            </button>
            {projects.map((p, idx) => (
              <button
                key={p._id || idx}
                type="button"
                className={`book-dot-btn ${activeIndex === idx ? 'active' : ''}`}
                onClick={() => scrollToCard(idx)}
                aria-label={`View project ${idx + 1}`}
              >
                {String(idx + 1).padStart(2, '0')}
              </button>
            ))}
            <button
              type="button"
              className="book-arrow-btn"
              onClick={() => scrollToCard(activeIndex + 1)}
              disabled={activeIndex === projects.length - 1}
              aria-label="Next project"
            >
              <FiChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div
        className="mobile-book-track"
        ref={carouselRef}
        onScroll={handleTrackScroll}
      >
        {projects.map((p, i) => {
          const folioNum = String(i + 1).padStart(2, '0');
          return (
            <article
              key={p._id || i}
              ref={(el) => { cardRefs.current[i] = el; }}
              className={`mobile-project-card ${activeIndex === i ? 'active' : ''}`}
            >
              <ProjectPreviewFrame project={p} folioNum={folioNum} />

              <div className="mobile-project-body">
                <div className="book-meta-row">
                  <span className="book-page-folio">
                    {folioNum} / {String(projects.length).padStart(2, '0')}
                  </span>
                  <span className="book-cat-pill">{p.category || 'Full-Stack'}</span>
                </div>

                <h3 className="book-project-title">{p.title}</h3>
                <div className="book-title-accent" />
                <p className="book-project-desc">{p.description}</p>

                <div className="book-tags">
                  {(p.tags || []).map((t) => (
                    <span key={t} className="book-tech-pill">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="book-links">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className="book-btn-primary">
                      <FiExternalLink size={14} /> Live Demo
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="book-btn-secondary">
                      <FaGithub size={14} /> Source Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mobile-book-progress-wrap" aria-hidden="true">
        <div className="book-progress-track">
          <div
            className="book-progress-fill mobile-book-progress-fill"
            style={{ transform: `scaleX(${progressRatio})` }}
          />
        </div>
      </div>
    </section>
  );
};

/* ── Root Projects Export ─────────────────────────────────── */
const Projects = () => {
  const [projects, setProjects] = useState(fallbackProjects);
  const isMobile = useMediaQuery('(max-width: 860px)');

  useEffect(() => {
    if (!API_URL) return;
    apiFetch(`${API_URL}/projects`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success && Array.isArray(d.data) && d.data.length > 0) {
          setProjects(d.data);
        }
      })
      .catch(() => {});
  }, []);

  return isMobile ? (
    <MobileProjectsDeck projects={projects} />
  ) : (
    <DesktopProjectsBook projects={projects} />
  );
};

export default Projects;
