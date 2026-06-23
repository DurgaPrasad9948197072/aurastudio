import { useState } from 'react'
import { Clock, ChevronRight, Sparkles } from 'lucide-react'
import { PageLayout, useReveal, GoldButton } from '../shared'

const CATEGORIES = ['All', 'Hair', 'Medi-Spa', 'Aesthetic Medicine', 'Wellness']

const TREATMENTS = [
  /* ── Hair ─── */
  {
    id: 1, category: 'Hair',
    title: 'Luxury Balayage & Colour Artistry',
    desc: 'Hand-painted sun-kissed colour crafted by master colourists. Includes Olaplex bond treatment and gloss finish.',
    duration: '3–4 hrs', price: 'From $320',
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80',
    accent: '#d4af37',
  },
  {
    id: 2, category: 'Hair',
    title: 'Keratin Silk Smoothing',
    desc: 'Brazilian keratin treatment that eliminates frizz for up to 6 months. Perfect for textured, curly, and coily hair types.',
    duration: '2.5–3 hrs', price: 'From $280',
    image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=600&q=80',
    accent: '#d4af37',
  },
  {
    id: 3, category: 'Hair',
    title: 'Scalp Microbiome Treatment',
    desc: 'Advanced scalp analysis followed by bespoke probiotic therapy to restore balance, stimulate growth, and eliminate dandruff.',
    duration: '90 min', price: 'From $195',
    tag: 'New',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=600&q=80',
    accent: '#d4af37',
  },
  /* ── Medi-Spa ─── */
  {
    id: 4, category: 'Medi-Spa',
    title: 'Gold Radiance Facial',
    desc: '24K gold-infused signature facial using medical-grade actives. Targets pigmentation, laxity, and radiance in a 90-minute ritual.',
    duration: '90 min', price: 'From $420',
    tag: 'Signature',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80',
    accent: '#e9d5ff',
  },
  {
    id: 5, category: 'Medi-Spa',
    title: 'Hot Stone Deep Tissue Massage',
    desc: 'Volcanic basalt stone therapy combined with deep neuromuscular release. Full 80-minute body treatment.',
    duration: '80 min', price: 'From $240',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
    accent: '#e9d5ff',
  },
  {
    id: 6, category: 'Medi-Spa',
    title: 'Hydrotherapy Ritual',
    desc: 'Private hydrotherapy suite — Vichy shower, mineral soak, steam cocoon, and hydrating body wrap. The ultimate detox experience.',
    duration: '2 hrs', price: 'From $380',
    tag: 'Exclusive',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80',
    accent: '#e9d5ff',
  },
  /* ── Aesthetic Medicine ─── */
  {
    id: 7, category: 'Aesthetic Medicine',
    title: 'Precision Anti-Aging Injectables',
    desc: 'Medical-grade neurotoxin and dermal filler protocols by board-certified practitioners. Natural, refreshed results.',
    duration: '45–60 min', price: 'Consultation',
    tag: 'Medical',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=600&q=80',
    accent: '#ccfbf1',
  },
  {
    id: 8, category: 'Aesthetic Medicine',
    title: 'Laser Skin Resurfacing',
    desc: 'Fractional CO₂ laser for acne scars, sun damage, and texture refinement. 3-session protocol included.',
    duration: '60–90 min', price: 'From $1,200',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&q=80',
    accent: '#ccfbf1',
  },
  /* ── Wellness ─── */
  {
    id: 9, category: 'Wellness',
    title: 'Ayurvedic Abhyanga Journey',
    desc: 'Full-body warm oil Abhyanga massage followed by herbal steam and shirodhara. A profound Dosha-balancing ritual.',
    duration: '2.5 hrs', price: 'From $450',
    tag: 'Signature',
    image: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=600&q=80',
    accent: '#fbcfe8',
  },
  {
    id: 10, category: 'Wellness',
    title: 'Sound Bath Meditation',
    desc: 'Private crystal singing bowl sound immersion with aromatherapy and breathwork. Profound nervous system restoration.',
    duration: '60 min', price: 'From $180',
    tag: 'New',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80',
    accent: '#fbcfe8',
  },
]

const TAG_COLORS: Record<string, string> = {
  Bestseller: '#d4af37',
  New: '#ccfbf1',
  Signature: '#e9d5ff',
  Exclusive: '#fbcfe8',
  Medical: '#fed7aa',
}

