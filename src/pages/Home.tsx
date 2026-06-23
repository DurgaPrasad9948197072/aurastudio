import {
  Calendar, Package, Users, DollarSign, MessageSquare, BarChart3,
  ArrowRight, Play, CheckCircle, Star, ChevronRight,
} from 'lucide-react'
import { PageLayout, useReveal, GoldButton, OutlineButton } from '../shared'

/* ─── Feature Cards Data ─────────────────────────────── */
const FEATURES = [
  {
    icon: Calendar,
    title: 'Smart Visual Scheduler',
    desc: 'Predictive AI scheduling that fills gaps, prevents double-bookings, and auto-assigns optimal staff based on skills and availability.',
    accent: '#d4af37',
    tag: 'Gold',
  },
  {
    icon: Package,
    title: 'Autonomous Stock Reordering',
    desc: 'Real-time inventory intelligence tracks product levels across locations and auto-triggers reorders before you run out.',
    accent: '#e9d5ff',
    tag: 'Lavender',
  },
  {
    icon: Users,
    title: 'Client Profile Mastery & DNA Notes',
    desc: 'Deep guest profiles with treatment history, allergy flags, preference DNA, stylist notes, and predictive rebooking nudges.',
    accent: '#ccfbf1',
    tag: 'Mint',
  },
  {
    icon: DollarSign,
    title: 'Commission & Payroll Engine',
    desc: 'Automated tiered commission calculations, retail bonuses, and payroll-ready exports with tax-aware reporting.',
    accent: '#fed7aa',
    tag: 'Terra',
  },
  {
    icon: MessageSquare,
    title: 'Omnichannel Concierge AI Chat',
    desc: 'AI-powered guest messaging across SMS, WhatsApp, email, and Instagram. Books appointments, answers queries, reschedules 24/7.',
    accent: '#fbcfe8',
    tag: 'Rose',
  },
  {
    icon: BarChart3,
    title: 'Global Franchise HQ Analytics',
    desc: 'Unified analytics command center for multi-location chains. Revenue cohorts, staff performance, and market benchmarks in real time.',
    accent: '#d4af37',
    tag: 'Gold',
  },
]

/* ─── Stats ──────────────────────────────────────────── */
const STATS = [
  { value: '14M+', label: 'Appointments Booked' },
  { value: '42%',  label: 'Reduction in Empty Slots' },
  { value: '$1.2B', label: 'Managed GMV' },
  { value: '98.4%', label: 'Client Satisfaction Score' },
]

/* ─── Testimonials ───────────────────────────────────── */
const TESTIMONIALS = [
  {
    quote: 'AuraStudio transformed our 12-location chain overnight. The AI scheduler alone recovered $180K in annual revenue from previously lost booking slots.',
    name: 'Camille Beaumont',
    title: 'CEO, Lumière Salon Group',
    avatar: 'CB',
  },
  {
    quote: 'The client DNA notes feature is extraordinary. Guests feel remembered the moment they walk in — our NPS jumped from 61 to 89 in one quarter.',
    name: 'Dr. Ria Kapoor',
    title: 'Medical Director, Serene Aesthetics',
    avatar: 'RK',
  },
  {
    quote: 'Finally a platform built for high-end operators. The payroll engine saves our HR team 40 hours every pay period.',
    name: 'Marcus Osei',
    title: 'Operations Lead, The Atelier Spa',
    avatar: 'MO',
  },
]

/* ─── Trusted Logos ──────────────────────────────────── */
const BRANDS = ['Lumière Group', 'BLOOM Wellness', 'Le Sanctuaire', 'Aveda Elite', 'Serene Clinics', 'The Atelier Co.']

