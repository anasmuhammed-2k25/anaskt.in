import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiJquery,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiNextdotjs,
  SiGithub,
} from 'react-icons/si';
import { FaCss3Alt, FaLinkedin } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { FiCode, FiServer, FiDatabase, FiTool, FiZap } from 'react-icons/fi';
import './Skills.css';

import { API_URL, apiFetch } from '../../api';
import { getSkillIconByName } from '../../utils/skillIcons';
import { useMediaQuery } from '../../utils/useIsMobile';

const SKILL_ICONS = {
  'react.js':          { icon: SiReact,      role: 'UI Library' },
  'react':             { icon: SiReact,      role: 'UI Library' },
  'javascript (es6+)': { icon: SiJavascript, role: 'Language' },
  'javascript es6+':   { icon: SiJavascript, role: 'Language' },
  'javascript':        { icon: SiJavascript, role: 'Language' },
  'html5':             { icon: SiHtml5,      role: 'Markup' },
  'html':              { icon: SiHtml5,      role: 'Markup' },
  'css3':              { icon: FaCss3Alt,    role: 'Styling' },
  'css':               { icon: FaCss3Alt,    role: 'Styling' },
  'bootstrap':         { icon: SiBootstrap,  role: 'Framework' },
  'jquery':            { icon: SiJquery,     role: 'DOM Utils' },
  'next.js':           { icon: SiNextdotjs,  role: 'React SSR' },
  'node.js':           { icon: SiNodedotjs,  role: 'Runtime' },
  'nodejs':            { icon: SiNodedotjs,  role: 'Runtime' },
  'express.js':        { icon: SiExpress,    role: 'API Server' },
  'express':           { icon: SiExpress,    role: 'API Server' },
  'mongodb':           { icon: SiMongodb,    role: 'NoSQL' },
  'postgresql':        { icon: SiPostgresql, role: 'SQL DB' },
  'prisma orm':        { icon: SiPrisma,     role: 'ORM' },
  'prisma':            { icon: SiPrisma,     role: 'ORM' },
  'github':            { icon: SiGithub,     role: 'Git & VCS' },
  'git & github':      { icon: SiGithub,     role: 'Git & VCS' },
  'vs code':           { icon: VscVscode,    role: 'Editor' },
  'linkedin':          { icon: FaLinkedin,   role: 'Network' },
};

const inferCategory = (name = '', explicitCategory) => {
  const c = (explicitCategory || '').toLowerCase();
  if (['frontend', 'backend', 'databases', 'tools'].includes(c)) return c;
  const n = name.toLowerCase();
  if (/react|html|css|bootstrap|jquery|next|javascript|js/.test(n)) return 'frontend';
  if (/node|express|api|jwt/.test(n)) return 'backend';
  if (/mongo|postgres|sql|prisma/.test(n)) return 'databases';
  return 'tools';
};

const resolveIconComponent = (name, iconName) => {
  return getSkillIconByName(iconName) || SKILL_ICONS[(name || '').toLowerCase()]?.icon || FiCode;
};

const DEFAULT_GROUPS = [
  {
    key: 'all',
    code: '00',
    label: 'Complete Stack',
    icon: FiZap,
    desc: 'Every core technology across frontend, backend, databases, and tooling.',
  },
  {
    key: 'frontend',
    code: '01',
    label: 'Frontend',
    icon: FiCode,
    desc: 'Responsive interfaces, dynamic state, and clean semantic markup.',
    items: [
      { name: 'React.js' },
      { name: 'JavaScript (ES6+)' },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'Bootstrap' },
      { name: 'jQuery' },
      { name: 'Next.js' },
    ],
  },
  {
    key: 'backend',
    code: '02',
    label: 'Backend',
    icon: FiServer,
    desc: 'RESTful APIs, MVC architecture, and JWT authentication.',
    items: [{ name: 'Node.js' }, { name: 'Express.js' }],
  },
  {
    key: 'databases',
    code: '03',
    label: 'Databases',
    icon: FiDatabase,
    desc: 'Document stores, relational schemas, and type-safe ORM queries.',
    items: [{ name: 'MongoDB' }, { name: 'PostgreSQL' }, { name: 'Prisma ORM' }],
  },
  {
    key: 'tools',
    code: '04',
    label: 'Tools',
    icon: FiTool,
    desc: 'Daily development workflow, version control, and collaboration.',
    items: [{ name: 'GitHub' }, { name: 'VS Code' }, { name: 'LinkedIn' }],
  },
];

const SOFT_SKILLS = [
  'Problem Solving',
  'Communication',
  'Teamwork',
  'Time Management',
  'MVC Architecture',
  'JWT Auth',
  'RESTful APIs',
];

