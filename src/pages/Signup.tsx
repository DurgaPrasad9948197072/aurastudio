import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle, Sparkles, ArrowRight, ArrowLeft,
  Building2, Crown, Globe,
} from 'lucide-react'
import { Background, Nav } from '../shared'

const PLANS = [
  {
    id: 'boutique',
    icon: Building2,
    name: 'Boutique',
    price: '$89',
    period: '/mo',
    tagline: 'Perfect for single-location salons',
    accent: '#d4af37',
    features: [
      'Up to 8 staff members',
      'Smart Visual Scheduler',
      'Client CRM (unlimited guests)',
      'Basic inventory tracking',
      'Online booking widget',
      'Email & SMS reminders',
    ],
  },
  {
    id: 'atelier',
    icon: Crown,
    name: 'Atelier',
    price: '$249',
    period: '/mo',
    tagline: 'For multi-location salon groups',
    accent: '#e9d5ff',
    highlight: true,
    features: [
      'Up to 5 locations',
      'Up to 40 staff members',
      'AI Demand Forecasting',
      'Commission & Payroll Engine',
      'Omnichannel Concierge AI',
      'Advanced analytics dashboard',
      'POS hardware integration',
      'Priority support',
    ],
  },
  {
    id: 'maison',
    icon: Globe,
    name: 'Maison Enterprise',
    price: 'Custom',
    period: '',
    tagline: 'For global franchise networks',
    accent: '#fed7aa',
    features: [
      'Unlimited locations',
      'Unlimited staff',
      'Franchise HQ Analytics',
      'Dedicated success manager',
      'Custom integrations & API',
      'White-label mobile app',
      'SLA 99.99% guarantee',
      'On-site onboarding',
    ],
  },
]

