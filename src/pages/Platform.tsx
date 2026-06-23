import {
  Calendar, Clock, Brain, RefreshCw, Bell, Lock,
  Layers, Cpu, Smartphone, Cloud, Shield, Zap,
  ArrowRight,
} from 'lucide-react'
import { PageLayout, useReveal, GoldButton } from '../shared'

const ENGINE_FEATURES = [
  {
    icon: Calendar,
    title: 'Intelligent Visual Calendar',
    desc: 'Drag-and-drop appointment management with color-coded services, real-time staff availability, and room/equipment allocation. Supports recurring bookings and series.',
    accent: '#d4af37',
  },
  {
    icon: Brain,
    title: 'AI Demand Forecasting',
    desc: 'Machine-learning models trained on your historical booking patterns predict peak demand 8 weeks ahead, enabling proactive staffing and promotion planning.',
    accent: '#e9d5ff',
  },
  {
    icon: RefreshCw,
    title: 'Smart Waitlist & Auto-fill',
    desc: 'Cancellations instantly trigger waitlist matching. Guests are auto-offered the slot via SMS. Industry-leading 73% waitlist conversion rate.',
    accent: '#ccfbf1',
  },
  {
    icon: Clock,
    title: 'Treatment Duration Engine',
    desc: 'Dynamic service duration calculation accounts for stylist skill level, guest history, and treatment complexity. Eliminates buffer waste.',
    accent: '#fed7aa',
  },
  {
    icon: Bell,
    title: 'Multi-Touch Reminder Flows',
    desc: 'Automated reminder sequences — 7 day, 48 hour, 2 hour — via SMS, email, WhatsApp, and push notification. 94% show-up rate achieved.',
    accent: '#fbcfe8',
  },
  {
    icon: Lock,
    title: 'Deposit & Prepayment Protection',
    desc: 'Configurable deposit policies protect against no-shows. Stripe integration with auto-refund on cancellations within your policy window.',
    accent: '#d4af37',
  },
]

const CRM_FEATURES = [
  {
    icon: Layers,
    title: 'Unified Guest Timeline',
    desc: 'Complete chronological view of every interaction — treatments, purchases, notes, complaints, and loyalty points — on a single scrollable timeline.',
  },
  {
    icon: Cpu,
    title: 'AI Rebooking Prediction',
    desc: 'Predictive model identifies guests likely to lapse and triggers personalised retention campaigns 10 days before their typical rebooking window closes.',
  },
  {
    icon: Smartphone,
    title: 'Branded Guest App',
    desc: 'White-label iOS & Android app with self-booking, loyalty wallet, product shop, and real-time treatment tracking.',
  },
  {
    icon: Cloud,
    title: 'Data Import & Migration',
    desc: 'Seamlessly import from Mindbody, Fresha, Vagaro, Phorest, or any CSV source. Zero data loss, verified migration guarantee.',
  },
  {
    icon: Shield,
    title: 'HIPAA & GDPR Compliance',
    desc: 'Medical-grade data protection for aesthetic clinics. Encrypted at rest and in transit. Full audit trail and consent management.',
  },
  {
    icon: Zap,
    title: 'API & Webhook Integration',
    desc: 'REST API with webhooks for real-time event streaming. Pre-built integrations with 40+ tools including Shopify, Klaviyo, HubSpot.',
  },
]

const TECH_STACK = [
  { label: 'Scheduling Core', value: 'Custom constraint-based solver + ML layer' },
  { label: 'Real-time Sync', value: 'WebSockets with 99.99% SLA uptime' },
  { label: 'AI Engine', value: 'Proprietary demand & churn prediction models' },
  { label: 'Database', value: 'Multi-region PostgreSQL with instant failover' },
  { label: 'Security', value: 'SOC 2 Type II, PCI DSS, GDPR, HIPAA ready' },
  { label: 'Mobile SDK', value: 'React Native with offline-first architecture' },
]

