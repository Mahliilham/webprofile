import React, { useState } from 'react';
import { 
  Atom, 
  Layers, 
  FileCode, 
  Code, 
  Palette, 
  Sparkles, 
  Flame, 
  Boxes, 
  RefreshCw, 
  Zap, 
  GitBranch, 
  Layout,
  Cpu
} from 'lucide-react';
import { skillCategories, skillsData } from '../data/portfolioData';

// Map icon names to Lucide icon components
const iconMap = {
  Atom,
  Layers,
  FileCode,
  Code,
  Palette,
  Sparkles,
  Flame,
  Boxes,
  RefreshCw,
  Zap,
  GitBranch,
  Layout,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills = activeCategory === 'all'
    ? skillsData
    : skillsData.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            <Cpu size={14} />
            <span>Tech Stack & Competencies</span>
          </div>
          <h2 className="section-title">
            Engineering <span className="text-gradient-cyber">Skills & Tools</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive overview of my technical expertise, frameworks, libraries, and design workflows honed across production environments.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="category-tabs">
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {filteredSkills.map((skill) => {
            const IconComponent = iconMap[skill.icon] || Code;
            return (
              <div key={skill.name} className="skill-card">
                <div className="skill-header">
                  <div className="skill-icon-wrap" style={{ color: skill.color }}>
                    <IconComponent size={24} />
                  </div>
                  <span className="glass-pill" style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem' }}>
                    {skill.level}
                  </span>
                </div>

                <div className="skill-name">{skill.name}</div>
                <div className="skill-highlight">{skill.highlight}</div>

                <div className="skill-meter-header">
                  <span>Proficiency</span>
                  <span style={{ fontWeight: 700, color: 'var(--accent-cyan)' }}>
                    {skill.proficiency}%
                  </span>
                </div>
                <div className="skill-meter-bar">
                  <div
                    className="skill-meter-fill"
                    style={{ width: `${skill.proficiency}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
