import { CheckCircle, AlertCircle, Clock, RefreshCw } from 'lucide-react'
import { PageLayout, useReveal } from '../shared'

const SERVICES = [
  { name: 'Booking API',             status: 'operational',  uptime: '99.99%' },
  { name: 'CRM & Guest Profiles',    status: 'operational',  uptime: '100%' },
  { name: 'Payment Processing',      status: 'operational',  uptime: '99.97%' },
  { name: 'AI Scheduling Engine',    status: 'operational',  uptime: '99.95%' },
  { name: 'SMS & Email Reminders',   status: 'degraded',     uptime: '98.12%' },
  { name: 'Inventory Management',    status: 'operational',  uptime: '100%' },
  { name: 'Analytics Dashboard',     status: 'operational',  uptime: '99.99%' },
  { name: 'POS Terminal Sync',       status: 'operational',  uptime: '99.93%' },
  { name: 'White-label Mobile App',  status: 'operational',  uptime: '99.98%' },
  { name: 'Webhook Delivery',        status: 'operational',  uptime: '99.96%' },
]

const INCIDENTS = [
  {
    date: 'Jun 20, 2026',
    title: 'SMS Gateway Partial Outage',
    status: 'Monitoring',
    body: 'Our SMS provider experienced upstream routing issues affecting approximately 12% of reminder messages. Email fallback was automatically engaged. Engineers are monitoring the resolution.',
  },
  {
    date: 'Jun 14, 2026',
    title: 'Analytics Dashboard Latency',
    status: 'Resolved',
    body: 'Elevated query latency on the analytics dashboard between 14:20–15:47 UTC due to an unexpected index rebuild. No data loss. P99 latency returned to baseline at 15:47 UTC.',
  },
]

const STATUS_CONFIG = {
  operational: { color: '#4ade80', bg: 'rgba(74,222,128,0.12)', label: 'Operational', Icon: CheckCircle },
  degraded:    { color: '#fbbf24', bg: 'rgba(251,191,36,0.12)',  label: 'Degraded',    Icon: AlertCircle },
  outage:      { color: '#f87171', bg: 'rgba(248,113,113,0.12)', label: 'Outage',      Icon: AlertCircle },
}

export default function Status() {
  const revealServices  = useReveal()
  const revealIncidents = useReveal()

  const allOperational = SERVICES.every(s => s.status === 'operational')

  return (
    <PageLayout>
      <section style={{ paddingTop: 140, paddingBottom: 60, paddingInline: 24, textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            padding: '10px 20px', borderRadius: 100, marginBottom: 28,
            background: allOperational ? 'rgba(74,222,128,0.1)' : 'rgba(251,191,36,0.1)',
            border: `1px solid ${allOperational ? 'rgba(74,222,128,0.3)' : 'rgba(251,191,36,0.3)'}`,
          }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              background: allOperational ? '#4ade80' : '#fbbf24',
              boxShadow: `0 0 8px ${allOperational ? '#4ade80' : '#fbbf24'}`,
              animation: 'pulse 2s ease infinite',
            }} />
            <span style={{
              fontSize: 14, fontWeight: 600,
              color: allOperational ? '#4ade80' : '#fbbf24',
            }}>
              {allOperational ? 'All Systems Operational' : 'Partial Service Degradation'}
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(32px, 4.5vw, 56px)', fontWeight: 700, marginBottom: 16 }}>
            Platform Status
          </h1>
          <p style={{ fontSize: 16, color: 'rgba(245,240,232,0.5)', lineHeight: 1.75 }}>
            Real-time status for all AuraStudio services. Last updated: {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} UTC
          </p>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: '40px 24px', maxWidth: 860, margin: '0 auto', width: '100%' }}>
        <div ref={revealServices} className="reveal-up">
          <div className="glass-md" style={{ borderRadius: 20, overflow: 'hidden' }}>
            <div style={{ padding: '20px 28px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, fontFamily: 'Inter, sans-serif' }}>Service Health</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(245,240,232,0.35)', fontSize: 12 }}>
                <RefreshCw size={12} />
                Auto-refreshes every 60s
              </div>
            </div>
            {SERVICES.map(({ name, status, uptime }, i) => {
              const cfg = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG]
              const Icon = cfg.Icon
              return (
                <div
                  key={name}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '16px 28px',
                    borderBottom: i < SERVICES.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                    flexWrap: 'wrap', gap: 12,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Icon size={16} color={cfg.color} />
                    <span style={{ fontSize: 15, color: '#f5f0e8' }}>{name}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                    <span style={{ fontSize: 12, color: 'rgba(245,240,232,0.4)' }}>
                      <Clock size={11} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                      {uptime} uptime
                    </span>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: 6,
                      padding: '4px 12px', borderRadius: 100,
                      background: cfg.bg, border: `1px solid ${cfg.color}40`,
                    }}>
                      <div style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.color }} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: cfg.color }}>{cfg.label}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 30-day uptime bar chart */}
      <section style={{ padding: '20px 24px', maxWidth: 860, margin: '0 auto', width: '100%' }}>
        <div className="glass" style={{ borderRadius: 16, padding: '24px 28px' }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'rgba(245,240,232,0.5)', marginBottom: 16 }}>
            30-Day Uptime — Booking API
          </p>
          <div style={{ display: 'flex', gap: 3, alignItems: 'flex-end', height: 48 }}>
            {Array.from({ length: 30 }).map((_, i) => {
              const height = i === 19 ? 30 : 48
              const color = i === 19 ? '#fbbf24' : '#d4af37'
              return (
                <div
                  key={i}
                  title={`Day ${i + 1}`}
                  style={{
                    flex: 1, height, borderRadius: 3,
                    background: color,
                    opacity: 0.7 + Math.random() * 0.3,
                    transition: 'opacity 0.2s',
                    cursor: 'pointer',
                  }}
                />
              )
            })}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
            <span style={{ fontSize: 11, color: 'rgba(245,240,232,0.3)' }}>30 days ago</span>
            <span style={{ fontSize: 11, color: 'rgba(245,240,232,0.3)' }}>Today</span>
          </div>
        </div>
      </section>

      {/* Incidents */}
      <section style={{ padding: '40px 24px 100px', maxWidth: 860, margin: '0 auto', width: '100%' }}>
        <div ref={revealIncidents} className="reveal-up">
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 24 }}>Recent Incidents</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {INCIDENTS.map(({ date, title, status, body }) => (
              <div key={title} className="glass" style={{ borderRadius: 16, padding: '24px 28px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 10 }}>
                  <div>
                    <p style={{ fontSize: 11, color: 'rgba(245,240,232,0.35)', marginBottom: 4 }}>{date}</p>
                    <h3 style={{ fontSize: 16, fontWeight: 600, color: '#f5f0e8', fontFamily: 'Inter, sans-serif' }}>{title}</h3>
                  </div>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center',
                    padding: '4px 12px', borderRadius: 100, fontSize: 12, fontWeight: 600, height: 'fit-content',
                    background: status === 'Resolved' ? 'rgba(74,222,128,0.1)' : 'rgba(251,191,36,0.1)',
                    color: status === 'Resolved' ? '#4ade80' : '#fbbf24',
                    border: `1px solid ${status === 'Resolved' ? 'rgba(74,222,128,0.3)' : 'rgba(251,191,36,0.3)'}`,
                  }}>
                    {status}
                  </span>
                </div>
                <p style={{ fontSize: 14, color: 'rgba(245,240,232,0.52)', lineHeight: 1.75 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </PageLayout>
  )
}
