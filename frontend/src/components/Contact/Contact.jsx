import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { FiCheck, FiAlertCircle, FiSend, FiCopy, FiArrowUpRight, FiMapPin } from 'react-icons/fi';
import { useProfile } from '../../ProfileContext';
import { useMediaQuery } from '../../utils/useIsMobile';
import './Contact.css';

import { API_URL, apiFetch } from '../../api';
const EMAILJS_SERVICE = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const TOPICS = [
  'Full-Stack Project',
  'Frontend UI',
  'Freelance Work',
  'Full-Time Role',
  'Collaboration',
];

const Contact = () => {
  const { profile } = useProfile();
  const [copied,     setCopied]     = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted,  setSubmitted]  = useState(false);
  const [errorMsg,   setErrorMsg]   = useState('');
  const [topic,      setTopic]      = useState(TOPICS[0]);
  const [formData,   setFormData]   = useState({ name: '', email: '', message: '' });
  const sectionRef = useRef(null);
  const submitLockRef = useRef(false);
  const lastSubmittedRef = useRef({ key: '', at: 0 });
  const isMobile = useMediaQuery('(max-width: 960px)');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const leftColY = useTransform(smooth, [0, 1], [36, 0]);
  const rightColY = useTransform(smooth, [0, 1], [58, 0]);

  const handleCopy = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitLockRef.current || submitting) return;

    setErrorMsg('');
    setSubmitted(false);

    const name = formData.name.trim();
    const email = formData.email.trim();
    const messageBody = formData.message.trim();

    if (!name || !email || !messageBody) {
      setErrorMsg('Please fill out your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const fullMessage = `[${topic}] ${messageBody}`;
    const submissionKey = `${name}|${email.toLowerCase()}|${fullMessage}`;
    const now = Date.now();
    if (
      lastSubmittedRef.current.key === submissionKey &&
      now - lastSubmittedRef.current.at < 60000
    ) {
      setErrorMsg('You already sent this message moments ago. Please update your message before sending again.');
      return;
    }

    submitLockRef.current = true;
    setSubmitting(true);
    let savedToBackend = false;
    let sentViaEmailJs = false;

    try {
      if (API_URL) {
        let res;
        try {
          res = await apiFetch(`${API_URL}/contact`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, message: fullMessage }),
          });
        } catch {
          if (typeof navigator !== 'undefined' && navigator.onLine === false && profile.email) {
            const subject = encodeURIComponent(`[${topic}] Inquiry from ${name}`);
            const body = encodeURIComponent(`From: ${name} (${email})\n\n${messageBody}`);
            window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
            lastSubmittedRef.current = { key: submissionKey, at: Date.now() };
            setSubmitted(true);
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setSubmitted(false), 6000);
            return;
          }
          throw new Error(
            `Unable to reach the server right now. Please try again or email ${profile.email || 'directly'}.`
          );
        }

        const data = await res.json().catch(() => null);
        if (!res.ok || !data?.success) {
          throw new Error(
            data?.message || `Failed to send message (status ${res.status}). Please try again.`
          );
        }
        savedToBackend = true;
      }

      if (EMAILJS_SERVICE && EMAILJS_TEMPLATE && EMAILJS_KEY) {
        try {
          await emailjs.send(
            EMAILJS_SERVICE,
            EMAILJS_TEMPLATE,
            { from_name: name, from_email: email, topic, message: fullMessage, to_email: profile.email },
            EMAILJS_KEY
          );
          sentViaEmailJs = true;
        } catch (emailErr) {
          if (!savedToBackend) throw emailErr;
        }
      }

      if (!savedToBackend && !sentViaEmailJs) {
        if (!API_URL && profile.email) {
          const subject = encodeURIComponent(`[${topic}] Inquiry from ${name}`);
          const body = encodeURIComponent(`From: ${name} (${email})\n\n${messageBody}`);
          window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
        } else {
          throw new Error('Could not send message right now. Please try emailing directly.');
        }
      }

      lastSubmittedRef.current = { key: submissionKey, at: Date.now() };
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    } catch (err) {
      setErrorMsg(
        err?.message || 'Could not send message right now. Please try emailing directly.'
      );
    } finally {
      submitLockRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-section" id="contact" ref={sectionRef}>
      <div className="contact-ambient-glow" aria-hidden="true" />

      <div className="contact-inner">
        {/* Top Header */}
        <motion.div
          className="contact-top-row"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
        >
          <div className="contact-header">
            <span className="contact-num">05</span>
            <div>
              <p className="section-eyebrow">Direct Studio Dispatch</p>
              <h2 className="contact-display-heading">
                LET&apos;S WORK <span className="contact-title-accent">TOGETHER</span>
              </h2>
            </div>
          </div>

          <div className="contact-availability-pill">
            <span className="avail-dot" />
            <span>AVAILABLE FOR OPPORTUNITIES</span>
          </div>
        </motion.div>

        <div className="contact-studio-grid">
          {/* Left — Interactive Direct Connect Card */}
          <motion.div
            className="contact-connect-panel"
            style={isMobile ? undefined : { y: leftColY }}
          >
            <div className="connect-panel-head">
              <span className="connect-code">CONNECT // DIRECT</span>
              <p className="connect-lead">
                Open for full-stack MERN projects, frontend craft, and engineering teams.
                Let&apos;s build something impactful.
              </p>
            </div>

            {/* 1-Click Copy Email Box */}
            <div
              className="contact-email-card"
              onClick={handleCopy}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleCopy()}
            >
              <div className="email-card-left">
                <span className="email-card-icon">
                  <FaEnvelope size={15} />
                </span>
                <div>
                  <span className="email-card-label">Email Address</span>
                  <span className="contact-email-text">{profile.email}</span>
                </div>
              </div>
              <button
                type="button"
                className={`contact-copy-btn ${copied ? 'copied' : ''}`}
                aria-label="Copy email"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCopy();
                }}
              >
                {copied ? <><FiCheck size={12} /> Copied</> : <><FiCopy size={12} /> Copy</>}
              </button>
            </div>

            {/* Quick Info Tiles */}
            <div className="contact-quick-tiles">
              {profile.phone && (
                <a href={`tel:${profile.phone}`} className="quick-tile">
                  <FaPhoneAlt size={13} className="quick-tile-icon" />
                  <div>
                    <span className="quick-tile-label">Phone</span>
                    <span className="quick-tile-val">{profile.phone}</span>
                  </div>
                </a>
              )}
              <div className="quick-tile">
                <FiMapPin size={15} className="quick-tile-icon" />
                <div>
                  <span className="quick-tile-label">Location</span>
                  <span className="quick-tile-val">{profile.location}</span>
                </div>
              </div>
            </div>

            {/* Social Cards */}
            <div className="contact-social-grid">
              <a href={profile.github} target="_blank" rel="noreferrer" className="social-card">
                <span className="social-card-left">
                  <FaGithub size={17} />
                  <span>GitHub</span>
                </span>
                <FiArrowUpRight size={15} className="social-card-arrow" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="social-card">
                <span className="social-card-left">
                  <FaLinkedin size={17} />
                  <span>LinkedIn</span>
                </span>
                <FiArrowUpRight size={15} className="social-card-arrow" />
              </a>
            </div>
          </motion.div>

          {/* Right — Interactive Message Console */}
          <motion.div
            className="contact-console-card"
            style={isMobile ? undefined : { y: rightColY }}
          >
            <div className="console-top-bar" aria-hidden="true">
              <span className="console-dots">
                <span /><span /><span />
              </span>
              <span className="console-title">DISPATCH // MESSAGE CONSOLE</span>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              {/* Topic Chip Selector */}
              <div className="topic-selector-wrap">
                <span className="topic-label">Inquiry Topic</span>
                <div className="topic-chips">
                  {TOPICS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`topic-chip ${topic === t ? 'active' : ''}`}
                      onClick={() => setTopic(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-row-two">
                <div className="form-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email">Your Email</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-field">
                <div className="form-label-row">
                  <label htmlFor="contact-message">Your Message</label>
                  <span className="char-counter">{formData.message.length} chars</span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  required
                  placeholder={`Tell me about your ${topic.toLowerCase()}...`}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="contact-send-btn"
                disabled={submitting}
                id="contact-send-btn"
              >
                <FiSend size={15} />
                <span>{submitting ? 'Sending Dispatch...' : 'Send Message'}</span>
              </button>

              {errorMsg && (
                <p className="contact-error" role="alert">
                  <FiAlertCircle size={16} /> {errorMsg}
                </p>
              )}

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    className="contact-success-banner"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    <FiCheck size={16} />
                    <span>Message dispatched! Thanks for reaching out — I&apos;ll reply soon.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
