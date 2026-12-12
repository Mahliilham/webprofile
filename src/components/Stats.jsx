import React from 'react';
import { statsData } from '../data/portfolioData';

export default function Stats() {
  return (
    <section id="about" className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {statsData.map((item, index) => (
            <div key={index} className="stat-card">
              <div className="stat-value">{item.value}</div>
              <div className="stat-label">{item.label}</div>
              <div className="stat-desc">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
