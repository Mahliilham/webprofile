import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Send, 
  Mail, 
  Sparkles,
  Terminal, 
  CheckCircle2,
  Code2,
  Copy,
  Check,
  Zap,
  Globe
} from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onExploreClick, onShowToast }) {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);
  const [activeTab, setActiveTab] = useState('profile');
  const [copiedCode, setCopiedCode] = useState(false);

  // Typewriter effect
  useEffect(() => {
    const currentRole = personalInfo.roles[currentRoleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1800);
          setTypingSpeed(50);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
          setTypingSpeed(120);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRoleIndex, typingSpeed]);

  const codeSnippets = {
    profile: `// DeveloperProfile.tsx
import { FrontendEngineer } from '@core/craft';

export const engineer: FrontendEngineer = {
  name: '${personalInfo.name}',
  role: 'Senior Frontend & UI Engineer',
  focus: ['React 19', 'Next.js 15', 'TypeScript'],
  uiStyle: 'Glassmorphism + Cyber-Modern',
  lighthouseScore: { performance: 100, a11y: 100 },
  isOpenToWork: true,
  mission: () => 'Delivering pixel-perfect, accessible web apps 🚀'
};`,
    skills: `// TechStack.config.ts
export const stack = {
  core: ['React', 'Next.js App Router', 'TypeScript'],
  styling: ['Tailwind CSS', 'Vanilla CSS3', 'Framer Motion'],
  state: ['Zustand', 'Redux Toolkit', 'TanStack Query'],
  tools: ['Vite', 'Git CI/CD', 'Figma to React'],
  testing: ['Jest', 'React Testing Library', 'Cypress']
};`,
    performance: `// Performance.test.ts
describe('Production Web Vitals', () => {
  it('passes ultra-fast web vital thresholds', () => {
    expect(LCP).toBeLessThan(1200); // ms
    expect(CLS).toBeLessThan(0.02);
    expect(FID).toBeLessThan(50);   // ms
    expect(interactionSmoothness).toBe('60fps');
  });
});`
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab]);
    setCopiedCode(true);
    onShowToast?.('Code snippet copied to clipboard!', 'success');
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Bio & CTA */}
          <div className="hero-content">
            <div className="status-badge">
              <span className="status-pulse"></span>
              <span>{personalInfo.status}</span>
            </div>

            <h1 className="hero-title">
              Hi, I'm <span className="text-gradient-cyber">{personalInfo.name}</span>
              <br />
              <span className="hero-typing-wrapper">
                {displayText}
                <span className="typing-cursor">|</span>
              </span>
            </h1>

            <p className="hero-description">
              {personalInfo.about}
            </p>

            {/* Quick Tech Highlights Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.75rem' }}>
              {['React 19', 'Next.js 15', 'TypeScript', 'Tailwind CSS', 'Vite', 'Figma to Code'].map((pill) => (
                <span
                  key={pill}
                  className="glass-pill"
                  style={{ fontSize: '0.78rem', padding: '0.25rem 0.75rem', color: 'var(--text-secondary)' }}
                >
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-cyan)' }}></span>
                  {pill}
                </span>
              ))}
            </div>

            <div className="hero-cta-group">
              <a href="#projects" className="btn btn-primary" onClick={onExploreClick}>
                <span>Explore Featured Works</span>
                <ArrowRight size={18} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                <span>Let's Talk</span>
                <Send size={16} />
              </a>
            </div>

            {/* Social Links */}
            <div className="hero-social-links">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="GitHub Profile"
              >
                <GithubIcon size={20} />
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon size={20} />
              </a>
              <a
                href={personalInfo.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="Instagram Profile"
              >
                <InstagramIcon size={20} />
              </a>
              <a
                href={`mailto:${personalInfo.socials.email}`}
                className="social-icon-btn"
                aria-label="Send Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Code Terminal */}
          <div className="hero-visual">
            <div className="code-terminal-card">
              {/* Terminal Top Bar with Tabs */}
              <div className="terminal-header">
                <div className="terminal-dots">
                  <span className="dot dot-red"></span>
                  <span className="dot dot-yellow"></span>
                  <span className="dot dot-green"></span>
                </div>

                <div className="terminal-tabs">
                  <button
                    onClick={() => setActiveTab('profile')}
                    className={`terminal-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                  >
                    Profile.tsx
                  </button>
                  <button
                    onClick={() => setActiveTab('skills')}
                    className={`terminal-tab-btn ${activeTab === 'skills' ? 'active' : ''}`}
                  >
                    Stack.ts
                  </button>
                  <button
                    onClick={() => setActiveTab('performance')}
                    className={`terminal-tab-btn ${activeTab === 'performance' ? 'active' : ''}`}
                  >
                    Vitals.test.ts
                  </button>
                </div>

                <button
                  onClick={handleCopyCode}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.75rem'
                  }}
                  title="Copy code"
                >
                  {copiedCode ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                </button>
              </div>

              {/* Terminal Code Body */}
              <div className="terminal-body">
                {activeTab === 'profile' && (
                  <>
                    <div className="code-line">
                      <span className="code-keyword">import</span> {'{'} <span className="code-var">FrontendEngineer</span> {'}'} <span className="code-keyword">from</span> <span className="code-str">'@core/craft'</span>;
                    </div>
                    <div className="code-line">
                      <span className="code-keyword">export const</span> <span className="code-fn">engineer</span>: <span className="code-var">FrontendEngineer</span> = {'{'}
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1.25rem' }}>
                      <span className="code-prop">name</span>: <span className="code-str">'{personalInfo.name}'</span>,
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1.25rem' }}>
                      <span className="code-prop">role</span>: <span className="code-str">'Senior Frontend & UI Engineer'</span>,
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1.25rem' }}>
                      <span className="code-prop">focus</span>: [<span className="code-str">'React 19'</span>, <span className="code-str">'Next.js 15'</span>, <span className="code-str">'TypeScript'</span>],
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1.25rem' }}>
                      <span className="code-prop">uiStyle</span>: <span className="code-str">'Glassmorphism + Cyber-Modern'</span>,
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1.25rem' }}>
                      <span className="code-prop">lighthouseScore</span>: {'{'} <span className="code-prop">perf</span>: <span className="code-var">100</span>, <span className="code-prop">a11y</span>: <span className="code-var">100</span> {'}'},
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1.25rem' }}>
                      <span className="code-prop">isOpenToWork</span>: <span className="code-keyword">true</span>,
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1.25rem' }}>
                      <span className="code-prop">mission</span>: () =&gt; <span className="code-str">'Delivering pixel-perfect web apps 🚀'</span>
                    </div>
                    <div className="code-line">{'};'}</div>
                  </>
                )}

                {activeTab === 'skills' && (
                  <>
                    <div className="code-line">
                      <span className="code-keyword">export const</span> <span className="code-fn">techStack</span> = {'{'}
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1.25rem' }}>
                      <span className="code-prop">core</span>: [<span className="code-str">'React 19'</span>, <span className="code-str">'Next.js 15 App Router'</span>, <span className="code-str">'TypeScript 5'</span>],
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1.25rem' }}>
                      <span className="code-prop">styling</span>: [<span className="code-str">'Tailwind CSS 4'</span>, <span className="code-str">'Vanilla CSS3'</span>, <span className="code-str">'Framer Motion'</span>],
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1.25rem' }}>
                      <span className="code-prop">state</span>: [<span className="code-str">'Zustand'</span>, <span className="code-str">'TanStack Query'</span>, <span className="code-str">'Redux Toolkit'</span>],
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1.25rem' }}>
                      <span className="code-prop">tooling</span>: [<span className="code-str">'Vite'</span>, <span className="code-str">'Git CI/CD'</span>, <span className="code-str">'Figma Tokens'</span>]
                    </div>
                    <div className="code-line">{'};'}</div>
                  </>
                )}

                {activeTab === 'performance' && (
                  <>
                    <div className="code-line">
                      <span className="code-fn">describe</span>(<span className="code-str">'Core Web Vitals Metric'</span>, () =&gt; {'{'}
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1.25rem' }}>
                      <span className="code-fn">it</span>(<span className="code-str">'exceeds gold standard benchmarks'</span>, () =&gt; {'{'}
                    </div>
                    <div className="code-line" style={{ paddingLeft: '2.5rem' }}>
                      <span className="code-fn">expect</span>(<span className="code-var">LCP</span>).<span className="code-fn">toBeLessThan</span>(<span className="code-var">1200</span>); <span className="code-comment">// ms</span>
                    </div>
                    <div className="code-line" style={{ paddingLeft: '2.5rem' }}>
                      <span className="code-fn">expect</span>(<span className="code-var">CLS</span>).<span className="code-fn">toBeLessThan</span>(<span className="code-var">0.02</span>);
                    </div>
                    <div className="code-line" style={{ paddingLeft: '2.5rem' }}>
                      <span className="code-fn">expect</span>(<span className="code-var">FID</span>).<span className="code-fn">toBeLessThan</span>(<span className="code-var">50</span>); <span className="code-comment">// ms</span>
                    </div>
                    <div className="code-line" style={{ paddingLeft: '1.25rem' }}>{'}'});</div>
                    <div className="code-line">{'}'});</div>
                  </>
                )}
              </div>

              {/* Floating Badge */}
              <div className="terminal-badge-floating">
                <CheckCircle2 size={22} color="#10b981" />
                <div>
                  <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Production Status
                  </div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 800, color: 'var(--accent-emerald)' }}>
                    Enterprise Ready
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