/* ══════════════════════════════════════════════════════
   Home Page
══════════════════════════════════════════════════════ */
export default function Home() {
  const revealStats   = useReveal()
  const revealFeature = useReveal()
  const revealTestim  = useReveal()
  const revealCTA     = useReveal()

  return (
    <PageLayout>
      {/* ── Hero ─────────────────────────────────────── */}
      <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        {/* Carousel BG */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <div
            className="slide-1"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560066984-138daaa7ee85?w=1600&q=80')" }}
          />
          <div
            className="slide-2"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1600&q=80')" }}
          />
          <div
            className="slide-3"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1600&q=80')" }}
          />
          {/* Dark overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(11,9,7,0.82) 0%, rgba(11,9,7,0.6) 50%, rgba(11,9,7,0.92) 100%)',
          }} />
        </div>

        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '120px 24px 80px', position: 'relative', zIndex: 2, textAlign: 'center' }}>
          {/* Badge */}
          <div className="anim-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '6px 16px', borderRadius: 100,
              background: 'rgba(212,175,55,0.1)',
              border: '1px solid rgba(212,175,55,0.3)',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#d4af37', display: 'inline-block' }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: '#d4af37', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                The Premium Salon Operating System
              </span>
            </div>
          </div>

          {/* H1 */}
          <h1 className="anim-h1" style={{
            fontSize: 'clamp(42px, 7vw, 86px)',
            fontWeight: 700, marginBottom: 28, maxWidth: 900, margin: '0 auto 28px',
          }}>
            <span className="text-gold-grad">Automate</span> the Art<br />
            of Relaxation
          </h1>

          {/* Subtitle */}
          <p className="anim-sub" style={{
            fontSize: 'clamp(16px, 2.2vw, 20px)',
            color: 'rgba(245,240,232,0.7)',
            maxWidth: 680, margin: '0 auto 44px',
            lineHeight: 1.75, fontWeight: 300,
          }}>
            Scale your high-end salon chain with predictive scheduling, smart inventory, and AI guest experiences that your clients will love — and your team will never want to give up.
          </p>

          {/* CTAs */}
          <div className="anim-cta" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <GoldButton to="/signup">
              Start Free Trial <ArrowRight size={16} />
            </GoldButton>
            <OutlineButton to="/contact">
              <Play size={15} /> Watch Demo
            </OutlineButton>
          </div>

          {/* Social proof pills */}
          <div className="anim-cta" style={{ display: 'flex', gap: 24, justifyContent: 'center', marginTop: 56, flexWrap: 'wrap' }}>
            {[
              '14M+ Appointments',
              'Trusted by 2,400+ Salons',
              '4.9★ on G2',
            ].map(text => (
              <div key={text} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontSize: 13, color: 'rgba(245,240,232,0.55)',
              }}>
                <CheckCircle size={14} color="rgba(212,175,55,0.7)" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trusted By Banner ─────────────────────────── */}
      <section style={{ padding: '32px 24px', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: 11, letterSpacing: '0.12em', color: 'rgba(245,240,232,0.3)', textTransform: 'uppercase', marginBottom: 20 }}>
            Trusted by world-class wellness brands
          </p>
          <div style={{ display: 'flex', gap: 40, justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
            {BRANDS.map(b => (
              <span key={b} style={{
                fontSize: 13, fontWeight: 600, letterSpacing: '0.06em',
                color: 'rgba(245,240,232,0.22)',
                fontFamily: "'Playfair Display', serif",
              }}>
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Feature Grid ─────────────────────────────── */}
      <section style={{ padding: '100px 24px', maxWidth: 1280, margin: '0 auto' }}>
        <div ref={revealFeature} className="reveal-up" style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{ fontSize: 12, letterSpacing: '0.14em', color: 'rgba(212,175,55,0.7)', textTransform: 'uppercase', marginBottom: 14 }}>
            Platform Capabilities
          </p>
          <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 52px)', fontWeight: 700, marginBottom: 16 }}>
            Every Tool Your Salon Needs
          </h2>
          <div className="gold-sep" style={{ marginBottom: 20 }} />
          <p style={{ fontSize: 17, color: 'rgba(245,240,232,0.55)', maxWidth: 560, margin: '0 auto' }}>
            One unified platform. Zero compromises. Built exclusively for luxury operators.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 24,
        }}>
          {FEATURES.map(({ icon: Icon, title, desc, accent }) => (
            <div
              key={title}
              className="glass-md card-hover"
              style={{
                borderRadius: 20, padding: '36px 32px',
                position: 'relative', overflow: 'hidden',
              }}
            >
              {/* Accent glow */}
              <div style={{
                position: 'absolute', top: 0, right: 0,
                width: 160, height: 160, borderRadius: '50%',
                background: `radial-gradient(circle, ${accent}14 0%, transparent 70%)`,
                transform: 'translate(40px, -40px)',
                pointerEvents: 'none',
              }} />

              <div style={{
                width: 48, height: 48, borderRadius: 14,
                background: `${accent}18`,
                border: `1px solid ${accent}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 20,
              }}>
                <Icon size={22} color={accent} />
              </div>

              <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12, color: '#f5f0e8' }}>
                {title}
              </h3>
              <p style={{ fontSize: 14, color: 'rgba(245,240,232,0.55)', lineHeight: 1.75 }}>
                {desc}
              </p>

              <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 13, color: accent, fontWeight: 500 }}>Learn more</span>
                <ChevronRight size={14} color={accent} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Stats — Gold Border Wrap ──────────────────── */}
      <section style={{ padding: '20px 24px 100px' }}>
        <div ref={revealStats} className="reveal-up" style={{ maxWidth: 900, margin: '0 auto' }}>
          <div className="grad-border-wrap" style={{ borderRadius: 24 }}>
            <div className="glass-md" style={{ borderRadius: 24, padding: '56px 48px' }}>
              <p style={{ textAlign: 'center', fontSize: 12, letterSpacing: '0.14em', color: 'rgba(212,175,55,0.6)', textTransform: 'uppercase', marginBottom: 48 }}>
                Platform Scale
              </p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                gap: 40,
              }}>
                {STATS.map(({ value, label }) => (
                  <div key={label} style={{ textAlign: 'center' }}>
                    <div className="text-gold-grad" style={{ fontSize: 'clamp(36px, 4.5vw, 52px)', fontWeight: 700, fontFamily: "'Playfair Display', serif", marginBottom: 8 }}>
                      {value}
                    </div>
                    <p style={{ fontSize: 13, color: 'rgba(245,240,232,0.45)', letterSpacing: '0.04em' }}>
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────── */}
      <section style={{ padding: '20px 24px 100px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div ref={revealTestim} className="reveal-up" style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, marginBottom: 12 }}>
              Loved by Salon Leaders
            </h2>
            <div className="gold-sep" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {TESTIMONIALS.map(({ quote, name, title, avatar }) => (
              <div
                key={name}
                className="glass card-hover"
                style={{ borderRadius: 20, padding: '32px 28px' }}
              >
                <div style={{ display: 'flex', gap: 4, marginBottom: 20 }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="#d4af37" color="#d4af37" />
                  ))}
                </div>
                <p style={{ fontSize: 14.5, color: 'rgba(245,240,232,0.72)', lineHeight: 1.8, marginBottom: 28, fontStyle: 'italic' }}>
                  "{quote}"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #d4af37, #b87333)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 700, color: '#0b0907',
                  }}>
                    {avatar}
                  </div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#f5f0e8' }}>{name}</p>
                    <p style={{ fontSize: 12, color: 'rgba(245,240,232,0.4)' }}>{title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────── */}
      <section style={{ padding: '20px 24px 120px' }}>
        <div ref={revealCTA} className="reveal-up" style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(32px, 4.5vw, 52px)', fontWeight: 700, marginBottom: 20 }}>
            Ready to Elevate Your<br />
            <span className="text-gold-grad">Salon Experience?</span>
          </h2>
          <p style={{ fontSize: 17, color: 'rgba(245,240,232,0.55)', marginBottom: 40, lineHeight: 1.7 }}>
            Join 2,400+ luxury brands that trust AuraStudio to power their operations.
            Start your 30-day free trial today — no card required.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <GoldButton to="/signup">
              Start Free Trial <ArrowRight size={16} />
            </GoldButton>
            <OutlineButton to="/contact">Schedule a Demo</OutlineButton>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
