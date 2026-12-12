import React, { useState } from 'react';
import { Briefcase, GraduationCap, Calendar, MapPin, Milestone } from 'lucide-react';
import { experienceTimeline } from '../data/portfolioData';

export default function Experience() {
  const [filterType, setFilterType] = useState('all');

  const filteredTimeline = filterType === 'all'
    ? experienceTimeline
    : experienceTimeline.filter((item) => item.type === filterType);

  return (
    <section id="journey" className="experience-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-tag">
            <Milestone size={14} />
            <span>Career Milestones</span>
          </div>
          <h2 className="section-title">
            Experience & <span className="text-gradient-cyber">Education</span>
          </h2>
          <p className="section-subtitle">
            A timeline of my professional growth, key contributions at tech organizations, and academic foundation in Computer Science.
          </p>
        </div>

        {/* Timeline Tabs */}
        <div className="timeline-tabs">
          <button
            onClick={() => setFilterType('all')}
            className={`tab-btn ${filterType === 'all' ? 'active' : ''}`}
          >
            All Journey
          </button>
          <button
            onClick={() => setFilterType('work')}
            className={`tab-btn ${filterType === 'work' ? 'active' : ''}`}
          >
            <Briefcase size={14} style={{ display: 'inline', marginRight: '5px' }} />
            Work Experience
          </button>
          <button
            onClick={() => setFilterType('education')}
            className={`tab-btn ${filterType === 'education' ? 'active' : ''}`}
          >
            <GraduationCap size={14} style={{ display: 'inline', marginRight: '5px' }} />
            Education
          </button>
        </div>

        {/* Timeline Vertical Container */}
        <div className="timeline-container">
          {filteredTimeline.map((item, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-node"></div>
              
              <div className="glass-panel timeline-content-card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <span className="timeline-period">
                    <Calendar size={12} style={{ display: 'inline', marginRight: '4px' }} />
                    {item.period}
                  </span>
                  
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <MapPin size={13} />
                    {item.location}
                  </span>
                </div>

                <h3 className="timeline-role">{item.role}</h3>
                <div className="timeline-company">{item.company}</div>
                <p className="timeline-desc">{item.description}</p>

                {/* Skill tags */}
                <div className="project-tech-tags" style={{ marginBottom: 0 }}>
                  {item.skills.map((skill) => (
                    <span key={skill} className="tech-tag" style={{ fontSize: '0.75rem' }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
