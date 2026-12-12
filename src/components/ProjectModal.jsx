import React, { useEffect, useState } from 'react';
import {
  X,
  ExternalLink,
  CheckCircle,
  Zap,
  Shield,
  Sparkles,
  Copy,
  Check,
  Terminal,
  Star,
  GitFork,
  GitBranch
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function ProjectModal({ project, onClose }) {
  const [copiedClone, setCopiedClone] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const hasGithub = Boolean(project.githubUrl || project.cloneUrl);
  const cloneCommand = hasGithub
    ? `git clone ${project.cloneUrl || `https://github.com/Mahliilham/${project.name || project.id}.git`}`
    : '';

  const handleCopyClone = () => {
    navigator.clipboard.writeText(cloneCommand);
    setCopiedClone(true);
    setTimeout(() => setCopiedClone(false), 2500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Banner with close button */}
        <div className="modal-header-banner" style={{ position: 'relative' }}>
          <img
            src={project.image}
            alt={project.title}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(10, 14, 27, 0.9) 0%, transparent 70%)',
              pointerEvents: 'none'
            }}
          ></div>
          <button
            onClick={onClose}
            className="modal-close-btn"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
            <div className="glass-pill" style={{ color: 'var(--accent-cyan)' }}>
              <Sparkles size={14} />
              <span>{project.badge || 'GitHub Repository'}</span>
            </div>

            {/* Quick Repo Stats */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {project.language && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-secondary)' }}>
                  <span
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor:
                        project.language === 'TypeScript'
                          ? '#3178c6'
                          : project.language === 'HTML'
                          ? '#e34c26'
                          : project.language === 'PHP'
                          ? '#777bb4'
                          : '#10b981'
                    }}
                  ></span>
                  {project.language}
                </span>
              )}
              {project.company && (
                <span style={{ color: 'var(--text-secondary)' }}>{project.company}</span>
              )}
              {project.year && (
                <span>{project.year}</span>
              )}
              {hasGithub && (
                <>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Star size={13} color="#f59e0b" />
                    <span>{project.stars ?? 0}</span>
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <GitFork size={13} />
                    <span>{project.forks ?? 0}</span>
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <GitBranch size={13} />
                    <span>{project.defaultBranch || 'main'}</span>
                  </span>
                </>
              )}
            </div>
          </div>

          <h2 className="modal-title">{project.title}</h2>
          <p className="modal-tagline">{project.tagline}</p>

          {/* Tech Stack Pills */}
          <div className="project-tech-tags" style={{ marginBottom: '1.25rem' }}>
            {project.techStack?.map((tech) => (
              <span key={tech} className="tech-tag" style={{ fontSize: '0.82rem', padding: '0.28rem 0.75rem' }}>
                {tech}
              </span>
            ))}
          </div>

          {/* Git Clone Command Box */}
          {hasGithub && (
            <div
              style={{
                background: 'rgba(0, 0, 0, 0.4)',
                border: '1px solid var(--border-glass)',
                borderRadius: 'var(--radius-md)',
                padding: '0.75rem 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                marginBottom: '1.5rem',
                fontFamily: 'var(--font-mono)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                <Terminal size={15} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{cloneCommand}</span>
              </div>
              <button
                onClick={handleCopyClone}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.3rem 0.7rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-glass)',
                  background: copiedClone ? 'rgba(16, 185, 129, 0.2)' : 'var(--bg-card)',
                  color: copiedClone ? '#10b981' : 'var(--text-primary)',
                  fontSize: '0.75rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  flexShrink: 0
                }}
              >
                {copiedClone ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedClone ? 'Tersalin!' : 'Salin'}</span>
              </button>
            </div>
          )}

          {/* Overview */}
          <div className="modal-section-title">
            <Zap size={18} color="var(--accent-cyan)" />
            <span>Ringkasan Proyek</span>
          </div>
          <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: 'var(--text-secondary)' }}>
            {project.overview}
          </p>

          {/* Challenge & Solution Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', marginTop: '1.25rem' }}>
            <div style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
              <div style={{ fontWeight: 700, color: '#f43f5e', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Shield size={16} />
                <span>Tantangan Teknis</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                {project.challenge}
              </p>
            </div>

            <div style={{ background: 'var(--bg-glass)', border: '1px solid var(--border-glass)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
              <div style={{ fontWeight: 700, color: 'var(--accent-emerald)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={16} />
                <span>Solusi & Arsitektur</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                {project.solution}
              </p>
            </div>
          </div>

          {/* Key Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <>
              <div className="modal-section-title" style={{ marginTop: '1.5rem' }}>
                <Sparkles size={18} color="var(--accent-indigo)" />
                <span>Sorotan Utama</span>
              </div>
              <ul className="modal-highlights-list">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx}>
                    <CheckCircle size={16} color="var(--accent-emerald)" style={{ marginTop: '3px', flexShrink: 0 }} />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {/* Action buttons */}
          {(project.liveUrl || project.githubUrl) && (
            <div className="modal-actions" style={{ marginTop: '2rem' }}>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <span>Demo / Live Preview</span>
                  <ExternalLink size={16} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <GithubIcon size={16} />
                  <span>Buka di GitHub</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
