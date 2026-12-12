import React, { useState, useEffect, useMemo } from 'react';
import {
  ExternalLink,
  Layers,
  Info,
  Sparkles,
  Globe,
  ArrowUpRight,
  GitBranch,
  Star,
  GitFork,
  RefreshCw,
  Search,
  Code2,
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import {
  githubConfig,
  curatedGithubProjects,
  fallbackGithubRepos,
  projectsData
} from '../data/portfolioData';

// Merge CV projects with GitHub repos without duplicating items like "Tomihonk"
const mergeProjects = (githubRepos = []) => {
  const seenIds = new Set();
  const merged = [];

  // Put curated CV projects first (enriched with live GitHub data if matching repo exists)
  projectsData.forEach((cvProject) => {
    const matchingRepo = githubRepos.find(
      (r) => r.id?.toLowerCase() === cvProject.id.toLowerCase() || r.name?.toLowerCase() === cvProject.name?.toLowerCase()
    );
    seenIds.add(cvProject.id.toLowerCase());
    if (matchingRepo) {
      seenIds.add(matchingRepo.id.toLowerCase());
      merged.push({
        ...matchingRepo,
        ...cvProject,
        stars: matchingRepo.stars ?? cvProject.stars ?? 0,
        forks: matchingRepo.forks ?? cvProject.forks ?? 0,
        updatedAt: matchingRepo.updatedAt || cvProject.updatedAt,
        defaultBranch: matchingRepo.defaultBranch || cvProject.defaultBranch,
        githubUrl: matchingRepo.githubUrl || cvProject.githubUrl,
        cloneUrl: matchingRepo.cloneUrl || cvProject.cloneUrl,
        liveUrl: matchingRepo.liveUrl || cvProject.liveUrl,
        isGitHubRepo: true
      });
    } else {
      merged.push(cvProject);
    }
  });

  // Append remaining GitHub repos not already in CV projects
  githubRepos.forEach((repo) => {
    if (!seenIds.has(repo.id?.toLowerCase())) {
      seenIds.add(repo.id?.toLowerCase());
      merged.push(repo);
    }
  });

  return merged;
};

export default function Projects({ onSelectProject }) {
  const [projects, setProjects] = useState(() => mergeProjects(fallbackGithubRepos));
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lastSyncTime, setLastSyncTime] = useState(null);
  const [syncStatus, setSyncStatus] = useState('ready'); // 'ready' | 'synced' | 'fallback'

  // Fetch repositories from GitHub API
  const fetchGithubRepos = async (isManualSync = false) => {
    if (isManualSync) setSyncing(true);
    else setLoading(true);

    try {
      const cacheKey = `github_repos_${githubConfig.username}`;
      
      // If not manual sync, try cache first (cache for 10 minutes)
      if (!isManualSync) {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Date.now() - parsed.timestamp < 10 * 60 * 1000 && Array.isArray(parsed.data)) {
            setProjects(mergeProjects(parsed.data));
            setLastSyncTime(new Date(parsed.timestamp));
            setSyncStatus('synced');
            setLoading(false);
            return;
          }
        }
      }

      const response = await fetch(githubConfig.apiUrl, {
        headers: {
          Accept: 'application/vnd.github.v3+json',
        },
      });

      if (!response.ok) {
        throw new Error(`GitHub API HTTP ${response.status}`);
      }

      const rawRepos = await response.json();

      if (Array.isArray(rawRepos) && rawRepos.length > 0) {
        // Map and merge GitHub repos with curated details
        const mappedRepos = rawRepos.map((repo) => {
          const curated = curatedGithubProjects[repo.name] || {};
          const language = repo.language || curated.language || 'Code';
          
          // Generate realistic live demo link if available
          let liveUrl = repo.homepage || curated.liveUrl || '';
          if (!liveUrl && repo.has_pages) {
            liveUrl = `https://${githubConfig.username.toLowerCase()}.github.io/${repo.name}/`;
          }

          // Fallback banner image if curated image isn't available
          const defaultImage = language === 'TypeScript'
            ? 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop'
            : language === 'HTML'
            ? 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop'
            : 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop';

          return {
            id: repo.name,
            name: repo.name,
            title: curated.title || repo.name,
            category: curated.category || language,
            badge: curated.badge || (repo.has_pages ? 'Live on GitHub Pages' : `${language}`),
            tagline: curated.tagline || repo.description || `Repositori publik ${repo.name} dikembangkan dengan ${language}`,
            bannerGradient: curated.bannerGradient || 'linear-gradient(135deg, #1e1b4b 0%, #3b82f6 100%)',
            image: curated.image || defaultImage,
            techStack: curated.techStack || [language, 'Git', 'GitHub'],
            overview: curated.overview || repo.description || `Proyek open-source ${repo.name} milik Mahli Ilham di GitHub.`,
            challenge: curated.challenge || 'Mengembangkan arsitektur kode yang terstruktur, maintainable, dan sesuai standar best-practice terkini.',
            solution: curated.solution || 'Memanfaatkan standar teknologi modern, version control Git, dan workflow deployment terintegrasi.',
            highlights: curated.highlights || [
              `Cabang utama: ${repo.default_branch || 'main'}`,
              `Terakhir diperbarui: ${new Date(repo.updated_at).toLocaleDateString('id-ID', { month: 'short', year: 'numeric' })}`,
              `Ukuran repositori: ${Math.round((repo.size || 0) / 1024 * 10) / 10} MB`
            ],
            liveUrl: liveUrl || repo.html_url,
            githubUrl: repo.html_url,
            cloneUrl: repo.clone_url || `https://github.com/${repo.full_name}.git`,
            stars: repo.stargazers_count ?? 0,
            forks: repo.forks_count ?? 0,
            language: language,
            updatedAt: repo.updated_at,
            createdAt: repo.created_at,
            defaultBranch: repo.default_branch || 'main',
            isGitHubRepo: true
          };
        });

        const combined = mergeProjects(mappedRepos);
        setProjects(combined);
        setSyncStatus('synced');
        const now = new Date();
        setLastSyncTime(now);

        // Save to cache
        sessionStorage.setItem(cacheKey, JSON.stringify({
          timestamp: now.getTime(),
          data: mappedRepos
        }));
      } else {
        setProjects(mergeProjects(fallbackGithubRepos));
        setSyncStatus('fallback');
      }
    } catch (err) {
      console.warn('GitHub API fetch failed or rate-limited, using fallback repos:', err);
      setProjects(mergeProjects(fallbackGithubRepos));
      setSyncStatus('fallback');
    } finally {
      setLoading(false);
      setSyncing(false);
    }
  };

  useEffect(() => {
    fetchGithubRepos(false);
  }, []);

  // Compute dynamic categories based on available repos
  const categories = useMemo(() => {
    const list = [{ id: 'all', label: `Semua Proyek (${projects.length})` }];
    const uniqueCats = new Set();
    projects.forEach((p) => {
      if (p.category) uniqueCats.add(p.category);
    });
    uniqueCats.forEach((cat) => {
      const count = projects.filter((p) => p.category === cat).length;
      list.push({ id: cat, label: `${cat} (${count})` });
    });
    return list;
  }, [projects]);

  // Filter projects by activeCategory & searchQuery
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === 'all' || project.category === activeCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.tagline.toLowerCase().includes(query) ||
        project.techStack.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [projects, activeCategory, searchQuery]);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
            <GithubIcon size={15} />
            <span>GitHub Repositories Live Sync</span>
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#10b981',
                boxShadow: '0 0 8px #10b981',
                display: 'inline-block'
              }}
              title="Terhubung ke GitHub API"
            ></span>
          </div>

          <h2 className="section-title">
            Proyek Pilihan &amp; <span className="text-gradient-cyber">GitHub @{githubConfig.username}</span>
          </h2>
          <p className="section-subtitle">
            Kumpulan proyek yang pernah saya kerjakan berdasarkan pengalaman profesional serta repositori publik dari GitHub (
            <a
              href={githubConfig.reposUrl}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--accent-cyan)', textDecoration: 'underline' }}
            >
              github.com/{githubConfig.username}
            </a>
            ).
          </p>

          {/* Quick GitHub Sync & Direct Link Bar */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              flexWrap: 'wrap',
              marginTop: '1.25rem'
            }}
          >
            <a
              href={githubConfig.reposUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-sm"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <GithubIcon size={16} />
              <span>Buka Profil GitHub</span>
              <ExternalLink size={14} />
            </a>

            <button
              onClick={() => fetchGithubRepos(true)}
              className="btn btn-secondary btn-sm"
              disabled={syncing}
              title="Muat ulang repositori terbaru dari GitHub"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <RefreshCw
                size={14}
                style={{
                  animation: syncing ? 'spin 1s linear infinite' : 'none',
                  transition: 'transform 0.3s ease'
                }}
              />
              <span>{syncing ? 'Menyinkronkan...' : 'Sinkronkan Ulang'}</span>
            </button>

            {lastSyncTime && (
              <span
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.3rem 0.75rem',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-glass)',
                  borderRadius: 'var(--radius-full)'
                }}
              >
                <CheckCircle2 size={12} color="#10b981" />
                <span>Tersinkron: {lastSyncTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
              </span>
            )}
          </div>
        </div>

        {/* Filter Categories & Search Bar */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '2.5rem'
          }}
        >
          {/* Category Tabs */}
          <div className="category-tabs" style={{ marginBottom: 0 }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '380px'
            }}
          >
            <Search
              size={16}
              style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }}
            />
            <input
              type="text"
              placeholder="Cari repositori atau teknologi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.6rem 1rem 0.6rem 2.6rem',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-glass)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                fontSize: '0.85rem',
                outline: 'none',
                transition: 'all var(--transition-base)',
                boxShadow: 'var(--shadow-glass)'
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  fontSize: '0.8rem'
                }}
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>
            <RefreshCw size={28} style={{ animation: 'spin 1s linear infinite', marginBottom: '1rem', color: 'var(--accent-cyan)' }} />
            <p>Menghubungkan ke GitHub API @{githubConfig.username}...</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredProjects.length === 0 && (
          <div
            className="glass-panel"
            style={{
              textAlign: 'center',
              padding: '3rem 2rem',
              maxWidth: '500px',
              margin: '0 auto',
              borderRadius: 'var(--radius-xl)'
            }}
          >
            <Code2 size={36} color="var(--accent-cyan)" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Tidak ada repositori yang cocok</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Tidak ditemukan repositori untuk pencarian "{searchQuery}". Coba kata kunci lain atau reset filter.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="btn btn-secondary btn-sm"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* Projects Grid */}
        {!loading && filteredProjects.length > 0 && (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <div key={project.id} className="project-card">
                {/* Realistic Browser Window Top Bar */}
                <div className="browser-mockup-bar">
                  <div className="browser-dots">
                    <span className="browser-dot" style={{ background: '#ef4444' }}></span>
                    <span className="browser-dot" style={{ background: '#f59e0b' }}></span>
                    <span className="browser-dot" style={{ background: '#10b981' }}></span>
                  </div>
                  <div className="browser-url-pill">
                    {project.githubUrl
                      ? `github.com/${githubConfig.username}/${project.name}`
                      : project.company || project.category}
                  </div>
                  <Globe size={13} color="var(--text-muted)" />
                </div>

                {/* Thumbnail with Hover Zoom */}
                <div
                  className="project-thumbnail-wrapper"
                  onClick={() => onSelectProject(project)}
                  style={{ cursor: 'pointer', position: 'relative' }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                    loading="lazy"
                    onError={(e) => {
                      // Fallback gradient if image fails to load
                      e.target.style.display = 'none';
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(10, 14, 27, 0.8) 0%, transparent 60%)',
                      pointerEvents: 'none'
                    }}
                  ></div>
                  <span className="project-badge-tag">{project.badge}</span>
                </div>

                {/* Card Body */}
                <div className="project-body">
                  <h3
                    className="project-title"
                    onClick={() => onSelectProject(project)}
                    style={{ cursor: 'pointer' }}
                  >
                    {project.title}
                  </h3>
                  <p className="project-tagline">{project.tagline}</p>

                  {/* GitHub Repo Meta Info (Language, Stars, Forks) */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      fontSize: '0.78rem',
                      color: 'var(--text-muted)',
                      margin: '0.75rem 0',
                      flexWrap: 'wrap'
                    }}
                  >
                    {project.language && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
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
                                : '#f59e0b'
                          }}
                        ></span>
                        <strong style={{ color: 'var(--text-secondary)' }}>{project.language}</strong>
                      </span>
                    )}

                    {project.company && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-secondary)' }}>
                        <span>{project.company}</span>
                      </span>
                    )}

                    {project.githubUrl && (
                      <>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Star size={13} color="#f59e0b" />
                          <span>{project.stars ?? 0}</span>
                        </span>

                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          <GitFork size={13} color="var(--text-muted)" />
                          <span>{project.forks ?? 0}</span>
                        </span>
                      </>
                    )}

                    {(project.updatedAt || project.year) && (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', marginLeft: 'auto' }}>
                        <Calendar size={12} />
                        <span>
                          {project.year ||
                            new Date(project.updatedAt).toLocaleDateString('id-ID', { month: 'short', year: 'numeric' })}
                        </span>
                      </span>
                    )}
                  </div>

                  {/* Tech Pills */}
                  <div className="project-tech-tags">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Footer Actions */}
                  <div className="project-footer-actions">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="project-link-btn"
                      style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}
                    >
                      <Info size={15} />
                      <span>Lihat Detail</span>
                    </button>

                    <div style={{ display: 'flex', gap: '0.85rem' }}>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-link-btn"
                          title="Lihat Repositori GitHub"
                        >
                          <GithubIcon size={18} />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-link-btn"
                          title="Buka Live Preview / Demo"
                        >
                          <ArrowUpRight size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
