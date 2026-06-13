import { experience } from '../data/portfolio';
import SectionHeader from './SectionHeader';

export default function Experience() {
  return (
    <section id="experience" style={{ padding: '6rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
      <SectionHeader title="職務経歴" titleJp="職務経歴" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        {experience.map((job, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '3rem', position: 'relative' }}>
            {/* Timeline line */}
            <div style={{
              position: 'absolute',
              left: '199px',
              top: '8px',
              bottom: i < experience.length - 1 ? '-8px' : '100%',
              width: '1px',
              background: 'var(--color-border)',
            }} />

            <div style={{ paddingTop: '4px', paddingBottom: '3rem', textAlign: 'right', paddingRight: '2rem' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--color-text)', letterSpacing: '0.05em', display: 'block', marginBottom: '0.3rem', fontWeight: 500 }}>
                {job.period}
              </span>
              <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: '0.68rem', color: 'var(--color-muted)' }}>
                {job.location}
              </span>
            </div>

            {/* Right: Content */}
            <div style={{ paddingBottom: '3rem', paddingLeft: '2rem', position: 'relative' }}>
              {/* Dot */}
              <div style={{
                position: 'absolute',
                left: '-5px',
                top: '6px',
                width: '9px',
                height: '9px',
                border: '1px solid var(--color-accent)',
                background: 'var(--color-bg)',
                transform: 'rotate(45deg)',
                boxShadow: '0 0 6px var(--color-accent-glow)',
              }} />

              <h3 style={{ fontWeight: 600, fontSize: '1.05rem', color: 'var(--color-text)', letterSpacing: '0.02em', marginBottom: '0.2rem' }}>
                {job.role}
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.2rem' }}>
                <span style={{ fontSize: '0.88rem', color: 'var(--color-accent)', fontWeight: 600 }}>{job.company}</span>
                <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--color-border)' }} />
                <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: '0.78rem', color: 'var(--color-muted)' }}>{job.companyJp}</span>
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {job.bullets.map((bullet, bi) => (
                  <li key={bi} style={{ display: 'flex', gap: '0.8rem', fontSize: '0.88rem', color: 'var(--color-muted)', lineHeight: 1.7 }}>
                    <span style={{ color: 'var(--color-accent)', flexShrink: 0, marginTop: '0.45rem', fontSize: '0.5rem' }}>◆</span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 640px) {
          #experience > div > div { grid-template-columns: 1fr !important; gap: 0.5rem !important; }
          #experience > div > div > div:first-child { text-align: left !important; padding-right: 0 !important; padding-bottom: 0.5rem !important; }
        }
      `}</style>
    </section>
  );
}