export default function Treatments() {
  const [active, setActive] = useState('All')
  const revealGrid = useReveal()

  const visible = active === 'All' ? TREATMENTS : TREATMENTS.filter(t => t.category === active)

  return (
    <PageLayout>
      {/* Hero */}
      <section style={{ paddingTop: 140, paddingBottom: 80, paddingInline: 24, textAlign: 'center' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 16px', borderRadius: 100, marginBottom: 28,
            background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.25)',
          }}>
            <Sparkles size={13} color="#d4af37" />
            <span style={{ fontSize: 12, fontWeight: 600, color: '#d4af37', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              Treatment Catalog
            </span>
          </div>
          <h1 style={{ fontSize: 'clamp(36px, 5vw, 66px)', fontWeight: 700, marginBottom: 20 }}>
            Curate the Perfect<br />
            <span className="text-gold-grad">Service Menu</span>
          </h1>
          <p style={{ fontSize: 17, color: 'rgba(245,240,232,0.58)', maxWidth: 560, margin: '0 auto', lineHeight: 1.78 }}>
            AuraStudio's treatment catalog supports every modality your premium clinic or wellness centre offers — structured, searchable, and fully bookable online.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section style={{ paddingInline: 24, marginBottom: 60 }}>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{
                padding: '9px 22px', borderRadius: 100, fontSize: 13.5, fontWeight: 500,
                cursor: 'pointer', transition: 'all 0.25s',
                background: active === cat ? 'linear-gradient(135deg, #d4af37, #b87333)' : 'rgba(255,255,255,0.04)',
                border: active === cat ? 'none' : '1px solid rgba(255,255,255,0.1)',
                color: active === cat ? '#0b0907' : 'rgba(245,240,232,0.65)',
                fontFamily: "'Inter', sans-serif",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Treatment Grid */}
      <section style={{ padding: '0 24px 100px', maxWidth: 1280, margin: '0 auto', width: '100%' }}>
        <div ref={revealGrid} className="reveal-up">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: 24,
          }}>
            {visible.map(({ id, title, desc, duration, price, tag, image, accent }) => (
              <div key={id} className="glass card-hover" style={{ borderRadius: 20, overflow: 'hidden' }}>
                {/* Image */}
                <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
                  <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }}
                  />
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to top, rgba(11,9,7,0.7) 0%, transparent 60%)',
                  }} />
                  {tag && (
                    <div style={{
                      position: 'absolute', top: 14, right: 14,
                      padding: '4px 12px', borderRadius: 100,
                      background: TAG_COLORS[tag] ? `${TAG_COLORS[tag]}22` : 'rgba(212,175,55,0.2)',
                      border: `1px solid ${TAG_COLORS[tag] || '#d4af37'}50`,
                      fontSize: 11, fontWeight: 600,
                      color: TAG_COLORS[tag] || '#d4af37',
                      letterSpacing: '0.06em',
                    }}>
                      {tag}
                    </div>
                  )}
                </div>

                {/* Body */}
                <div style={{ padding: '22px 24px 24px' }}>
                  <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 10, color: '#f5f0e8', lineHeight: 1.3 }}>
                    {title}
                  </h3>
                  <p style={{ fontSize: 13.5, color: 'rgba(245,240,232,0.52)', lineHeight: 1.7, marginBottom: 18 }}>
                    {desc}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Clock size={13} color="rgba(212,175,55,0.7)" />
                      <span style={{ fontSize: 12, color: 'rgba(245,240,232,0.45)' }}>{duration}</span>
                    </div>
                    <span style={{ fontSize: 14.5, fontWeight: 600, color: accent }}>{price}</span>
                  </div>
                  <button style={{
                    marginTop: 16, width: '100%',
                    padding: '10px 0', borderRadius: 8, fontSize: 13, fontWeight: 500,
                    background: `${accent}12`, border: `1px solid ${accent}30`,
                    color: accent, cursor: 'pointer',
                    transition: 'all 0.25s', fontFamily: "'Inter', sans-serif",
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  }}
                    onMouseEnter={e => { e.currentTarget.style.background = `${accent}22` }}
                    onMouseLeave={e => { e.currentTarget.style.background = `${accent}12` }}
                  >
                    Add to Menu <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Catalog CTA */}
      <section style={{ padding: '0 24px 100px', textAlign: 'center' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 700, marginBottom: 16 }}>
            Build Your Custom Service Menu
          </h2>
          <p style={{ fontSize: 16, color: 'rgba(245,240,232,0.5)', marginBottom: 36, lineHeight: 1.75 }}>
            Import treatments in bulk, set pricing tiers by location, manage add-ons, and publish your catalog online in minutes.
          </p>
          <GoldButton to="/signup">
            Start Building Your Catalog
          </GoldButton>
        </div>
      </section>
    </PageLayout>
  )
}
