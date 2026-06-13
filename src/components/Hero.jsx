import { personal } from '../data/portfolio';

const SocialIcon = ({ href, label, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '38px',
      height: '38px',
      border: '1px solid var(--color-border)',
      color: 'var(--color-muted)',
      textDecoration: 'none',
      transition: 'all 0.2s ease',
      fontSize: '0.85rem',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = 'var(--color-accent)';
      e.currentTarget.style.color = 'var(--color-accent)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = 'var(--color-border)';
      e.currentTarget.style.color = 'var(--color-muted)';
    }}
  >
    {children}
  </a>
);

export default function Hero() {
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
        ポートフォリオ・{new Date().getFullYear()}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '4rem', alignItems: 'center', width: '100%', position: 'relative', zIndex: 1 }}>
        {/* Left: Text */}
        <div className="animate-fade-up">
          {/* Small label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <span style={{ display: 'block', width: '32px', height: '1px', background: 'var(--color-accent)' }} />
            <span className="section-label" style={{ color: 'var(--color-accent)' }}>
              {personal.titleJp}
            </span>
          </div>

          {/* Name */}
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
            <span style={{ fontSize: '0.88rem', color: 'var(--color-text)', letterSpacing: '0.08em', fontWeight: 500 }}>{personal.title}</span>
            <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--color-accent)', flexShrink: 0 }} />
            <span style={{ fontSize: '0.82rem', color: 'var(--color-muted)', fontFamily: 'Noto Serif JP, serif' }}>{personal.locationJp}</span>
          </div>

          {/* Bio */}
          <p style={{ maxWidth: '560px', fontSize: '0.95rem', color: 'var(--color-muted)', lineHeight: 2, marginBottom: '2.5rem', fontWeight: 400 }}>
            {personal.bio}
          </p>
        </div>

        {/* Right: Avatar */}
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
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
            {/* Corner accent */}
            <div style={{ position: 'absolute', bottom: '0', right: '0', width: '24px', height: '24px', background: 'var(--color-accent)' }} />
          </div>
        </div>
      </div>


      <style>{`
        @media (max-width: 768px) {
          #about > div { grid-template-columns: 1fr !important; }
          #about > div > div:last-child { display: none !important; }
        }
      `}</style>
    </section>
  );
}
