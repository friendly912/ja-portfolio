export default function SectionHeader({ title, titleJp, subtitle }) {
  return (
    <div style={{ marginBottom: '4rem' }}>
      {/* Label row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginBottom: '1.2rem' }}>
        <span className="section-label">{titleJp}</span>
        <span style={{
          flex: 1,
          height: '1px',
          background: 'linear-gradient(to right, var(--color-accent), var(--color-border), transparent)',
        }} />
      </div>

      {/* Title */}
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
        {/* Underline accent */}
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
          fontFamily: 'Noto Serif JP, serif',
          letterSpacing: '0.04em',
        }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