const Skills = () => {
  const [groups, setGroups] = useState(DEFAULT_GROUPS);
  const [activeTab, setActiveTab] = useState('all');
  const sectionRef = useRef(null);
  const isMobile = useMediaQuery('(max-width: 860px)');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const leftY = useTransform(smooth, [0, 0.5, 1], [40, 0, -24]);
  const rightY = useTransform(smooth, [0, 0.5, 1], [68, 0, -32]);

  useEffect(() => {
    if (!API_URL) return;
    apiFetch(`${API_URL}/skills`)
      .then((r) => r.json())
      .then((res) => {
        if (res.success && Array.isArray(res.data) && res.data.length > 0) {
          const buckets = { frontend: [], backend: [], databases: [], tools: [] };
          res.data.forEach((skill) => {
            if (/tailwind/i.test(skill.name || '')) return;
            const cat = inferCategory(skill.name, skill.category);
            buckets[cat].push({ _id: skill._id, name: skill.name, icon: skill.icon });
          });

          setGroups((prev) =>
            prev.map((g) => (g.items ? { ...g, items: buckets[g.key] || [] } : g))
          );
        }
      })
      .catch(() => {});
  }, []);

  const nonEmptyGroups = groups.filter((g) => g.key === 'all' || (g.items && g.items.length > 0));
  const currentGroup = nonEmptyGroups.find((g) => g.key === activeTab) || nonEmptyGroups[0];
  const visibleItems =
    activeTab === 'all'
      ? nonEmptyGroups
          .filter((g) => g.items)
          .flatMap((g) => g.items.map((item) => ({ ...item, group: g.label })))
      : (currentGroup.items || []).map((item) => ({ ...item, group: currentGroup.label }));

  return (
    <section className="skills-matrix-section" id="skills" ref={sectionRef}>
      <div className="skills-matrix-bg" aria-hidden="true" />

      <div className="skills-matrix-inner">
        <div className="skills-split-layout">
          <motion.aside className="skills-rail" style={isMobile ? undefined : { y: leftY }}>
            <div className="skills-rail-head">
              <span className="skills-rail-num">02 // STACK</span>
              <h2 className="skills-rail-title">
                TECH <span className="skills-rail-accent">STACK</span>
              </h2>
              <p className="skills-rail-desc">{currentGroup.desc}</p>
            </div>

            <nav className="skills-rail-nav" aria-label="Skill categories">
              {nonEmptyGroups.map((g) => {
                const Icon = g.icon;
                const isActive = activeTab === g.key;
                const count =
                  g.key === 'all'
                    ? nonEmptyGroups.filter((x) => x.items).reduce((sum, x) => sum + x.items.length, 0)
                    : g.items.length;

                return (
                  <button
                    key={g.key}
                    type="button"
                    className={`rail-tab ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveTab(g.key)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="rail-active-indicator"
                        className="rail-active-bg"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      />
                    )}
                    <span className="rail-tab-left">
                      <span className="rail-tab-code">{g.code}</span>
                      <Icon size={15} className="rail-tab-icon" />
                      <span className="rail-tab-label">{g.label}</span>
                    </span>
                    <span className="rail-tab-count">{count}</span>
                  </button>
                );
              })}
            </nav>
          </motion.aside>

          <motion.div className="skills-stage" style={isMobile ? undefined : { y: rightY }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                className="skills-card-grid"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                {visibleItems.map((item, idx) => {
                  const IconComp = resolveIconComponent(item.name, item.icon);
                  const roleLabel = SKILL_ICONS[item.name.toLowerCase()]?.role || item.group;

                  return (
                    <motion.div
                      key={item._id || item.name}
                      className="matrix-card"
                      initial={{ opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.28,
                        delay: Math.min(idx, 5) * 0.025,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      whileHover={isMobile ? undefined : { y: -5 }}
                    >
                      <div className="matrix-card-top">
                        <span className="matrix-icon-box" aria-hidden="true">
                          <IconComp size={22} />
                        </span>
                        <span className="matrix-card-badge">{item.group}</span>
                      </div>
                      <div className="matrix-card-bottom">
                        <h3 className="matrix-card-name">{item.name}</h3>
                        <span className="matrix-card-role">{roleLabel}</span>
                      </div>
                      <span className="matrix-card-sheen" aria-hidden="true" />
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            <div className="skills-soft-panel">
              <span className="skills-soft-label">Core Strengths &amp; Practices</span>
              <div className="skills-soft-list">
                {SOFT_SKILLS.map((skill) => (
                  <span key={skill} className="skills-soft-pill">
                    <span className="soft-pill-dot" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
