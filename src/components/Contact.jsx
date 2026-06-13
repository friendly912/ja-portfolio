import { useState } from 'react';
import { personal } from '../data/portfolio';
import SectionHeader from './SectionHeader';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'sent' | 'error'

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace this with your preferred form submission (e.g., Formspree, EmailJS)
    const mailto = `mailto:${personal.email}?subject=Portfolio Contact from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${encodeURIComponent(form.email)}`;
    window.location.href = mailto;
    setStatus('sent');
  };

  const inputStyle = {
    width: '100%',
    background: 'var(--color-bg)',
    border: '1px solid var(--color-border)',
    padding: '0.9rem 1rem',
    fontSize: '0.88rem',
    color: 'var(--color-text)',
    fontFamily: 'Inter, sans-serif',
    outline: 'none',
    transition: 'border-color 0.2s ease',
    display: 'block',
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.72rem',
    letterSpacing: '0.15em',
    color: 'var(--color-text)',
    marginBottom: '0.5rem',
    fontWeight: 600,
  };

  const socials = [
    {
      label: 'Email',
      labelJp: 'メール',
      value: personal.email,
      href: `mailto:${personal.email}`,
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="contact"
      style={{ padding: '6rem 2rem', background: 'var(--color-surface)' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <SectionHeader title="お問い合わせ" titleJp="お問い合わせ" subtitle="お仕事のご依頼・ご提案はお気軽にどうぞ。" />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
          {/* Left: Socials */}
          <div>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)', lineHeight: 2, marginBottom: '2.5rem' }}>
              新しい案件・プロジェクトのご相談、または技術についての雑談など、お気軽にご連絡ください。
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: 'var(--color-border)' }}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: 'var(--color-white)',
                    padding: '1.2rem 1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    textDecoration: 'none',
                    transition: 'background 0.2s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'var(--color-white)'}
                >
                  <div style={{ color: 'var(--color-accent)', flexShrink: 0 }}>{s.icon}</div>
                  <div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'baseline' }}>
                      <span style={{ fontSize: '0.78rem', letterSpacing: '0.1em', color: 'var(--color-text)', fontWeight: 600 }}>{s.label}</span>
                      <span style={{ fontFamily: 'Noto Serif JP, serif', fontSize: '0.68rem', color: 'var(--color-muted)' }}>{s.labelJp}</span>
                    </div>
                    <span style={{ fontSize: '0.88rem', color: 'var(--color-text)', fontWeight: 400 }}>{s.value}</span>
                  </div>
                  <svg style={{ marginLeft: 'auto', color: 'var(--color-border)' }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label htmlFor="contact-name" style={labelStyle}>お名前</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="山梨 友之"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
                onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
              />
            </div>
            <div>
              <label htmlFor="contact-email" style={labelStyle}>メールアドレス</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
                onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
              />
            </div>
            <div>
              <label htmlFor="contact-message" style={labelStyle}>メッセージ</label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                placeholder="メッセージをご入力ください..."
                rows={5}
                style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.7 }}
                onFocus={e => e.target.style.borderColor = 'var(--color-accent)'}
                onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
              />
            </div>

            <button
              type="submit"
              style={{
                background: 'var(--color-accent)',
                color: 'var(--color-white)',
                border: 'none',
                padding: '0.9rem 2rem',
                fontSize: '0.78rem',
                letterSpacing: '0.2em',
                cursor: 'pointer',
                transition: 'opacity 0.2s ease',
                fontFamily: 'Inter, sans-serif',
                textTransform: 'uppercase',
                alignSelf: 'flex-start',
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              {status === 'sent' ? '送信済み ✓' : '送信する — Send Message'}
            </button>
          </form>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact > div > div { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
    </section>
  );
}
