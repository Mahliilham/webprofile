import React, { useState, useEffect } from 'react';
import { ArrowUp, Code2, Heart, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-wrapper">
      <div className="container">
        {/* Top Footer */}
        <div className="footer-top">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.6rem' }}>
              <div className="nav-logo-icon" style={{ width: '32px', height: '32px' }}>
                <Code2 size={16} />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.02em' }}>
                {personalInfo.name} <span className="text-gradient-cyber">.DEV</span>
              </span>
            </div>
            <p style={{ maxWidth: '420px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {personalInfo.tagline}
            </p>
          </div>

          {/* Quick links */}
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <a href="#about" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>About</a>
            <a href="#skills" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Skills</a>
            <a href="#projects" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Projects</a>
            <a href="#journey" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Journey</a>
            <a href="#contact" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Contact</a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <div>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span>Engineered with React + Vite</span>
            <Sparkles size={14} color="var(--accent-cyan)" />
          </div>
        </div>
      </div>

      {/* Floating Back To Top Button */}
      <button
        onClick={scrollToTop}
        className={`back-to-top-btn ${showBackToTop ? 'visible' : ''}`}
        aria-label="Scroll back to top"
        title="Scroll to top"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
}
