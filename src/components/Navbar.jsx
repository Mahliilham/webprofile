import React, { useState, useEffect } from 'react';
import { Sun, Moon, Download, Menu, X, Terminal, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import cvPdf from '../data/CV Ilham Farras Baiquni.pdf';

export default function Navbar({ theme, toggleTheme, activeSection, onShowToast }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Journey', href: '#journey' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = cvPdf;
    link.download = 'CV Ilham Farras Baiquni.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onShowToast?.('Mengunduh CV Ilham Farras Baiquni...', 'success');
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo */}
        <a href="#hero" className="nav-brand" onClick={() => setMobileMenuOpen(false)}>
          <div className="nav-logo-icon">
            <Code2 size={20} />
          </div>
          <span className="nav-brand-text">MahliIlham</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="nav-links">
          {navLinks.map((link) => (
            <li key={link.name} className="nav-link-item">
              <a
                href={link.href}
                className={activeSection === link.href.substring(1) ? 'active' : ''}
              >
                {link.name}
              </a>
            </li>
          ))}
        </nav>

        {/* Actions (Theme toggle, Download CV, Mobile trigger) */}
        <div className="nav-actions">
          <button
            onClick={toggleTheme}
            className="theme-toggle-btn"
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            onClick={handleDownloadCV}
            className="btn btn-secondary btn-sm btn-download-resume"
          >
            <Download size={14} />
            <span>CV / Resume</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-menu-btn"
            aria-label="Open mobile menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          <div key={link.name} className="nav-link-item">
            <a
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={activeSection === link.href.substring(1) ? 'active' : ''}
            >
              {link.name}
            </a>
          </div>
        ))}
        <button
          onClick={() => {
            handleDownloadCV();
            setMobileMenuOpen(false);
          }}
          className="btn btn-primary btn-sm"
          style={{ width: '100%', marginTop: '0.5rem' }}
        >
          <Download size={15} />
          <span>Download Resume</span>
        </button>
      </div>
    </header>
  );
}
