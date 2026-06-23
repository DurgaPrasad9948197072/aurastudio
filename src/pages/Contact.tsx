import { useState } from 'react'
import { Phone, MapPin, Clock, CheckCircle, Send } from 'lucide-react'
import { PageLayout, useReveal } from '../shared'

const OFFICES = [
  { city: 'London', address: '12 Mayfair Square, W1K 2AD', phone: '+44 20 7946 0400' },
  { city: 'New York', address: '432 Park Avenue, 22nd Floor, NY 10022', phone: '+1 212 555 0170' },
  { city: 'Dubai', address: 'DIFC, Gate Village 10, Level 8', phone: '+971 4 355 7200' },
]

export default function Contact() {
  const revealForm   = useReveal()
  const revealInfo   = useReveal()
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '', email: '', company: '', phone: '', locations: '1', tier: '', message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <PageLayout>
      {/* Hero */}
      <section style={{ paddingTop: 140, paddingBottom: 60, paddingInline: 24, textAlign: 'center' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 16px', borderRadius: 100, marginBottom: 28,
            background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.25)',
          }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#d4af37', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Enterprise Consultation
            </span>
          </div>
          <h1 style={{ fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 700, marginBottom: 20 }}>
            Let's Build Your<br />
            <span className="text-gold-grad">Vision Together</span>
          </h1>
          <p style={{ fontSize: 17, color: 'rgba(245,240,232,0.58)', lineHeight: 1.78 }}>
            Book a personalised demo with our enterprise team. We'll map AuraStudio's capabilities to your specific salon group's needs.
          </p>
        </div>
      </section>

      <section style={{ padding: '40px 24px 100px', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 48, alignItems: 'start' }}>

          {/* Form */}
          <div ref={revealForm} className="reveal-left">
            {submitted ? (
              <div className="glass-md" style={{ borderRadius: 24, padding: '60px 40px', textAlign: 'center' }}>
                <div style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 24px',
                }}>
                  <CheckCircle size={32} color="#d4af37" />
                </div>
                <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 14 }}>Request Received</h2>
                <p style={{ fontSize: 15, color: 'rgba(245,240,232,0.6)', lineHeight: 1.75 }}>
                  Your dedicated AuraStudio enterprise consultant will reach out within 4 business hours to schedule your personalised demo.
                </p>
              </div>
            ) : (
              <div className="glass-md" style={{ borderRadius: 24, padding: '40px 36px' }}>
                <h2 style={{ fontSize: 26, fontWeight: 700, marginBottom: 8 }}>Book Enterprise Demo</h2>
                <p style={{ fontSize: 14, color: 'rgba(245,240,232,0.45)', marginBottom: 32 }}>
                  Typically scheduled within 24 hours
                </p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div>
                      <label htmlFor="name" style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
                        Full Name *
                      </label>
                      <input
                        id="name" name="name" required
                        value={form.name} onChange={handleChange}
                        placeholder="Camille Beaumont"
                        className="luxury-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
                        Work Email *
                      </label>
                      <input
                        id="email" name="email" type="email" required
                        value={form.email} onChange={handleChange}
                        placeholder="camille@lumieresalon.com"
                        className="luxury-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="company" style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
                      Salon / Brand Name *
                    </label>
                    <input
                      id="company" name="company" required
                      value={form.company} onChange={handleChange}
                      placeholder="Lumière Salon Group"
                      className="luxury-input"
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div>
                      <label htmlFor="locations" style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
                        Number of Locations
                      </label>
                      <select
                        id="locations" name="locations"
                        value={form.locations} onChange={handleChange}
                        className="luxury-input"
                      >
                        <option value="1">1 location</option>
                        <option value="2-5">2–5 locations</option>
                        <option value="6-20">6–20 locations</option>
                        <option value="20+">20+ locations</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="tier" style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
                        Plan Interest
                      </label>
                      <select
                        id="tier" name="tier"
                        value={form.tier} onChange={handleChange}
                        className="luxury-input"
                      >
                        <option value="">Select a plan</option>
                        <option value="boutique">Boutique — $89/mo</option>
                        <option value="atelier">Atelier — $249/mo</option>
                        <option value="maison">Maison Enterprise</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
                      Tell Us About Your Business
                    </label>
                    <textarea
                      id="message" name="message"
                      value={form.message} onChange={handleChange}
                      rows={4}
                      placeholder="What are your key operational challenges? What's your current software setup?"
                      className="luxury-input"
                      style={{ resize: 'vertical' }}
                    />
                  </div>

                  <button
                    type="submit"
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                      padding: '15px 32px', borderRadius: 100,
                      background: 'linear-gradient(135deg, #d4af37, #b87333)',
                      color: '#0b0907', fontWeight: 700, fontSize: 15,
                      border: 'none', cursor: 'pointer',
                      transition: 'all 0.3s', boxShadow: '0 4px 24px rgba(212,175,55,0.3)',
                      fontFamily: 'Inter, sans-serif',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 32px rgba(212,175,55,0.5)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                    onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 24px rgba(212,175,55,0.3)'; e.currentTarget.style.transform = 'none' }}
                  >
                    <Send size={16} /> Request Demo
                  </button>
                </form>
              </div>
            )}
          </div>

          {/* Info Panel */}
          <div ref={revealInfo} className="reveal-right" style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {/* What to expect */}
            <div className="glass" style={{ borderRadius: 20, padding: '28px 28px' }}>
              <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 20 }}>What to Expect</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  'Personalised 45-min platform walkthrough',
                  'Live demonstration with your use case',
                  'Pricing tailored to your location count',
                  'Migration & onboarding timeline review',
                  'Q&A with a senior solutions engineer',
                ].map(item => (
                  <div key={item} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <CheckCircle size={16} color="#d4af37" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span style={{ fontSize: 14, color: 'rgba(245,240,232,0.7)', lineHeight: 1.6 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Response time */}
            <div className="glass" style={{ borderRadius: 20, padding: '24px 28px', display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'rgba(212,175,55,0.1)', border: '1px solid rgba(212,175,55,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Clock size={22} color="#d4af37" />
              </div>
              <div>
                <p style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>4 Hour Response</p>
                <p style={{ fontSize: 13, color: 'rgba(245,240,232,0.45)' }}>Our enterprise team responds within 4 business hours, Monday–Friday 9am–6pm GMT.</p>
              </div>
            </div>

            {/* Offices */}
            <div className="glass" style={{ borderRadius: 20, padding: '28px 28px' }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20, color: 'rgba(245,240,232,0.8)' }}>Global Offices</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {OFFICES.map(({ city, address, phone }) => (
                  <div key={city}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#d4af37', marginBottom: 6 }}>{city}</p>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', marginBottom: 4 }}>
                      <MapPin size={13} color="rgba(245,240,232,0.3)" style={{ marginTop: 1, flexShrink: 0 }} />
                      <span style={{ fontSize: 13, color: 'rgba(245,240,232,0.45)' }}>{address}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <Phone size={13} color="rgba(245,240,232,0.3)" />
                      <span style={{ fontSize: 13, color: 'rgba(245,240,232,0.45)' }}>{phone}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
