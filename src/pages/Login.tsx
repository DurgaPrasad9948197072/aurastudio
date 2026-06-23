import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, ArrowRight, Eye, EyeOff } from 'lucide-react'
import { Background, Nav } from '../shared'

export default function Login() {
  const [showPw, setShowPw] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0b0907', position: 'relative', display: 'flex', flexDirection: 'column' }}>
      <Background />
      <Nav />

      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '120px 24px 60px', position: 'relative', zIndex: 2,
      }}>
        <div style={{ width: '100%', maxWidth: 460 }}>
          {/* Logo */}
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
              <div style={{
                width: 44, height: 44, borderRadius: '50%',
                background: 'linear-gradient(135deg, #d4af37, #b87333)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 24px rgba(212,175,55,0.4)',
              }}>
                <Sparkles size={20} color="#0b0907" />
              </div>
            </Link>
            <h1 style={{ fontSize: 32, fontWeight: 700, marginTop: 20, marginBottom: 8 }}>Welcome Back</h1>
            <p style={{ fontSize: 15, color: 'rgba(245,240,232,0.45)' }}>
              Sign in to your AuraStudio workspace
            </p>
          </div>

          <div className="glass-md" style={{ borderRadius: 24, padding: '40px 36px' }}>
            <form style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
              onSubmit={e => e.preventDefault()}>
              <div>
                <label htmlFor="email" style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
                  Email Address
                </label>
                <input
                  id="email" name="email" type="email" required
                  value={form.email} onChange={handleChange}
                  placeholder="you@studio.com"
                  className="luxury-input"
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <label htmlFor="password" style={{ fontSize: 12, fontWeight: 600, color: 'rgba(245,240,232,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    Password
                  </label>
                  <a href="#" style={{ fontSize: 12, color: 'rgba(212,175,55,0.7)', textDecoration: 'none', fontWeight: 500 }}>
                    Forgot password?
                  </a>
                </div>
                <div style={{ position: 'relative' }}>
                  <input
                    id="password" name="password" type={showPw ? 'text' : 'password'} required
                    value={form.password} onChange={handleChange}
                    placeholder="••••••••"
                    className="luxury-input"
                    style={{ paddingRight: 44 }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw(v => !v)}
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                    style={{
                      position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: 'rgba(245,240,232,0.35)', padding: 0,
                    }}
                  >
                    {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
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
                Sign In <ArrowRight size={16} />
              </button>
            </form>

            <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
              <p style={{ fontSize: 14, color: 'rgba(245,240,232,0.4)' }}>
                New to AuraStudio?{' '}
                <Link to="/signup" style={{ color: '#d4af37', textDecoration: 'none', fontWeight: 600 }}>
                  Create your studio
                </Link>
              </p>
            </div>
          </div>

          <p style={{ textAlign: 'center', fontSize: 12, color: 'rgba(245,240,232,0.25)', marginTop: 20 }}>
            Protected by enterprise-grade encryption · SOC 2 Type II
          </p>
        </div>
      </div>
    </div>
  )
}
