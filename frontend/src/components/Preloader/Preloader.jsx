import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Preloader.css';

const Preloader = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let finishTimer;
    let exitTimer;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          finishTimer = setTimeout(() => {
            setIsFinished(true);
            exitTimer = setTimeout(() => {
              if (onFinish) onFinish();
            }, 480);
          }, 120);
          return 100;
        }
        return Math.min(100, prev + Math.floor(Math.random() * 10) + 12);
      });
    }, 24);

    return () => {
      clearInterval(timer);
      clearTimeout(finishTimer);
      clearTimeout(exitTimer);
    };
  }, [onFinish]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <div className="preloader-container">
          {/* Top Curtain Half */}
          <motion.div
            className="preloader-curtain curtain-top"
            initial={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Bottom Curtain Half */}
          <motion.div
            className="preloader-curtain curtain-bottom"
            initial={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Central Classic Content */}
          <motion.div
            className="preloader-content"
            initial={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="preloader-gold-glow" />

            {/* Classic Monogram Crest */}
            <div className="monogram-frame-wrapper">
              <div className="monogram-ring-outer" />
              <div className="monogram-ring-inner" />
              <div className="monogram-crest">
                <span className="monogram-initials">A•K</span>
              </div>
            </div>

            {/* Classic Typography */}
            <h2 className="preloader-classic-title">Muhammed Anas K.T</h2>

            <div className="preloader-line-divider">
              <div className="gold-line" />
              <span className="gold-star">✦</span>
              <span className="preloader-subtext">EST. 2026</span>
              <span className="gold-star">✦</span>
              <div className="gold-line" />
            </div>

            {/* Progress Count */}
            <div className="preloader-progress-box">
              <div className="preloader-progress-track">
                <div
                  className="preloader-progress-bar"
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
              <span className="preloader-percent">
                {Math.min(progress, 100)}%
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