export default function Platform() {
  const revealEngine = useReveal()
  const revealCRM    = useReveal()
  const revealTech   = useReveal()

  return (
    <PageLayout>
      {/* Hero */}
      <section style={{ paddingTop: 140, paddingBottom: 80, paddingInline: 24, textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 16px', borderRadius: 100, marginBottom: 28,
            background: 'rgba(212,175,55,0.08)',
            border: '1px solid rgba(212,175,55,0.25)',
          }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#d4af37', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Platform Architecture
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(36px, 5.5vw, 68px)', fontWeight: 700, marginBottom: 24 }}>
            The Scheduling Engine<br />
            <span className="text-gold-grad">Built for Excellence</span>
          </h1>
          <p style={{ fontSize: 18, color: 'rgba(245,240,232,0.6)', maxWidth: 580, margin: '0 auto 44px', lineHeight: 1.75 }}>
            A decade of research distilled into the most sophisticated salon scheduling and CRM architecture ever built.
          </p>
          <GoldButton to="/contact">
            Request Architecture Walkthrough <ArrowRight size={16} />
          </GoldButton>
        </div>
      </section>

      {/* Scheduling Engine */}
      <section style={{ padding: '80px 24px', maxWidth: 1280, margin: '0 auto' }}>
        <div ref={revealEngine} className="reveal-up" style={{ textAlign: 'center', marginBottom: 56 }}>
          <p style={{ fontSize: 12, letterSpacing: '0.12em', color: 'rgba(212,175,55,0.7)', textTransform: 'uppercase', marginBottom: 12 }}>
            Scheduling Engine
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', fontWeight: 700, marginBottom: 12 }}>
            Calendar Intelligence Redefined
          </h2>
          <div className="gold-sep" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {ENGINE_FEATURES.map(({ icon: Icon, title, desc, accent }) => (
            <div key={title} className="glass card-hover" style={{ borderRadius: 18, padding: '28px 26px', position: 'relative', overflow: 'hidden' }}>
              <div style={{
                position: 'absolute', top: -30, right: -30, width: 120, height: 120,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${accent}16 0%, transparent 70%)`,
              }} />
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: `${accent}15`, border: `1px solid ${accent}28`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16,
              }}>
                <Icon size={20} color={accent} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 10, color: '#f5f0e8' }}>{title}</h3>
              <p style={{ fontSize: 13.5, color: 'rgba(245,240,232,0.52)', lineHeight: 1.75 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CRM Architecture */}
      <section style={{ padding: '20px 24px 80px', maxWidth: 1280, margin: '0 auto' }}>
        <div ref={revealCRM} className="reveal-up" style={{ textAlign: 'center', marginBottom: 56 }}>
          <p style={{ fontSize: 12, letterSpacing: '0.12em', color: 'rgba(212,175,55,0.7)', textTransform: 'uppercase', marginBottom: 12 }}>
            CRM Architecture
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 42px)', fontWeight: 700, marginBottom: 12 }}>
            Know Every Guest Intimately
          </h2>
          <div className="gold-sep" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
          {CRM_FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass-md card-hover" style={{ borderRadius: 18, padding: '28px 26px' }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16,
              }}>
                <Icon size={20} color="#d4af37" />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 10, color: '#f5f0e8' }}>{title}</h3>
              <p style={{ fontSize: 13.5, color: 'rgba(245,240,232,0.52)', lineHeight: 1.75 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section style={{ padding: '20px 24px 100px' }}>
        <div ref={revealTech} className="reveal-up" style={{ maxWidth: 780, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 700, marginBottom: 12 }}>
              Enterprise-Grade Infrastructure
            </h2>
            <div className="gold-sep" />
          </div>

          <div className="grad-border-wrap" style={{ borderRadius: 20 }}>
            <div className="glass-md" style={{ borderRadius: 20, padding: '40px 36px' }}>
              {TECH_STACK.map(({ label, value }, i) => (
                <div
                  key={label}
                  style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '18px 0',
                    borderBottom: i < TECH_STACK.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    flexWrap: 'wrap', gap: 8,
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.05em' }}>
                    {label}
                  </span>
                  <span style={{ fontSize: 14, color: '#f5f0e8', fontWeight: 500 }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
