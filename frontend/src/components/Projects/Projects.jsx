import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink, FiChevronLeft, FiChevronRight, FiBookOpen, FiArrowUpRight } from 'react-icons/fi';
import './Projects.css';

import { API_URL, apiFetch } from '../../api';
const DEFAULT_FALLBACK_IMG = '/image/ChatGPT Image Apr 26, 2026, 07_44_44 PM.png';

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
    image: DEFAULT_FALLBACK_IMG,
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
    image: DEFAULT_FALLBACK_IMG,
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
    image: DEFAULT_FALLBACK_IMG,
  },
];

/* ── Single 3D Flipping Book Page Spread (New Sleek Case-Study Style) ── */
const BookPageSpread = ({ p, i, total, progress, src, isActive }) => {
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
        <div className="book-img-frame">
          <img
            src={src}
            alt={p.title}
            className="book-img"
            loading="lazy"
            onError={(e) => {
              e.target.src = DEFAULT_FALLBACK_IMG;
            }}
          />
          <div className="book-img-overlay" aria-hidden="true" />
          <div className="book-img-corner-badge">
            <span>CASE STUDY {folioNum}</span>
            <FiArrowUpRight size={13} />
          </div>
        </div>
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

/* ── Projects Book Section ─────────────────────────────────── */
const Projects = () => {
  const [projects, setProjects] = useState(fallbackProjects);
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      projects.length - 1,
      Math.max(0, Math.floor(latest * projects.length))
    );
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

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

  const resolveUrl = (path) => {
    if (!path) return DEFAULT_FALLBACK_IMG;
    if (path.startsWith('http') || path.startsWith('/image/')) return path;
    if (path.startsWith('/')) return `${API_URL || ''}${path}`;
    return `${API_URL || ''}/images/${path}`;
  };

  const getImg = (p) => resolveUrl(p?.thumbnail || p?.image);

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
                  src={getImg(p)}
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

      {/* Mobile Clean Vertical Cards */}
      <div className="projects-mobile-list">
        <div className="projects-header">
          <span className="projects-num">03</span>
          <div>
            <p className="section-eyebrow">Selected Work</p>
            <h2 className="book-section-heading">
              FEATURED <span className="book-heading-accent">PROJECTS</span>
            </h2>
          </div>
        </div>

        {projects.map((p, i) => (
          <article key={p._id || i} className="mobile-project-card">
            <div className="book-img-frame">
              <img
                src={resolveUrl(p.thumbnail || p.image)}
                alt={p.title}
                className="book-img"
                loading="lazy"
                onError={(e) => {
                  e.target.src = DEFAULT_FALLBACK_IMG;
                }}
              />
            </div>
            <div className="mobile-project-body">
              <span className="book-cat-pill">
                {String(i + 1).padStart(2, '0')} · {p.category || 'Full-Stack'}
              </span>
              <h3 className="book-project-title">{p.title}</h3>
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
        ))}
      </div>
    </section>
  );
};

export default Projects;
