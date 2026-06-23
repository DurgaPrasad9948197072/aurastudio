import { useState } from 'react'
import {
  Terminal, Webhook, CreditCard, Printer, Wifi,
  Code2, Copy, CheckCheck, Key,
} from 'lucide-react'
import { PageLayout, useReveal } from '../shared'

const SECTIONS = [
  { id: 'overview',     label: 'Overview' },
  { id: 'auth',         label: 'Authentication' },
  { id: 'endpoints',    label: 'Endpoints' },
  { id: 'webhooks',     label: 'Webhooks' },
  { id: 'pos',          label: 'POS Terminals' },
  { id: 'payments',     label: 'Payments' },
  { id: 'sdks',         label: 'SDKs & Libraries' },
]

const POS_TERMINALS = [
  {
    icon: Printer,
    name: 'Sunmi V2 Pro',
    desc: 'Android-based receipt printer with integrated card reader. Plug-and-play via USB or network.',
    status: 'Certified',
  },
  {
    icon: CreditCard,
    name: 'Stripe Terminal S700',
    desc: 'Smart countertop reader with on-device tip adjustment and digital receipts.',
    status: 'Certified',
  },
  {
    icon: Wifi,
    name: 'Square Terminal',
    desc: 'All-in-one portable payment device. Ideal for mobile therapists and pop-up events.',
    status: 'Beta',
  },
  {
    icon: Printer,
    name: 'Star Micronics mC-Print3',
    desc: 'Cloud-connected receipt printer with Bluetooth, USB, and Ethernet connectivity.',
    status: 'Certified',
  },
]

const CODE_SAMPLES: Record<string, string> = {
  auth: `// Authenticate with AuraStudio API
const response = await fetch('https://api.aurastudio.io/v1/auth/token', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    client_id: 'your_client_id',
    client_secret: 'your_client_secret',
    grant_type: 'client_credentials',
  }),
})

const { access_token, expires_in } = await response.json()
// Token expires in 3600 seconds`,

  booking: `// Create a new appointment booking
const booking = await aura.appointments.create({
  guest_id: 'guest_abc123',
  service_id: 'svc_balayage_luxury',
  staff_id: 'staff_camille_02',
  location_id: 'loc_mayfair',
  starts_at: '2025-11-14T10:00:00Z',
  duration_minutes: 180,
  deposit_amount: 5000,   // in cents
  notes: 'Guest prefers warm tones. Allergy: PPD.',
})

console.log(booking.confirmation_code) // AURA-8847X`,

  webhook: `// Webhook payload for appointment.completed
{
  "event": "appointment.completed",
  "timestamp": "2025-11-14T12:47:22Z",
  "data": {
    "appointment_id": "apt_88adf92",
    "guest_id": "guest_abc123",
    "staff_id": "staff_camille_02",
    "services": ["svc_balayage_luxury"],
    "total_amount": 32000,
    "tip_amount": 5000,
    "products_sold": [],
    "loyalty_points_earned": 320
  },
  "signature": "sha256=e4d9b1a2..."
}`,
}

function CodeBlock({ code, lang = 'js' }: { code: string; lang?: string }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden' }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '10px 16px',
        background: 'rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <span style={{ fontSize: 12, color: 'rgba(245,240,232,0.35)', fontFamily: 'monospace' }}>{lang}</span>
        <button
          onClick={copy}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'rgba(245,240,232,0.45)', fontSize: 12, fontFamily: 'Inter, sans-serif',
            transition: 'color 0.2s',
          }}
          aria-label="Copy code"
        >
          {copied ? <CheckCheck size={13} color="#d4af37" /> : <Copy size={13} />}
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre style={{
        margin: 0, padding: '20px 20px',
        background: 'rgba(0,0,0,0.4)',
        overflow: 'auto',
        fontSize: 13.5, lineHeight: 1.75,
        color: '#e2d9c9',
        fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
      }}>
        <code>{code}</code>
      </pre>
    </div>
  )
}

