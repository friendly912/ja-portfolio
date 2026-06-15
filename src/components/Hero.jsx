import { personal } from '../data/portfolio';
import { personalEn } from '../data/portfolio.en';
import { useLang } from '../context/LangContext';

export default function Hero() {
  const { isEn } = useLang();
  const title = isEn ? personalEn.title : personal.titleJp;
  const bio = isEn ? personalEn.bio : personal.bio;
  const location = isEn ? personalEn.location : personal.locationJp;

  return (
    <section
      id="about"
      style={{
        padding: '8rem 2rem 5rem',
        maxWidth: '1100px',
        margin: '0 auto',
        position: 'relative',
      }}
    >
      {/* Background gradient blob */}
      <div style={{
        position: 'absolute',
        top: '15%',
        right: '-5%',
        width: '420px',
        height: '420px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, var(--color-accent-glow) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0,
        filter: 'blur(40px)',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '20%',
        left: '-8%',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0,
        filter: 'blur(40px)',
      }} />

      {/* Vertical JP decoration */}
      <div
        className="jp-vertical"
        style={{
          position: 'absolute',
          right: '2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          fontSize: '0.7rem',
          color: 'var(--color-border)',
          letterSpacing: '0.4em',
          userSelect: 'none',
          opacity: 0.6,
        }}
      >
        {isEn ? `Portfolio · ${new Date().getFullYear()}` : `ポートフォリオ・${new Date().getFullYear()}`}
      </div>

      <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '4rem', alignItems: 'center', width: '100%', position: 'relative', zIndex: 1 }}>
        {/* Left: Text */}
        <div className="animate-fade-up">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <span style={{ display: 'block', width: '32px', height: '1px', background: 'var(--color-accent)' }} />
            <span className="section-label" style={{ color: 'var(--color-accent)' }}>
              {title}
            </span>
          </div>

          <h1 style={{ fontFamily: 'Noto Serif JP, serif', fontWeight: 300, lineHeight: 1.2, marginBottom: '0.5rem' }}>
            <span className="shimmer-text" style={{ display: 'block', fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.02em' }}>
              {personal.name}
            </span>
            <span style={{ display: 'block', fontSize: 'clamp(1rem, 2vw, 1.4rem)', color: 'var(--color-muted)', fontFamily: 'Noto Serif JP, serif', fontWeight: 400, letterSpacing: '0.15em', marginTop: '0.4rem' }}>
              {personal.nameJp}
            </span>
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', margin: '1.5rem 0' }}>
            <span style={{ width: '40px', height: '1px', background: 'var(--color-border)' }} />
            <span style={{ fontSize: '0.88rem', color: 'var(--color-text)', letterSpacing: '0.08em', fontWeight: 500 }}>{title}</span>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--color-accent)', flexShrink: 0 }} />
            <span style={{ fontSize: '0.82rem', color: 'var(--color-muted)', fontFamily: 'Noto Serif JP, serif' }}>{location}</span>
          </div>

          <p style={{ maxWidth: '560px', fontSize: '0.95rem', color: 'var(--color-muted)', lineHeight: 2, marginBottom: '2.5rem', fontWeight: 400 }}>
            {bio}
          </p>
        </div>

        {/* Right: Avatar */}
        <div className="hero-avatar animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <div
            style={{
              width: '180px',
              height: '180px',
              border: '1px solid var(--color-border)',
              position: 'relative',
              overflow: 'hidden',
              flexShrink: 0,
              boxShadow: '0 0 0 4px var(--color-bg), 0 0 0 5px var(--color-border), var(--shadow-accent)',
            }}
          >
            {personal.avatar ? (
              <img src={personal.avatar} alt={personal.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <div style={{ width: '100%', height: '100%', background: 'var(--color-surface)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: '3rem', color: 'var(--color-border)', fontWeight: 300 }}>
                  {personal.nameJp.charAt(0)}
                </span>
              </div>
            )}
            <div style={{ position: 'absolute', bottom: '0', right: '0', width: '24px', height: '24px', background: 'var(--color-accent)' }} />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about {
            padding: 6rem 1.2rem 3rem !important;
          }
          #about .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          #about .hero-avatar {
            display: none !important;
          }
          #about .jp-vertical {
            display: none !important;
          }
        }
        @media (max-width: 640px) {
          #about {
            padding: 5.5rem 1rem 2.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
