import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { FiBriefcase, FiAward, FiMapPin, FiCalendar } from 'react-icons/fi';
import './Experience.css';

import { API_URL, apiFetch } from '../../api';
import { useMediaQuery } from '../../utils/useIsMobile';

const fallbackExperience = [
  {
    _id: 'exp1',
    year: '2026',
    title: 'Web Development Intern',
    company: 'GlobaOne, Ernakulam',
    duration: '2 Months',
    type: 'work',
    description:
      'Built production MERN stack features, collaborated on responsive React components, and integrated RESTful Express APIs with database workflows.',
  },
  {
    _id: 'exp2',
    year: '2026',
    title: 'Full Stack MERN Development',
    company: 'G-TEC Centre of Excellence, Perinthalmanna',
    duration: 'Certification',
    type: 'education',
    description:
      'Completed intensive training across MongoDB, Express.js, React.js, Node.js, RESTful API design, MVC architecture, and JWT authentication.',
  },
  {
    _id: 'exp3',
    year: '2025',
    title: 'Higher Secondary Education (12th Grade)',
    company: 'GVHSS Karakurissi',
    duration: 'Academic',
    type: 'education',
    description:
      'Completed higher secondary studies while building foundational web development and programming skills.',
  },
];

const inferType = (item) => {
  if (item.type) return item.type.toLowerCase();
  const text = `${item.title || ''} ${item.company || ''}`.toLowerCase();
  return /intern|developer|engineer|freelance|work/.test(text) ? 'work' : 'education';
};

const Experience = () => {
  const [data, setData] = useState(fallbackExperience);
  const [filter, setFilter] = useState('all');
  const timelineRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 860px)');

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 82%', 'end 45%'],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!API_URL) return;
    apiFetch(`${API_URL}/experience`)
      .then((r) => r.json())
      .then((result) => {
        if (result.success && Array.isArray(result.data) && result.data.length > 0) {
          setData(
            result.data.map((item) => ({
              ...item,
              type: inferType(item),
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const filtered =
    filter === 'all' ? data : data.filter((item) => inferType(item) === filter);

  const tabs = [
    { id: 'all', label: 'All Milestones' },
    { id: 'work', label: 'Experience' },
    { id: 'education', label: 'Education' },
  ];

  return (
    <section className="experience-section" id="experience">
      <div className="experience-ambient-glow" aria-hidden="true" />

      <div className="experience-inner">
        {/* Header + Filter Bar */}
        <div className="experience-top-bar">
          <motion.div
            className="experience-header"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          >
            <span className="experience-num">04</span>
            <div>
              <p className="section-eyebrow">Chronology</p>
              <h2 className="exp-display-title">
                EXPERIENCE &amp; <span className="exp-title-accent">JOURNEY</span>
              </h2>
            </div>
          </motion.div>

          <div className="exp-filter-bar" role="tablist" aria-label="Filter experience">
            {tabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`exp-filter-btn ${active ? 'active' : ''}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {active && (
                    <motion.span
                      layoutId="exp-filter-pill"
                      className="exp-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span className="exp-filter-label">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Spine + Milestone Cards */}
        <div className="experience-timeline-wrap" ref={timelineRef}>
          <div className="experience-spine-track" aria-hidden="true" />
          <motion.div
            className="experience-spine-fill"
            style={{ scaleY: spineScaleY }}
            aria-hidden="true"
          />

          <AnimatePresence mode="wait">
            <motion.ul
              key={filter}
              className="experience-list"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              {filtered.map((item, i) => {
                const isWork = inferType(item) === 'work';
                const Icon = isWork ? FiBriefcase : FiAward;

                return (
                  <motion.li
                    key={item._id || `${item.title}-${i}`}
                    className="experience-entry"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(i, 4) * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    viewport={{ once: true, margin: '-20px' }}
                  >
                    <span className="exp-node-dot" aria-hidden="true" />

                    <motion.div
                      className="exp-card"
                      whileHover={isMobile ? undefined : { y: -4 }}
                      transition={{ duration: 0.22 }}
                    >
                      <span className="exp-card-watermark" aria-hidden="true">
                        {(item.year || '').split(' ')[0]}
                      </span>

                      <div className="exp-card-top">
                        <span className={`exp-type-badge ${isWork ? 'work' : 'edu'}`}>
                          <Icon size={13} />
                          {isWork ? 'Work Experience' : 'Education'}
                        </span>
                        <span className="exp-year-pill">
                          <FiCalendar size={12} /> {item.year}
                          {item.duration ? ` · ${item.duration}` : ''}
                        </span>
                      </div>

                      <h3 className="exp-role">{item.title}</h3>

                      <p className="exp-company">
                        <FiMapPin size={13} />
                        <span>{item.company}</span>
                      </p>

                      <p className="exp-desc">{item.description}</p>
                    </motion.div>
                  </motion.li>
                );
              })}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Experience;
