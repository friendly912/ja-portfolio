import { education } from '../data/portfolio';
import SectionHeader from './SectionHeader';

export default function Education() {
  return (
    <section
      id="education"
      style={{ padding: '6rem 2rem', background: 'var(--color-surface)' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <SectionHeader title="学歴" titleJp="学歴" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5px', background: 'var(--color-border)' }}>
          {education.map((edu, i) => (
            <div
              key={i}
              style={{
                background: 'var(--color-white)',
                padding: '2.5rem',
                display: 'grid',
                gridTemplateColumns: '1fr auto',
                gap: '2rem',
                alignItems: 'start',
                transition: 'background 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--color-white)'}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.8rem' }}>
                  <div style={{ width: '8px', height: '8px', border: '1px solid var(--color-accent)', transform: 'rotate(45deg)', flexShrink: 0 }} />
                <h3 style={{ fontWeight: 600, fontSize: '1rem', color: 'var(--color-text)', letterSpacing: '0.02em' }}>
                    {edu.degree}
                  </h3>
                </div>
                <div style={{ paddingLeft: '1.5rem' }}>
                  <p style={{ fontSize: '0.92rem', color: 'var(--color-accent)', marginBottom: '0.3rem', fontWeight: 600 }}>{edu.school}</p>
                  <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                    <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: '0.75rem', color: 'var(--color-muted)' }}>{edu.degreeJp}</span>
                    <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--color-border)' }} />
                    <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: '0.75rem', color: 'var(--color-muted)' }}>{edu.schoolJp}</span>
                  </div>
                  {edu.gpa && (
                    <p style={{ marginTop: '0.6rem', fontSize: '0.82rem', color: 'var(--color-muted)' }}>GPA: {edu.gpa}</p>
                  )}
                </div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text)', letterSpacing: '0.05em', display: 'block', marginBottom: '0.3rem', fontWeight: 500 }}>{edu.period}</span>
                <span style={{ fontSize: '0.78rem', color: 'var(--color-muted)' }}>{edu.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
