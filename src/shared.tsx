import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  Sparkles, Menu, X,
  Camera, AtSign, Briefcase, Play,
  Zap, Shield, Globe,
} from 'lucide-react'

/* ══════════════════════════════════════════════════════
   useReveal — Intersection Observer scroll reveal hook
══════════════════════════════════════════════════════ */
export function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('revealed')
          obs.unobserve(el)
        }
      },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return ref
}

/* ══════════════════════════════════════════════════════
   Background — Orbs + Silk Veil
══════════════════════════════════════════════════════ */
export function Background() {
  return (
    <>
      <div className="orb-rose" aria-hidden="true" />
      <div className="orb-gold" aria-hidden="true" />
      <div className="orb-sand" aria-hidden="true" />
      <div className="silk-veil" aria-hidden="true" />
    </>
  )
}

/* ══════════════════════════════════════════════════════
   Nav
══════════════════════════════════════════════════════ */
const NAV_LINKS = [
  { label: 'Platform',   to: '/platform' },
  { label: 'Treatments', to: '/treatments' },
  { label: 'Docs',       to: '/docs' },
  { label: 'Status',     to: '/status' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => { setOpen(false) }, [location])

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        transition: 'background 0.4s, border-color 0.4s',
        background: scrolled ? 'rgba(11,9,7,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(212,175,55,0.12)' : '1px solid transparent',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', height: 72, gap: 40 }}>
          {/* Logo */}
          <Link
            to="/"
            style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}
            aria-label="AuraStudio home"
          >
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'linear-gradient(135deg, #d4af37, #b87333)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 16px rgba(212,175,55,0.35)',
            }}>
              <Sparkles size={18} color="#0b0907" />
            </div>
            <span style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 22, fontWeight: 700,
              background: 'linear-gradient(135deg, #d4af37, #f5d77e)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              AuraStudio
            </span>
          </Link>

          {/* Desktop links */}
          <nav
            style={{ display: 'flex', alignItems: 'center', gap: 32, marginLeft: 'auto' }}
            aria-label="Main navigation"
          >
            {NAV_LINKS.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                style={({ isActive }) => ({
                  textDecoration: 'none',
                  fontSize: 14,
                  fontWeight: 500,
                  letterSpacing: '0.03em',
                  color: isActive ? '#d4af37' : 'rgba(245,240,232,0.75)',
                  transition: 'color 0.2s',
                  display: window.innerWidth < 768 ? 'none' : 'block',
                })}
                className="nav-desktop-link"
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* CTA buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 24 }}>
            <Link
              to="/login"
              style={{
                display: window.innerWidth < 640 ? 'none' : 'block',
                textDecoration: 'none', fontSize: 14, fontWeight: 500,
                color: 'rgba(245,240,232,0.7)',
                transition: 'color 0.2s',
              }}
            >
              Sign In
            </Link>
            <Link
              to="/contact"
              style={{
                textDecoration: 'none',
                padding: '9px 22px',
                borderRadius: 100,
                border: '1px solid rgba(212,175,55,0.6)',
                color: '#d4af37',
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.04em',
                transition: 'all 0.25s',
                background: 'rgba(212,175,55,0.06)',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget
                el.style.background = 'rgba(212,175,55,0.15)'
                el.style.borderColor = 'rgba(212,175,55,0.9)'
                el.style.boxShadow = '0 0 20px rgba(212,175,55,0.2)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget
                el.style.background = 'rgba(212,175,55,0.06)'
                el.style.borderColor = 'rgba(212,175,55,0.6)'
                el.style.boxShadow = 'none'
              }}
            >
              Book Demo
            </Link>

            {/* Mobile burger */}
            <button
              onClick={() => setOpen(v => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              style={{
                display: 'none',
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#f5f0e8', padding: 4,
              }}
              className="nav-burger"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div style={{
          background: 'rgba(11,9,7,0.97)',
          backdropFilter: 'blur(24px)',
          borderTop: '1px solid rgba(212,175,55,0.1)',
          padding: '20px 24px 28px',
        }}>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {NAV_LINKS.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                style={({ isActive }) => ({
                  textDecoration: 'none', padding: '12px 0',
                  fontSize: 16, fontWeight: 500,
                  color: isActive ? '#d4af37' : 'rgba(245,240,232,0.8)',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                })}
              >
                {label}
              </NavLink>
            ))}
            <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
              <Link
                to="/login"
                style={{
                  flex: 1, textDecoration: 'none', textAlign: 'center',
                  padding: '11px 0', borderRadius: 8,
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: 'rgba(245,240,232,0.8)', fontSize: 14, fontWeight: 500,
                }}
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                style={{
                  flex: 1, textDecoration: 'none', textAlign: 'center',
                  padding: '11px 0', borderRadius: 8,
                  background: 'linear-gradient(135deg, #d4af37, #b87333)',
                  color: '#0b0907', fontSize: 14, fontWeight: 600,
                }}
              >
                Get Started
              </Link>
            </div>
          </nav>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop-link { display: none !important; }
          .nav-burger { display: flex !important; align-items: center; }
        }
        @media (max-width: 640px) {
          a[href="/login"] { display: none !important; }
        }
      `}</style>
    </header>
  )
}

/* ══════════════════════════════════════════════════════
   Footer
══════════════════════════════════════════════════════ */
const FOOTER_LINKS = {
  Product: [
    { label: 'Platform', to: '/platform' },
    { label: 'Treatments Catalog', to: '/treatments' },
    { label: 'Pricing', to: '/signup' },
    { label: 'Status', to: '/status' },
  ],
  Resources: [
    { label: 'API Docs', to: '/docs' },
    { label: 'Integration Guide', to: '/docs' },
    { label: 'Changelog', to: '/docs' },
    { label: 'Blog', to: '/' },
  ],
  Company: [
    { label: 'Contact Us', to: '/contact' },
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms of Service', to: '/terms' },
    { label: 'Book Demo', to: '/contact' },
  ],
}

export function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid rgba(212,175,55,0.1)',
      background: 'rgba(11,9,7,0.8)',
      backdropFilter: 'blur(24px)',
      position: 'relative', zIndex: 10,
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '64px 24px 32px' }}>
        {/* Top row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 48, marginBottom: 56,
        }}>
          {/* Brand col */}
          <div style={{ gridColumn: 'span 1' }}>
            <Link
              to="/"
              style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 16 }}
            >
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: 'linear-gradient(135deg, #d4af37, #b87333)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Sparkles size={16} color="#0b0907" />
              </div>
              <span style={{
                fontFamily: "'Playfair Display', serif", fontSize: 19, fontWeight: 700,
                background: 'linear-gradient(135deg, #d4af37, #f5d77e)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>
                AuraStudio
              </span>
            </Link>
            <p style={{ fontSize: 13, color: 'rgba(245,240,232,0.45)', lineHeight: 1.7, maxWidth: 220 }}>
              The intelligent operating system for premium salon, spa, and wellness brands.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
              {[
                { Icon: Camera, label: 'Instagram' },
                { Icon: AtSign, label: 'Twitter / X' },
                { Icon: Briefcase, label: 'LinkedIn' },
                { Icon: Play, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  style={{
                    width: 34, height: 34, borderRadius: '50%',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', color: 'rgba(245,240,232,0.5)',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget
                    el.style.color = '#d4af37'
                    el.style.borderColor = 'rgba(212,175,55,0.4)'
                    el.style.background = 'rgba(212,175,55,0.08)'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget
                    el.style.color = 'rgba(245,240,232,0.5)'
                    el.style.borderColor = 'rgba(255,255,255,0.08)'
                    el.style.background = 'rgba(255,255,255,0.04)'
                  }}
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h5 style={{
                fontSize: 11, fontWeight: 600, letterSpacing: '0.12em',
                color: 'rgba(212,175,55,0.7)', textTransform: 'uppercase',
                marginBottom: 16, fontFamily: 'Inter, sans-serif',
              }}>
                {section}
              </h5>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      style={{
                        textDecoration: 'none', fontSize: 13.5,
                        color: 'rgba(245,240,232,0.5)',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color = 'rgba(245,240,232,0.9)' }}
                      onMouseLeave={e => { e.currentTarget.style.color = 'rgba(245,240,232,0.5)' }}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          paddingTop: 24,
          display: 'flex', flexWrap: 'wrap', gap: 16,
          alignItems: 'center', justifyContent: 'space-between',
        }}>
          <p style={{ fontSize: 12, color: 'rgba(245,240,232,0.3)' }}>
            © {new Date().getFullYear()} AuraStudio Technologies, Inc. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 24 }}>
            {[
              { Icon: Zap, text: '99.99% Uptime SLA' },
              { Icon: Shield, text: 'SOC 2 Type II' },
              { Icon: Globe, text: 'GDPR Compliant' },
            ].map(({ Icon, text }) => (
              <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Icon size={12} color="rgba(212,175,55,0.6)" />
                <span style={{ fontSize: 11, color: 'rgba(245,240,232,0.3)', letterSpacing: '0.04em' }}>
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ══════════════════════════════════════════════════════
   PageLayout — wraps every page with Nav + Footer + BG
══════════════════════════════════════════════════════ */
export function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', background: '#0b0907', position: 'relative' }}>
      <Background />
      <Nav />
      <main style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </main>
      <Footer />
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   GoldButton / OutlineButton helpers
══════════════════════════════════════════════════════ */
export function GoldButton({
  children, to, onClick, style: extStyle,
}: {
  children: React.ReactNode
  to?: string
  onClick?: () => void
  style?: React.CSSProperties
}) {
  const base: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    padding: '14px 32px', borderRadius: 100,
    background: 'linear-gradient(135deg, #d4af37, #b87333)',
    color: '#0b0907', fontWeight: 700, fontSize: 15,
    letterSpacing: '0.02em', textDecoration: 'none', border: 'none',
    cursor: 'pointer', transition: 'all 0.3s', boxShadow: '0 4px 24px rgba(212,175,55,0.3)',
    ...extStyle,
  }
  if (to) return (
    <Link to={to} style={base}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 32px rgba(212,175,55,0.5)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 24px rgba(212,175,55,0.3)'; e.currentTarget.style.transform = 'none' }}
    >
      {children}
    </Link>
  )
  return (
    <button style={base} onClick={onClick}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 32px rgba(212,175,55,0.5)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 24px rgba(212,175,55,0.3)'; e.currentTarget.style.transform = 'none' }}
    >
      {children}
    </button>
  )
}

export function OutlineButton({
  children, to, style: extStyle,
}: {
  children: React.ReactNode
  to?: string
  style?: React.CSSProperties
}) {
  const base: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    padding: '13px 30px', borderRadius: 100,
    border: '1px solid rgba(245,240,232,0.25)',
    color: 'rgba(245,240,232,0.85)', fontWeight: 500, fontSize: 15,
    textDecoration: 'none', cursor: 'pointer', background: 'transparent',
    transition: 'all 0.25s',
    ...extStyle,
  }
  const enter = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.borderColor = 'rgba(245,240,232,0.5)'
    e.currentTarget.style.color = '#f5f0e8'
  }
  const leave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.borderColor = 'rgba(245,240,232,0.25)'
    e.currentTarget.style.color = 'rgba(245,240,232,0.85)'
  }
  if (to) return (
    <Link to={to} style={base} onMouseEnter={enter} onMouseLeave={leave}>{children}</Link>
  )
  return <button style={base} onMouseEnter={enter} onMouseLeave={leave}>{children}</button>
}
