import { projects } from '../data/portfolio';
import SectionHeader from './SectionHeader';

const ExternalIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

function ProjectCard({ project, index }) {
  const isWide = project.sites && project.sites.length > 0;

  return (
    <div
      style={{
        background: 'var(--color-white)',
        padding: '2.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
        gridColumn: isWide ? '1 / -1' : undefined,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'var(--color-bg)';
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
        e.currentTarget.style.zIndex = '2';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'var(--color-white)';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.zIndex = '1';
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: '2px', background: 'var(--gradient-accent)',
      }} />

      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: '1.8rem', color: 'var(--color-border)', fontWeight: 300, lineHeight: 1 }}>
          {String(index + 1).padStart(2, '0')}
        </span>
        <div style={{ display: 'flex', gap: '0.6rem' }}>
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="コードを見る"
              style={{ color: 'var(--color-muted)', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--color-accent)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--color-muted)'}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label="デモを見る"
              style={{ color: 'var(--color-muted)', transition: 'color 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--color-accent)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--color-muted)'}>
              <ExternalIcon />
            </a>
          )}
        </div>
      </div>

      {/* Title */}
      <div>
        <h3 style={{ fontFamily: 'Noto Serif JP, serif', fontWeight: 500, fontSize: '1.15rem', color: 'var(--color-text)', marginBottom: '0.2rem' }}>
          {project.title}
        </h3>
        <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: '0.72rem', color: 'var(--color-muted)' }}>
          {project.titleJp}
        </span>
      </div>

      <span style={{ fontSize: '0.72rem', color: 'var(--color-muted)', letterSpacing: '0.05em' }}>{project.period}</span>

      <p style={{ fontSize: '0.88rem', color: 'var(--color-muted)', lineHeight: 1.8 }}>
        {project.description}
      </p>

      {/* Sites list — only for WordPress grouped entry */}
      {isWide && (
        <div style={{ marginTop: '0.5rem' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1px',
            background: 'var(--color-border)',
          }}>
            {project.sites.map((site) => (
              <div key={site.sector} style={{
                background: 'var(--color-surface)',
                padding: '1.2rem 1.4rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                transition: 'background 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--color-surface)'}
              >
                {/* Sector badge + label */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{
                    fontSize: '0.62rem',
                    padding: '2px 8px',
                    background: 'var(--color-accent)',
                    color: '#fff',
                    letterSpacing: '0.08em',
                    fontWeight: 600,
                    flexShrink: 0,
                  }}>
                    {site.sector}
                  </span>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: '0.82rem',
                      color: 'var(--color-text)',
                      fontWeight: 600,
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--color-accent)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text)'}
                  >
                    {site.label}
                    <span style={{ opacity: 0.5 }}><ExternalIcon /></span>
                  </a>
                </div>
                {/* URL */}
                <span style={{
                  fontSize: '0.68rem',
                  color: 'var(--color-muted)',
                  fontFamily: 'monospace',
                  letterSpacing: '0.02em',
                  wordBreak: 'break-all',
                }}>
                  {site.url}
                </span>
                {/* Description */}
                <p style={{ fontSize: '0.8rem', color: 'var(--color-muted)', lineHeight: 1.7, marginTop: '0.2rem' }}>
                  {site.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.5rem' }}>
        {project.tags.map((tag) => (
          <span key={tag} className="tag">{tag}</span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '6rem 2rem', background: 'var(--color-surface)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <SectionHeader title="プロジェクト" titleJp="プロジェクト" subtitle="選抜作品 — 丁寧に作られました。" />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1px',
          background: 'var(--color-border)',
        }}>
          {projects.map((project, i) => (
            <ProjectCard key={i} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
