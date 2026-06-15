import { skills } from '../data/portfolio';
import { skillCategoriesEn } from '../data/portfolio.en';
import { useLang } from '../context/LangContext';
import SectionHeader from './SectionHeader';

export default function Skills() {
  const { isEn } = useLang();
  const title = isEn ? 'Technical Skills' : '技術スキル';

  return (
    <section id="skills" style={{ padding: '6rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
      <SectionHeader title={title} titleJp="技術スキル" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        {skills.map((group, gi) => (
          <div key={gi}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: '0.68rem', color: 'var(--color-accent)', letterSpacing: '0.25em', fontWeight: 500 }}>
                {isEn ? skillCategoriesEn[gi] : group.categoryJp}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--color-text)', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600 }}>
                {isEn ? skillCategoriesEn[gi] : group.category}
              </span>
              <span style={{ flex: 1, height: '1px', background: 'var(--color-border)' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '1px', background: 'var(--color-border)' }}>
              {group.items.map((skill, si) => (
                <div
                  key={si}
                  className="skill-item"
                  style={{
                    background: 'var(--color-white)',
                    padding: '1.5rem 1rem',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.7rem',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'var(--color-surface)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm), inset 0 0 0 1px var(--color-accent-glow)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'var(--color-white)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <img src={skill.icon} alt={skill.name} width="32" height="32"
                    style={{ objectFit: 'contain' }} loading="lazy"
                    onError={e => { e.target.style.display = 'none'; }} />
                  <span style={{ fontSize: '0.72rem', color: 'var(--color-text)', letterSpacing: '0.05em', textAlign: 'center', fontWeight: 500 }}>
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          #skills {
            padding: 4rem 1.2rem !important;
          }
          #skills .skill-item {
            padding: 1rem 0.6rem !important;
          }
        }
        @media (max-width: 640px) {
          #skills {
            padding: 4rem 1rem !important;
          }
        }
      `}</style>
    </section>
  );
}