export default function Docs() {
  const [activeSection, setActiveSection] = useState('overview')
  const revealPOS = useReveal()

  return (
    <PageLayout>
      <div style={{ paddingTop: 88, display: 'flex', minHeight: 'calc(100vh - 88px)' }}>
        {/* Sidebar */}
        <aside style={{
          width: 240, flexShrink: 0, padding: '40px 24px',
          borderRight: '1px solid rgba(255,255,255,0.06)',
          position: 'sticky', top: 88, alignSelf: 'flex-start',
          maxHeight: 'calc(100vh - 88px)', overflowY: 'auto',
          display: 'flex', flexDirection: 'column', gap: 4,
        }}>
          <p style={{ fontSize: 10, letterSpacing: '0.14em', color: 'rgba(212,175,55,0.5)', textTransform: 'uppercase', marginBottom: 16, fontWeight: 600 }}>
            API Reference
          </p>
          {SECTIONS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id)}
              style={{
                textAlign: 'left', padding: '9px 14px', borderRadius: 8,
                background: activeSection === id ? 'rgba(212,175,55,0.1)' : 'transparent',
                border: activeSection === id ? '1px solid rgba(212,175,55,0.25)' : '1px solid transparent',
                color: activeSection === id ? '#d4af37' : 'rgba(245,240,232,0.5)',
                fontSize: 14, cursor: 'pointer', transition: 'all 0.2s',
                fontFamily: 'Inter, sans-serif', fontWeight: activeSection === id ? 600 : 400,
              }}
              onMouseEnter={e => { if (activeSection !== id) e.currentTarget.style.color = 'rgba(245,240,232,0.8)' }}
              onMouseLeave={e => { if (activeSection !== id) e.currentTarget.style.color = 'rgba(245,240,232,0.5)' }}
            >
              {label}
            </button>
          ))}
        </aside>

        {/* Content */}
        <div style={{ flex: 1, padding: '40px 48px', maxWidth: 880 }}>
          {/* Overview */}
          {activeSection === 'overview' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <Terminal size={24} color="#d4af37" />
                <h1 style={{ fontSize: 36, fontWeight: 700 }}>API Overview</h1>
              </div>
              <p style={{ fontSize: 16, color: 'rgba(245,240,232,0.65)', lineHeight: 1.8, marginBottom: 32 }}>
                The AuraStudio REST API gives you programmatic access to every feature of the platform — bookings, guests, inventory, staff, payments, and analytics. All endpoints return JSON and use industry-standard OAuth 2.0 authentication.
              </p>

              <div className="glass-md" style={{ borderRadius: 16, padding: '24px 28px', marginBottom: 28 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                  <Key size={16} color="#d4af37" />
                  <h3 style={{ fontSize: 16, fontWeight: 600 }}>Base URL</h3>
                </div>
                <code style={{
                  display: 'block', padding: '10px 16px', borderRadius: 8,
                  background: 'rgba(0,0,0,0.4)', color: '#d4af37',
                  fontFamily: 'monospace', fontSize: 15,
                }}>
                  https://api.aurastudio.io/v1
                </code>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                {[
                  { label: 'Rate Limit', value: '1,000 req / min' },
                  { label: 'Response Format', value: 'JSON (UTF-8)' },
                  { label: 'Auth Protocol', value: 'OAuth 2.0 Bearer' },
                  { label: 'Versioning', value: 'URL path (/v1, /v2)' },
                ].map(({ label, value }) => (
                  <div key={label} className="glass" style={{ borderRadius: 12, padding: '18px 20px' }}>
                    <p style={{ fontSize: 11, color: 'rgba(212,175,55,0.6)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>{label}</p>
                    <p style={{ fontSize: 15, fontWeight: 600, color: '#f5f0e8' }}>{value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Auth */}
          {activeSection === 'auth' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <Key size={24} color="#d4af37" />
                <h1 style={{ fontSize: 36, fontWeight: 700 }}>Authentication</h1>
              </div>
              <p style={{ fontSize: 16, color: 'rgba(245,240,232,0.65)', lineHeight: 1.8, marginBottom: 32 }}>
                All API requests must be authenticated using OAuth 2.0 client credentials flow. Obtain an access token by posting your credentials to the token endpoint.
              </p>
              <CodeBlock code={CODE_SAMPLES.auth} lang="javascript" />
            </div>
          )}

          {/* Endpoints */}
          {activeSection === 'endpoints' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <Code2 size={24} color="#d4af37" />
                <h1 style={{ fontSize: 36, fontWeight: 700 }}>Endpoints</h1>
              </div>
              <p style={{ fontSize: 16, color: 'rgba(245,240,232,0.65)', lineHeight: 1.8, marginBottom: 32 }}>
                Create and manage appointments programmatically. Ideal for custom booking widgets, mobile apps, and third-party integrations.
              </p>
              <CodeBlock code={CODE_SAMPLES.booking} lang="javascript" />

              <div style={{ marginTop: 40 }}>
                {[
                  ['GET',    '/appointments',         'List appointments'],
                  ['POST',   '/appointments',         'Create appointment'],
                  ['PATCH',  '/appointments/:id',     'Update appointment'],
                  ['DELETE', '/appointments/:id',     'Cancel appointment'],
                  ['GET',    '/guests',               'List guest profiles'],
                  ['GET',    '/guests/:id/timeline',  'Full guest timeline'],
                  ['GET',    '/inventory',            'Current stock levels'],
                  ['POST',   '/inventory/reorder',    'Trigger reorder'],
                  ['GET',    '/analytics/revenue',    'Revenue report'],
                ].map(([method, path, label]) => (
                  <div key={path} style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)',
                  }}>
                    <span style={{
                      fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 5,
                      fontFamily: 'monospace', minWidth: 56, textAlign: 'center',
                      background: method === 'GET' ? 'rgba(204,251,241,0.15)' : method === 'POST' ? 'rgba(212,175,55,0.15)' : method === 'PATCH' ? 'rgba(233,213,255,0.15)' : 'rgba(251,207,232,0.15)',
                      color: method === 'GET' ? '#ccfbf1' : method === 'POST' ? '#d4af37' : method === 'PATCH' ? '#e9d5ff' : '#fbcfe8',
                    }}>
                      {method}
                    </span>
                    <code style={{ fontSize: 14, color: '#e2d9c9', flex: 1, fontFamily: 'monospace' }}>{path}</code>
                    <span style={{ fontSize: 13, color: 'rgba(245,240,232,0.4)' }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Webhooks */}
          {activeSection === 'webhooks' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <Webhook size={24} color="#d4af37" />
                <h1 style={{ fontSize: 36, fontWeight: 700 }}>Webhooks</h1>
              </div>
              <p style={{ fontSize: 16, color: 'rgba(245,240,232,0.65)', lineHeight: 1.8, marginBottom: 32 }}>
                Subscribe to real-time events from your AuraStudio workspace. Configure endpoint URLs in your dashboard and we'll POST signed payloads for every event.
              </p>
              <CodeBlock code={CODE_SAMPLES.webhook} lang="json" />
              <div className="glass" style={{ borderRadius: 14, padding: '20px 24px', marginTop: 28 }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#d4af37', marginBottom: 10 }}>Available Events</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {['appointment.created', 'appointment.completed', 'appointment.cancelled', 'guest.created', 'payment.succeeded', 'inventory.low_stock', 'review.received'].map(e => (
                    <code key={e} style={{ fontSize: 12, padding: '4px 10px', borderRadius: 6, background: 'rgba(212,175,55,0.1)', color: '#d4af37', fontFamily: 'monospace' }}>
                      {e}
                    </code>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* POS */}
          {activeSection === 'pos' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <CreditCard size={24} color="#d4af37" />
                <h1 style={{ fontSize: 36, fontWeight: 700 }}>POS Terminal Integration</h1>
              </div>
              <p style={{ fontSize: 16, color: 'rgba(245,240,232,0.65)', lineHeight: 1.8, marginBottom: 40 }}>
                AuraStudio integrates natively with premium point-of-sale hardware. All transactions sync in real time with your dashboard, commission engine, and inventory system.
              </p>
              <div ref={revealPOS} className="reveal-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
                {POS_TERMINALS.map(({ icon: Icon, name, desc, status }) => (
                  <div key={name} className="glass-md card-hover" style={{ borderRadius: 16, padding: '24px 22px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: 12,
                        background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Icon size={20} color="#d4af37" />
                      </div>
                      <span style={{
                        fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 100,
                        background: status === 'Certified' ? 'rgba(204,251,241,0.15)' : 'rgba(254,215,170,0.15)',
                        color: status === 'Certified' ? '#ccfbf1' : '#fed7aa',
                        border: `1px solid ${status === 'Certified' ? 'rgba(204,251,241,0.3)' : 'rgba(254,215,170,0.3)'}`,
                      }}>
                        {status}
                      </span>
                    </div>
                    <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#f5f0e8' }}>{name}</h3>
                    <p style={{ fontSize: 13, color: 'rgba(245,240,232,0.5)', lineHeight: 1.7 }}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Payments */}
          {activeSection === 'payments' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <CreditCard size={24} color="#d4af37" />
                <h1 style={{ fontSize: 36, fontWeight: 700 }}>Payments</h1>
              </div>
              <p style={{ fontSize: 16, color: 'rgba(245,240,232,0.65)', lineHeight: 1.8, marginBottom: 32 }}>
                AuraStudio uses Stripe as its primary payment processor with support for card, Apple Pay, Google Pay, ACH, SEPA, and 40+ global payment methods.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                {['Card (Visa, Mastercard, Amex)', 'Apple Pay & Google Pay', 'ACH Bank Transfer', 'SEPA Direct Debit', 'Link by Stripe', 'Gift Cards & Vouchers'].map(method => (
                  <div key={method} className="glass" style={{ borderRadius: 12, padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#d4af37', flexShrink: 0 }} />
                    <span style={{ fontSize: 13.5, color: 'rgba(245,240,232,0.72)' }}>{method}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SDKs */}
          {activeSection === 'sdks' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <Code2 size={24} color="#d4af37" />
                <h1 style={{ fontSize: 36, fontWeight: 700 }}>SDKs & Libraries</h1>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
                {[
                  { lang: 'Node.js', install: 'npm install @aurastudio/sdk', status: 'Stable' },
                  { lang: 'Python', install: 'pip install aurastudio', status: 'Stable' },
                  { lang: 'Ruby', install: 'gem install aurastudio', status: 'Stable' },
                  { lang: 'PHP', install: 'composer require aurastudio/sdk', status: 'Beta' },
                  { lang: 'Go', install: 'go get github.com/aurastudio/go-sdk', status: 'Beta' },
                  { lang: 'Swift', install: 'Package.swift', status: 'Beta' },
                ].map(({ lang, install, status }) => (
                  <div key={lang} className="glass card-hover" style={{ borderRadius: 16, padding: '22px 20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                      <h3 style={{ fontSize: 16, fontWeight: 600, color: '#f5f0e8' }}>{lang}</h3>
                      <span style={{ fontSize: 11, color: status === 'Stable' ? '#ccfbf1' : '#fed7aa', fontWeight: 600 }}>{status}</span>
                    </div>
                    <code style={{ fontSize: 12.5, color: 'rgba(212,175,55,0.8)', fontFamily: 'monospace' }}>{install}</code>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  )
}
