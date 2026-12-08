import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail } from 'react-icons/fi';
import { useProfile } from '../../ProfileContext';
import './Navbar.css';

const navItems = [
  { id: 'about',      label: 'About'      },
  { id: 'skills',     label: 'Skills'     },
  { id: 'projects',   label: 'Projects'   },
  { id: 'experience', label: 'Experience' },
  { id: 'contact',    label: 'Contact'    },
];

const Navbar = () => {
  const { profile } = useProfile();
  const [scrolled,      setScrolled]      = useState(false);
  const [pastHero,      setPastHero]      = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen,      setMenuOpen]      = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 30);

        const heroEl = document.getElementById('home');
        const heroBottom = heroEl ? heroEl.offsetTop + heroEl.offsetHeight - 80 : 620;
        setPastHero(y >= heroBottom);

        const scrollPos = y + 160;
        let matched = 'home';
        for (let i = navItems.length - 1; i >= 0; i--) {
          const el = document.getElementById(navItems[i].id);
          if (el && el.offsetTop <= scrollPos) {
            matched = navItems[i].id;
            break;
          }
        }
        setActiveSection(matched);
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`navbar ${pastHero ? 'navbar--light' : 'navbar--hero'} ${scrolled ? 'scrolled' : ''}`}
      >
        <div className="navbar-inner">
          <a
            href="#home"
            className="nav-brand"
            onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <span className="nav-brand-name">{profile.name}</span>
            <span className="nav-brand-sub">{profile.role}</span>
          </a>

          <nav aria-label="Main navigation">
            <ul className="nav-links">
              {navItems.map(item => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                    onClick={e => { e.preventDefault(); scrollTo(item.id); }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={`mailto:${profile.email}`}
            className="nav-email-pill"
            id="nav-email-link"
            aria-label={`Email ${profile.email}`}
          >
            <span className="nav-email-icon" aria-hidden="true">
              <FiMail size={13} />
            </span>
            <span className="nav-email-text">{profile.email}</span>
          </a>

          <button
            className={`nav-hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className={`nav-mobile-menu ${pastHero ? 'nav-mobile-menu--light' : 'nav-mobile-menu--hero'}`}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            aria-label="Mobile navigation"
          >
            {navItems.map((item, i) => (
              <motion.a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-mobile-link ${activeSection === item.id ? 'active' : ''}`}
                onClick={e => { e.preventDefault(); scrollTo(item.id); }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                {item.label}
              </motion.a>
            ))}
            <motion.a
              href={`mailto:${profile.email}`}
              className="nav-mobile-email"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: navItems.length * 0.05 }}
            >
              <FiMail size={15} /> {profile.email}
            </motion.a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
