import React, { useState } from 'react';
import { Sliders, Copy, Check, Sparkles, Terminal, Layers, Code2, Flame } from 'lucide-react';
import { playgroundPresets } from '../data/portfolioData';

export default function CodePlayground({ onShowToast }) {
  const [blur, setBlur] = useState(16);
  const [opacity, setOpacity] = useState(65);
  const [radius, setRadius] = useState(18);
  const [glowColor, setGlowColor] = useState('cyan'); // 'cyan', 'indigo', 'emerald', 'purple'
  const [componentType, setComponentType] = useState('card'); // 'card', 'button', 'badge'
  const [codeFormat, setCodeFormat] = useState('css'); // 'css', 'tailwind', 'jsx'
  const [copied, setCopied] = useState(false);

  const getGlowStyles = () => {
    switch (glowColor) {
      case 'indigo':
        return {
          border: '1px solid rgba(99, 102, 241, 0.45)',
          boxShadow: '0 12px 35px -5px rgba(0, 0, 0, 0.5), 0 0 25px rgba(99, 102, 241, 0.35)',
          accent: '#6366f1',
          bgHighlight: 'rgba(99, 102, 241, 0.15)'
        };
      case 'emerald':
        return {
          border: '1px solid rgba(16, 185, 129, 0.45)',
          boxShadow: '0 12px 35px -5px rgba(0, 0, 0, 0.5), 0 0 25px rgba(16, 185, 129, 0.35)',
          accent: '#10b981',
          bgHighlight: 'rgba(16, 185, 129, 0.15)'
        };
      case 'purple':
        return {
          border: '1px solid rgba(168, 85, 247, 0.45)',
          boxShadow: '0 12px 35px -5px rgba(0, 0, 0, 0.5), 0 0 25px rgba(168, 85, 247, 0.35)',
          accent: '#a855f7',
          bgHighlight: 'rgba(168, 85, 247, 0.15)'
        };
      case 'cyan':
      default:
        return {
          border: '1px solid rgba(6, 182, 212, 0.45)',
          boxShadow: '0 12px 35px -5px rgba(0, 0, 0, 0.5), 0 0 25px rgba(6, 182, 212, 0.35)',
          accent: '#06b6d4',
          bgHighlight: 'rgba(6, 182, 212, 0.15)'
        };
    }
  };

  const glow = getGlowStyles();

  const handleApplyPreset = (preset) => {
    setBlur(preset.blur);
    setOpacity(preset.opacity);
    setRadius(preset.radius);
    setGlowColor(preset.borderGlow);
    onShowToast?.(`Applied "${preset.name}" preset!`, 'info');
  };

  const getGeneratedCode = () => {
    if (codeFormat === 'tailwind') {
      if (componentType === 'card') {
        return `<div className="bg-slate-900/${opacity} backdrop-blur-[${blur}px] rounded-[${radius}px] border border-[${glow.accent}]/40 shadow-2xl p-6">
  <h4 className="font-bold text-white">Cyber Card</h4>
  <p className="text-slate-400">Interactive Glass UI</p>
</div>`;
      } else if (componentType === 'button') {
        return `<button className="px-6 py-3 rounded-[${radius}px] bg-[${glow.accent}] hover:shadow-[0_0_25px_${glow.accent}] text-white font-semibold transition-all">
  Deploy Micro-Component
</button>`;
      } else {
        return `<span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-[${radius}px] bg-[${glow.bgHighlight}] border border-[${glow.accent}]/50 text-[${glow.accent}] text-xs font-bold uppercase tracking-wider">
  ● Enterprise Ready
</span>`;
      }
    }

    if (codeFormat === 'jsx') {
      return `import React from 'react';

export function GlassUI() {
  return (
    <div style={{
      background: 'rgba(15, 23, 42, ${opacity / 100})',
      backdropFilter: 'blur(${blur}px)',
      borderRadius: '${radius}px',
      border: '${glow.border}',
      boxShadow: '${glow.boxShadow}'
    }}>
      {/* Component Content */}
    </div>
  );
}`;
    }

    // Default CSS format
    return `.glass-${componentType} {
  background: rgba(15, 23, 42, ${opacity / 100});
  backdrop-filter: blur(${blur}px);
  -webkit-backdrop-filter: blur(${blur}px);
  border-radius: ${radius}px;
  border: ${glow.border};
  box-shadow: ${glow.boxShadow};
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}`;
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(getGeneratedCode());
    setCopied(true);
    onShowToast?.(`Code snippet (${codeFormat.toUpperCase()}) copied!`, 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="playground" className="playground-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-tag">
            <Sliders size={14} />
            <span>Interactive Sandbox</span>
          </div>
          <h2 className="section-title">
            Live Glassmorphism <span className="text-gradient-cyber">Component Lab</span>
          </h2>
          <p className="section-subtitle">
            Experiment with glass blurs, neon aura borders, and interactive surface depths. Instantly preview the responsive UI and copy production-ready CSS, Tailwind, or React JSX.
          </p>
        </div>

        {/* Playground Main Grid */}
        <div className="glass-panel playground-container">
          {/* Controls Panel */}
          <div className="playground-controls">
            {/* Component Switcher */}
            <div>
              <span className="control-label" style={{ marginBottom: '0.6rem' }}>Select Component Type:</span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {[
                  { id: 'card', label: 'Glass Card' },
                  { id: 'button', label: 'Cyber Button' },
                  { id: 'badge', label: 'Pulsing Badge' }
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setComponentType(type.id)}
                    className={`preset-btn ${componentType === type.id ? 'active' : ''}`}
                    style={{ flex: 1, textAlign: 'center', padding: '0.55rem' }}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Presets */}
            <div className="control-group">
              <span className="control-label">Quick Aesthetic Presets:</span>
              <div className="preset-buttons">
                {playgroundPresets.map((p) => (
                  <button
                    key={p.name}
                    onClick={() => handleApplyPreset(p)}
                    className="preset-btn"
                  >
                    {p.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Blur Slider */}
            <div className="control-group">
              <div className="control-label">
                <span>Backdrop Blur Filter</span>
                <span style={{ color: 'var(--accent-cyan)' }}>{blur}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="40"
                value={blur}
                onChange={(e) => setBlur(Number(e.target.value))}
                className="control-slider"
              />
            </div>

            {/* Opacity Slider */}
            <div className="control-group">
              <div className="control-label">
                <span>Surface Opacity</span>
                <span style={{ color: 'var(--accent-cyan)' }}>{opacity}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="95"
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="control-slider"
              />
            </div>

            {/* Corner Radius Slider */}
            <div className="control-group">
              <div className="control-label">
                <span>Corner Radius</span>
                <span style={{ color: 'var(--accent-cyan)' }}>{radius}px</span>
              </div>
              <input
                type="range"
                min="4"
                max="40"
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
                className="control-slider"
              />
            </div>

            {/* Neon Glow Color Selector */}
            <div className="control-group">
              <span className="control-label">Neon Accent Hue:</span>
              <div style={{ display: 'flex', gap: '0.65rem', marginTop: '0.25rem' }}>
                {[
                  { id: 'cyan', color: '#06b6d4', label: 'Cyan' },
                  { id: 'indigo', color: '#6366f1', label: 'Indigo' },
                  { id: 'emerald', color: '#10b981', label: 'Emerald' },
                  { id: 'purple', color: '#a855f7', label: 'Purple' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setGlowColor(item.id)}
                    style={{
                      flex: 1,
                      padding: '0.45rem',
                      borderRadius: 'var(--radius-sm)',
                      background: glowColor === item.id ? item.color : 'var(--bg-glass)',
                      color: glowColor === item.id ? '#ffffff' : 'var(--text-secondary)',
                      border: `1px solid ${glowColor === item.id ? item.color : 'var(--border-glass)'}`,
                      cursor: 'pointer',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      transition: 'all 0.2s ease',
                      boxShadow: glowColor === item.id ? `0 0 15px ${item.color}` : 'none'
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Preview & Code Box */}
          <div className="playground-preview-area">
            {/* Live Interactive Component Box */}
            <div className="live-preview-box">
              {componentType === 'card' && (
                <div
                  className="preview-interactive-card"
                  style={{
                    background: `rgba(15, 23, 42, ${opacity / 100})`,
                    backdropFilter: `blur(${blur}px)`,
                    WebkitBackdropFilter: `blur(${blur}px)`,
                    borderRadius: `${radius}px`,
                    border: glow.border,
                    boxShadow: glow.boxShadow
                  }}
                >
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '14px',
                      background: glow.accent,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      margin: '0 auto 1.15rem auto',
                      boxShadow: `0 0 20px ${glow.accent}`
                    }}
                  >
                    <Sparkles size={24} />
                  </div>
                  <h4 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.4rem' }}>
                    Live Cyber Card
                  </h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1.35rem' }}>
                    Reactive token values updating backdrop filters and neon aura depths.
                  </p>
                  <button
                    className="btn btn-sm"
                    style={{
                      background: glow.accent,
                      color: '#fff',
                      width: '100%',
                      boxShadow: `0 0 15px ${glow.accent}`
                    }}
                  >
                    Interactive Action
                  </button>
                </div>
              )}

              {componentType === 'button' && (
                <button
                  style={{
                    background: glow.accent,
                    backdropFilter: `blur(${blur}px)`,
                    borderRadius: `${radius}px`,
                    border: glow.border,
                    boxShadow: glow.boxShadow,
                    color: '#ffffff',
                    padding: '1rem 2.2rem',
                    fontSize: '1.05rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <Flame size={20} />
                  <span>Deploy Micro-Component</span>
                </button>
              )}

              {componentType === 'badge' && (
                <div
                  style={{
                    background: glow.bgHighlight,
                    backdropFilter: `blur(${blur}px)`,
                    borderRadius: `${radius}px`,
                    border: glow.border,
                    boxShadow: glow.boxShadow,
                    color: glow.accent,
                    padding: '0.65rem 1.4rem',
                    fontSize: '0.9rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    letterSpacing: '0.04em'
                  }}
                >
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: glow.accent, boxShadow: `0 0 10px ${glow.accent}` }}></span>
                  <span>ENTERPRISE GRADE REACT COMPONENT</span>
                </div>
              )}
            </div>

            {/* Generated Code Output with Format Tabs */}
            <div className="code-output-box">
              <div className="code-output-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  {['css', 'tailwind', 'jsx'].map((fmt) => (
                    <button
                      key={fmt}
                      onClick={() => setCodeFormat(fmt)}
                      className={`terminal-tab-btn ${codeFormat === fmt ? 'active' : ''}`}
                      style={{ textTransform: 'uppercase' }}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleCopyCode}
                  className="btn-sm btn-secondary"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', cursor: 'pointer' }}
                >
                  {copied ? <Check size={13} color="#10b981" /> : <Copy size={13} />}
                  <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                </button>
              </div>

              <pre className="code-output-text">{getGeneratedCode()}</pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
