import { useLang } from '../context/LangContext';

export default function SectionHeader({ title, titleJp, titleEn, subtitle }) {
  const { isEn } = useLang();
  const label = isEn ? (titleEn || title) : titleJp;

  return (
    <div style={{ marginBottom: '4rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '1.2rem' }}>
        <span className="section-label">{label}</span>
        <span style={{
          flex: 1,
          height: '1px',
          background: 'linear-gradient(to right, var(--color-accent), var(--color-border), transparent)',
        }} />
      </div>

      <h2 style={{
        fontFamily: 'Noto Serif JP, serif',
        fontWeight: 300,
        fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
        letterSpacing: '-0.01em',
        color: 'var(--color-text)',
        lineHeight: 1.2,
        position: 'relative',
        display: 'inline-block',
      }}>
        {title}
        <span style={{
          position: 'absolute',
          bottom: '-6px',
          left: 0,
          width: '40%',
          height: '2px',
          background: 'var(--gradient-accent)',
          boxShadow: '0 0 8px var(--color-accent-glow)',
        }} />
      </h2>

      {subtitle && (
        <p style={{
          marginTop: '1.2rem',
          color: 'var(--color-muted)',
          fontSize: '0.88rem',
          maxWidth: '480px',
          letterSpacing: '0.04em',
        }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
