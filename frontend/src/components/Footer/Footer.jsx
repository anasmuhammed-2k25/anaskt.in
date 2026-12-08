import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowUp } from 'react-icons/fi';
import { useProfile } from '../../ProfileContext';
import './Footer.css';

const Footer = () => {
  const { profile } = useProfile();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-name">{profile.name}</span>

        <span className="footer-copy">
          © {new Date().getFullYear()} · All rights reserved
        </span>

        <div className="footer-right">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="footer-link"
            aria-label="GitHub"
          >
            <FaGithub size={16} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="footer-link"
            aria-label="LinkedIn"
          >
            <FaLinkedin size={16} />
          </a>
          <button
            className="footer-top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
          >
            <FiArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
