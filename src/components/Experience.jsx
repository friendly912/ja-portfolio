import { experience } from '../data/portfolio';
import { experienceEn } from '../data/portfolio.en';
import { useLang } from '../context/LangContext';
import SectionHeader from './SectionHeader';

export default function Experience() {
  const { isEn } = useLang();
  const title = isEn ? 'Work Experience' : '職務経歴';
  const items = experience.map((job, i) => ({
    ...job,
    role: isEn && experienceEn[i] ? experienceEn[i].role : job.role,
    company: isEn && experienceEn[i] ? experienceEn[i].company : job.company,
    period: isEn && experienceEn[i] ? experienceEn[i].period : job.period,
    bullets: isEn && experienceEn[i] ? experienceEn[i].bullets : job.bullets,
  }));

  return (
    <section id="experience" style={{ padding: '6rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
      <SectionHeader title={title} titleJp="職務経歴" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        {items.map((job, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '3rem', position: 'relative' }}>
            {/* Timeline line */}
            <div className="exp-timeline-line" style={{
              position: 'absolute',
              left: '199px',
              top: '8px',
              bottom: i < items.length - 1 ? '-8px' : '100%',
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

            <div style={{ paddingBottom: '3rem', paddingLeft: '2rem', position: 'relative' }}>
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
                {!isEn && (
                  <>
                    <span style={{ width: '3px', height: '3px', borderRadius: '50%', background: 'var(--color-border)' }} />
                    <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: '0.78rem', color: 'var(--color-muted)' }}>{job.companyJp}</span>
                  </>
                )}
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
          #experience > div > div {
            grid-template-columns: 1fr !important;
            gap: 0.5rem !important;
          }
          #experience > div > div > div:first-child {
            text-align: left !important;
            padding-right: 0 !important;
            padding-bottom: 0.5rem !important;
          }
          #experience > div > div > .exp-timeline-line {
            display: none !important;
          }
          #experience > div > div > div:last-child {
            padding-left: 1.2rem !important;
          }
        }
        @media (max-width: 768px) {
          #experience {
            padding: 4rem 1.2rem !important;
          }
        }
      `}</style>
    </section>
  );
}
