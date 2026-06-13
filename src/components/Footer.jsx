import { personal } from '../data/portfolio';

const navLinks = [
  { label: '私について', href: '#about' },
  { label: '職務経歴', href: '#experience' },
  { label: 'プロジェクト', href: '#projects' },
  { label: 'スキル', href: '#skills' },
  { label: 'お問い合わせ', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      background: '#0a0806',
      color: '#f5f0e8',
      padding: '4rem 2rem 2rem',
      borderTop: '1px solid #38302a',
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Top row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: '3rem',
          marginBottom: '3rem',
          paddingBottom: '3rem',
          borderBottom: '1px solid #38302a',
        }}>
          {/* Brand */}
          <div>
            <h3 style={{
              fontFamily: 'Noto Serif JP, serif',
              fontWeight: 400,
              fontSize: '1.15rem',
              marginBottom: '0.4rem',
              color: '#f5f0e8',
            }}>
              {personal.name}
            </h3>
            <p style={{
              fontFamily: 'Noto Serif JP, serif',
              fontSize: '0.78rem',
              color: '#c8bfb0',
              marginBottom: '1.2rem',
              letterSpacing: '0.12em',
            }}>
              {personal.nameJp}
            </p>
            <p style={{
              fontSize: '0.84rem',
              color: '#b0a898',
              lineHeight: 1.9,
              maxWidth: '260px',
            }}>
              革新的でスケーラブル、高パフォーマンスなソリューションを生み出すことに情熱を持つソフトウェアエンジニア。
            </p>
          </div>

          {/* Navigation */}
          <div>
            <span style={{
              display: 'block',
              fontSize: '0.68rem',
              letterSpacing: '0.3em',
              color: '#c8bfb0',
              textTransform: 'uppercase',
              marginBottom: '1.2rem',
              fontWeight: 600,
            }}>
              ナビゲーション
            </span>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    style={{
                      textDecoration: 'none',
                      fontSize: '0.85rem',
                      color: '#c8bfb0',
                      transition: 'color 0.2s',
                      display: 'flex',
                      gap: '0.5rem',
                      alignItems: 'center',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = '#f5f0e8'}
                    onMouseLeave={e => e.currentTarget.style.color = '#c8bfb0'}
                  >
                    <span style={{ color: '#e84040', fontSize: '0.4rem' }}>◆</span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <span style={{
              display: 'block',
              fontSize: '0.68rem',
              letterSpacing: '0.3em',
              color: '#c8bfb0',
              textTransform: 'uppercase',
              marginBottom: '1.2rem',
              fontWeight: 600,
            }}>
              リンク
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { label: 'メール', href: `mailto:${personal.email}` },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    textDecoration: 'none',
                    fontSize: '0.85rem',
                    color: '#c8bfb0',
                    transition: 'color 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#f5f0e8'}
                  onMouseLeave={e => e.currentTarget.style.color = '#c8bfb0'}
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ fontSize: '0.78rem', color: '#786e62', letterSpacing: '0.05em' }}>
            © {year} {personal.nameJp}. 無断転載禁止。
          </p>
          <span style={{
            fontFamily: 'Noto Serif JP, serif',
            fontSize: '0.7rem',
            color: '#786e62',
            letterSpacing: '0.2em',
          }}>
            丁寧に作られました
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
