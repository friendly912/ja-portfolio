import { useState, useEffect } from 'react';
import { personal } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import { useLang } from '../context/LangContext';

const navLinksJa = [
  { label: '私について', href: '#about' },
  { label: '職務経歴', href: '#experience' },
  { label: 'プロジェクト', href: '#projects' },
  { label: 'スキル', href: '#skills' },
  { label: 'お問い合わせ', href: '#contact' },
];

const navLinksEn = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { dark, toggle: toggleTheme } = useTheme();
  const { lang, toggle: toggleLang } = useLang();

  const navLinks = lang === 'ja' ? navLinksJa : navLinksEn;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'all 0.4s ease',
        backgroundColor: scrolled
          ? 'rgba(247, 244, 240, 0.85)'
          : 'transparent',        borderBottom: scrolled
          ? '1px solid var(--color-border-light)'
          : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(16px) saturate(180%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px) saturate(180%)' : 'none',
        boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
      }}
    >
      <nav style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '60px' }}>
        {/* Logo */}
        <a href="#" style={{ textDecoration: 'none' }}>
          <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: '1rem', fontWeight: 500, color: 'var(--color-text)', letterSpacing: '0.15em' }}>
            omoi
          </span>
        </a>

        {/* Desktop Nav */}
        <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none', alignItems: 'center' }} className="desktop-nav">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                style={{ textDecoration: 'none', color: 'var(--color-muted)', fontSize: '0.78rem', letterSpacing: '0.12em', transition: 'color 0.2s ease', fontWeight: 400 }}
                onMouseEnter={e => {
                  e.target.style.color = 'var(--color-accent)';
                }}
                onMouseLeave={e => {
                  e.target.style.color = 'var(--color-muted)';
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <button
              onClick={toggleLang}
              aria-label="言語切替"
              title={lang === 'ja' ? 'Switch to English' : '日本語に切替'}
              style={{
                background: 'none',
                border: '1px solid var(--color-border)',
                cursor: 'pointer',
                height: '34px',
                padding: '0 10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-text)',
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.05em',
                transition: 'all 0.2s ease',
                fontFamily: 'Inter, sans-serif',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--color-accent)';
                e.currentTarget.style.color = 'var(--color-accent)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--color-border)';
                e.currentTarget.style.color = 'var(--color-text)';
              }}
            >
              {lang === 'ja' ? 'EN' : 'JP'}
            </button>
          </li>
          <li>
            <button
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={dark ? 'ライトモード' : 'ダークモード'}
              style={{
                background: 'none',
                border: '1px solid var(--color-border)',
                cursor: 'pointer',
                width: '34px',
                height: '34px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-muted)',
                transition: 'all 0.2s ease',
                padding: 0,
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
              {dark ? (
                /* Sun icon */
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                /* Moon icon */
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'none' }}
          className="mobile-menu-btn"
          aria-label="Toggle menu"
        >
          <div style={{ width: '22px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <span style={{ display: 'block', height: '1px', background: 'var(--color-text)', transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translateY(6px)' : 'none' }} />
            <span style={{ display: 'block', height: '1px', background: 'var(--color-text)', transition: 'all 0.3s', opacity: menuOpen ? 0 : 1 }} />
            <span style={{ display: 'block', height: '1px', background: 'var(--color-text)', transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translateY(-6px)' : 'none' }} />
          </div>
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ backgroundColor: 'var(--color-white)', borderTop: '1px solid var(--color-border)', padding: '1.5rem 2rem' }} className="mobile-menu">
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{ textDecoration: 'none', color: 'var(--color-text)', fontSize: '0.9rem', letterSpacing: '0.1em', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                >
                  {link.label}
                  <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: '0.75rem', color: 'var(--color-muted)' }}>{link.labelJp}</span>
                </a>
              </li>
            ))}
            <li>
              <button
                onClick={toggleLang}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text)', fontSize: '0.9rem', letterSpacing: '0.1em', display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', padding: 0 }}
              >
                {lang === 'ja' ? 'English' : '日本語'}
                <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: '0.75rem', color: 'var(--color-muted)' }}>{lang === 'ja' ? 'EN' : 'JP'}</span>
              </button>
            </li>
            <li>
              <button
                onClick={toggleTheme}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text)', fontSize: '0.9rem', letterSpacing: '0.1em', display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', padding: 0 }}
              >
                {dark ? 'ライトモード' : 'ダークモード'}
                <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: '0.75rem', color: 'var(--color-muted)' }}>{dark ? 'ライトモード' : 'ダークモード'}</span>
              </button>
            </li>
          </ul>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          nav {
            padding: 0 1.2rem !important;
          }
          .mobile-menu {
            padding: 1.2rem 1.2rem !important;
          }
        }
        @media (max-width: 640px) {
          nav {
            padding: 0 1rem !important;
          }
          .mobile-menu {
            padding: 1rem !important;
          }
        }
      `}</style>
    </header>
  );
}
