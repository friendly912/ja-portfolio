import { certifications } from '../data/portfolio';
import SectionHeader from './SectionHeader';

export default function Certifications() {
  return (
    <section id="certifications" style={{ padding: '6rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
      <SectionHeader title="資格・認定" titleJp="資格・認定" subtitle="技術分野における実績・認定資格。" />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5px', background: 'var(--color-border)' }}>
        {certifications.map((cert, i) => (
          <div
            key={i}
            style={{
              background: 'var(--color-white)',
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.8rem',
              transition: 'background 0.2s ease',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--color-surface)'}
            onMouseLeave={e => e.currentTarget.style.background = 'var(--color-white)'}
          >
            {/* Accent corner */}
            <div style={{ position: 'absolute', top: 0, right: 0, width: '40px', height: '40px', background: 'var(--color-accent)', opacity: 0.08 }} />

            {/* Badge placeholder or image */}
            <div style={{ width: '48px', height: '48px', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg)', marginBottom: '0.5rem' }}>
              {cert.badge ? (
                <img src={cert.badge} alt={cert.title} style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.5">
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
                </svg>
              )}
            </div>

            <div>
              <h3 style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--color-text)', lineHeight: 1.4, marginBottom: '0.2rem' }}>
                {cert.title}
              </h3>
              <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: '0.72rem', color: 'var(--color-muted)' }}>
                {cert.titleJp}
              </span>
            </div>

            <div>
              <p style={{ fontSize: '0.82rem', color: 'var(--color-accent)', fontWeight: 600 }}>{cert.issuer}</p>
              <p style={{ fontSize: '0.78rem', color: 'var(--color-muted)', marginTop: '0.2rem' }}>{cert.period}</p>
            </div>

            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.72rem',
                letterSpacing: '0.12em',
                color: 'var(--color-accent)',
                textDecoration: 'none',
                marginTop: 'auto',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              証明書を見る
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