export default function Signup() {
  const [step, setStep] = useState(1)
  const [selectedPlan, setSelectedPlan] = useState('atelier')
  const [form, setForm] = useState({
    studioName: '', email: '', password: '', phone: '', website: '',
  })
  const [launched, setLaunched] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault()
    setStep(2)
  }

  const handleStep2 = () => {
    setStep(3)
  }

  const handleLaunch = () => {
    setLaunched(true)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0b0907', position: 'relative' }}>
      <Background />
      <Nav />

      <div style={{ paddingTop: 120, paddingBottom: 80, paddingInline: 24, position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>

          {/* Step Indicator */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginBottom: 56 }}>
            {[
              { num: 1, label: 'Studio Credentials' },
              { num: 2, label: 'Choose Your Tier' },
              { num: 3, label: 'Launch Setup' },
            ].map(({ num, label }, i) => (
              <div key={num} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: '50%',
                    background: step >= num
                      ? 'linear-gradient(135deg, #d4af37, #b87333)'
                      : 'rgba(255,255,255,0.06)',
                    border: step === num ? 'none' : '1px solid rgba(255,255,255,0.12)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14, fontWeight: 700,
                    color: step >= num ? '#0b0907' : 'rgba(245,240,232,0.3)',
                    transition: 'all 0.4s',
                  }}>
                    {step > num ? <CheckCircle size={18} color="#0b0907" /> : num}
                  </div>
                  <span style={{ fontSize: 12, color: step >= num ? '#d4af37' : 'rgba(245,240,232,0.3)', fontWeight: step === num ? 600 : 400, whiteSpace: 'nowrap' }}>
                    {label}
                  </span>
                </div>
                {i < 2 && (
                  <div style={{
                    width: 80, height: 1,
                    background: step > num ? 'rgba(212,175,55,0.5)' : 'rgba(255,255,255,0.08)',
                    margin: '-20px 12px 0',
                    transition: 'background 0.4s',
                  }} />
                )}
              </div>
            ))}
          </div>

          {/* ─── Step 1: Credentials ─── */}
          {step === 1 && (
            <div style={{ maxWidth: 540, margin: '0 auto' }}>
              <div className="glass-md" style={{ borderRadius: 24, padding: '44px 40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: '50%',
                    background: 'linear-gradient(135deg, #d4af37, #b87333)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Sparkles size={17} color="#0b0907" />
                  </div>
                  <h1 style={{ fontSize: 26, fontWeight: 700 }}>Create Your Studio</h1>
                </div>
                <p style={{ fontSize: 14, color: 'rgba(245,240,232,0.45)', marginBottom: 36, paddingLeft: 48 }}>
                  Start your 30-day free trial. No card required.
                </p>

                <form onSubmit={handleStep1} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div>
                    <label htmlFor="studioName" style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
                      Studio / Brand Name *
                    </label>
                    <input id="studioName" name="studioName" required value={form.studioName} onChange={handleChange} placeholder="Lumière Salon" className="luxury-input" />
                  </div>
                  <div>
                    <label htmlFor="email" style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
                      Work Email *
                    </label>
                    <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@salon.com" className="luxury-input" />
                  </div>
                  <div>
                    <label htmlFor="password" style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
                      Password *
                    </label>
                    <input id="password" name="password" type="password" required value={form.password} onChange={handleChange} placeholder="Min. 8 characters" className="luxury-input" />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div>
                      <label htmlFor="phone" style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
                        Phone
                      </label>
                      <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+1 555 000" className="luxury-input" />
                    </div>
                    <div>
                      <label htmlFor="website" style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
                        Website
                      </label>
                      <input id="website" name="website" type="url" value={form.website} onChange={handleChange} placeholder="https://" className="luxury-input" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                      marginTop: 8, padding: '14px 0', borderRadius: 100,
                      background: 'linear-gradient(135deg, #d4af37, #b87333)',
                      color: '#0b0907', fontWeight: 700, fontSize: 15,
                      border: 'none', cursor: 'pointer',
                      transition: 'all 0.3s', boxShadow: '0 4px 24px rgba(212,175,55,0.3)',
                      fontFamily: 'Inter, sans-serif',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 32px rgba(212,175,55,0.5)' }}
                    onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 24px rgba(212,175,55,0.3)' }}
                  >
                    Continue <ArrowRight size={16} />
                  </button>

                  <p style={{ textAlign: 'center', fontSize: 13, color: 'rgba(245,240,232,0.35)' }}>
                    Already have an account?{' '}
                    <Link to="/login" style={{ color: '#d4af37', textDecoration: 'none', fontWeight: 500 }}>Sign in</Link>
                  </p>
                </form>
              </div>
            </div>
          )}

          {/* ─── Step 2: Plan Selection ─── */}
          {step === 2 && (
            <div>
              <h2 style={{ textAlign: 'center', fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 700, marginBottom: 12 }}>
                Choose Your Plan
              </h2>
              <p style={{ textAlign: 'center', fontSize: 15, color: 'rgba(245,240,232,0.5)', marginBottom: 48 }}>
                All plans include a 30-day free trial. Cancel anytime.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, marginBottom: 40 }}>
                {PLANS.map(({ id, icon: Icon, name, price, period, tagline, accent, highlight, features }) => (
                  <div
                    key={id}
                    onClick={() => setSelectedPlan(id)}
                    className="card-hover"
                    style={{
                      borderRadius: 22, padding: '32px 28px', cursor: 'pointer',
                      background: selectedPlan === id ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)',
                      border: selectedPlan === id ? `1px solid ${accent}60` : '1px solid rgba(255,255,255,0.08)',
                      position: 'relative', overflow: 'hidden',
                      transition: 'all 0.3s',
                      boxShadow: selectedPlan === id ? `0 0 30px ${accent}15` : 'none',
                    }}
                  >
                    {highlight && (
                      <div style={{
                        position: 'absolute', top: 16, right: 16,
                        padding: '3px 12px', borderRadius: 100,
                        background: 'rgba(212,175,55,0.2)', border: '1px solid rgba(212,175,55,0.4)',
                        fontSize: 11, fontWeight: 600, color: '#d4af37',
                      }}>
                        Most Popular
                      </div>
                    )}
                    <Icon size={24} color={accent} style={{ marginBottom: 16 }} />
                    <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>{name}</h3>
                    <p style={{ fontSize: 13, color: 'rgba(245,240,232,0.4)', marginBottom: 16 }}>{tagline}</p>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 24 }}>
                      <span className="text-gold-grad" style={{ fontSize: 36, fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>{price}</span>
                      {period && <span style={{ fontSize: 14, color: 'rgba(245,240,232,0.4)' }}>{period}</span>}
                    </div>
                    <div className="gold-sep" style={{ marginLeft: 0, marginBottom: 24 }} />
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {features.map(f => (
                        <li key={f} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                          <CheckCircle size={14} color={accent} style={{ flexShrink: 0, marginTop: 2 }} />
                          <span style={{ fontSize: 13.5, color: 'rgba(245,240,232,0.65)', lineHeight: 1.5 }}>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
                <button
                  onClick={() => setStep(1)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '13px 28px', borderRadius: 100,
                    background: 'none', border: '1px solid rgba(255,255,255,0.15)',
                    color: 'rgba(245,240,232,0.7)', fontSize: 15, cursor: 'pointer',
                    fontFamily: 'Inter, sans-serif', transition: 'all 0.25s',
                  }}
                >
                  <ArrowLeft size={16} /> Back
                </button>
                <button
                  onClick={handleStep2}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '14px 36px', borderRadius: 100,
                    background: 'linear-gradient(135deg, #d4af37, #b87333)',
                    color: '#0b0907', fontWeight: 700, fontSize: 15,
                    border: 'none', cursor: 'pointer',
                    transition: 'all 0.3s', boxShadow: '0 4px 24px rgba(212,175,55,0.3)',
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  Continue with {PLANS.find(p => p.id === selectedPlan)?.name} <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* ─── Step 3: Launch Dashboard ─── */}
          {step === 3 && (
            <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
              {!launched ? (
                <div>
                  <div className="grad-border-wrap" style={{ borderRadius: 24, display: 'inline-block', width: '100%' }}>
                    <div className="glass-md" style={{ borderRadius: 24, padding: '52px 44px' }}>
                      <div style={{
                        width: 80, height: 80, borderRadius: '50%',
                        background: 'linear-gradient(135deg, #d4af37, #b87333)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        margin: '0 auto 24px',
                        boxShadow: '0 0 40px rgba(212,175,55,0.4)',
                      }}>
                        <Sparkles size={36} color="#0b0907" />
                      </div>
                      <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 16 }}>
                        Your Studio is Ready<br />
                        <span className="text-gold-grad">to Launch</span>
                      </h2>
                      <p style={{ fontSize: 16, color: 'rgba(245,240,232,0.55)', lineHeight: 1.75, marginBottom: 40 }}>
                        <strong style={{ color: '#f5f0e8' }}>{form.studioName || 'Your Studio'}</strong> is configured on the{' '}
                        <strong style={{ color: '#d4af37' }}>{PLANS.find(p => p.id === selectedPlan)?.name}</strong> plan.
                        Click below to complete your immersive virtual setup.
                      </p>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 40 }}>
                        {[
                          'Import your existing guest list',
                          'Set up your service menu',
                          'Configure your booking page',
                          'Connect your payment terminal',
                          'Invite your team members',
                        ].map((task, i) => (
                          <div key={task} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{
                              width: 28, height: 28, borderRadius: '50%',
                              background: 'rgba(212,175,55,0.12)', border: '1px solid rgba(212,175,55,0.25)',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: 12, fontWeight: 700, color: '#d4af37', flexShrink: 0,
                            }}>
                              {i + 1}
                            </div>
                            <span style={{ fontSize: 14, color: 'rgba(245,240,232,0.65)', textAlign: 'left' }}>{task}</span>
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={handleLaunch}
                        style={{
                          display: 'inline-flex', alignItems: 'center', gap: 10,
                          padding: '16px 44px', borderRadius: 100,
                          background: 'linear-gradient(135deg, #d4af37, #b87333)',
                          color: '#0b0907', fontWeight: 700, fontSize: 16,
                          border: 'none', cursor: 'pointer',
                          transition: 'all 0.3s', boxShadow: '0 4px 28px rgba(212,175,55,0.4)',
                          fontFamily: 'Inter, sans-serif',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 36px rgba(212,175,55,0.6)' }}
                        onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 28px rgba(212,175,55,0.4)' }}
                      >
                        <Sparkles size={18} /> Enter Your Studio Dashboard
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="glass-md" style={{ borderRadius: 24, padding: '60px 44px' }}>
                  <CheckCircle size={56} color="#d4af37" style={{ margin: '0 auto 24px', display: 'block' }} />
                  <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 14 }}>Welcome to AuraStudio</h2>
                  <p style={{ fontSize: 16, color: 'rgba(245,240,232,0.55)', lineHeight: 1.75 }}>
                    Your studio dashboard is being prepared. You'll receive a welcome email at <strong style={{ color: '#f5f0e8' }}>{form.email}</strong> with your login link momentarily.
                  </p>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
