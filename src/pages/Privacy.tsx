import { PageLayout } from '../shared'

const SECTIONS = [
  {
    title: '1. Information We Collect',
    content: `We collect information you provide directly to us — including your name, email address, business name, phone number, and payment information when you register for AuraStudio or use our services. We also collect operational data generated through your use of the platform, including appointment records, guest profiles, inventory data, and staff records that you enter into the system.

We automatically collect certain technical information when you access the platform, including IP addresses, browser type, operating system, referring URLs, device identifiers, and usage patterns through cookies and similar tracking technologies.`,
  },
  {
    title: '2. How We Use Your Information',
    content: `AuraStudio uses your information to: (a) provide, maintain, and improve our platform services; (b) process transactions and send related billing communications; (c) send appointment reminders and communications on behalf of your business to your guests; (d) respond to comments and questions; (e) send technical notices, updates, security alerts, and support messages; (f) monitor and analyse trends, usage, and activities; (g) detect, prevent, and investigate fraudulent or illegal activities; (h) comply with legal obligations.`,
  },
  {
    title: '3. Data Sharing',
    content: `We do not sell, trade, or otherwise transfer your personal information or your guests' data to third parties for marketing purposes. We may share information with: (a) service providers who assist in operating our platform (Stripe for payments, AWS for hosting, Twilio for SMS); (b) professional advisors such as lawyers and accountants bound by confidentiality obligations; (c) regulatory and law enforcement authorities when required by law; (d) a successor entity in the event of a merger or acquisition, with advance notice.`,
  },
  {
    title: '4. Data Retention',
    content: `We retain your business data for the duration of your subscription plus 90 days following termination, during which you may export your data. After this period, data is permanently deleted from our systems and backups within 30 days. You may request immediate deletion of your account data at any time, subject to legal retention requirements such as financial records mandated to be kept for 7 years.`,
  },
  {
    title: '5. Security',
    content: `AuraStudio employs industry-leading security measures: AES-256 encryption at rest, TLS 1.3 in transit, SOC 2 Type II certification, PCI DSS Level 1 compliance for payment data, two-factor authentication, regular penetration testing by independent third parties, and role-based access controls. We maintain a formal information security programme reviewed annually by our security team.`,
  },
  {
    title: '6. Your Rights (GDPR & CCPA)',
    content: `Depending on your location, you may have rights to: access your personal data; receive a copy in a portable format; correct inaccurate data; request deletion ("right to be forgotten"); restrict or object to certain processing; withdraw consent where processing is based on consent. EU/UK residents have rights under GDPR; California residents have rights under CCPA. To exercise any of these rights, contact privacy@aurastudio.io. We respond within 30 days.`,
  },
  {
    title: '7. Cookies',
    content: `We use cookies and similar technologies to maintain sessions, remember preferences, analyse usage, and deliver relevant content. Essential cookies cannot be disabled as they are required for platform functionality. You may configure your browser to reject non-essential cookies, however this may impact your experience. We do not use third-party advertising cookies.`,
  },
  {
    title: '8. Contact',
    content: `For any privacy questions, data requests, or to reach our Data Protection Officer, contact: privacy@aurastudio.io · AuraStudio Technologies, Inc., 12 Mayfair Square, London W1K 2AD, United Kingdom. For EU data subjects, our EU representative is AuraStudio EU BV, Amsterdam.`,
  },
]

export default function Privacy() {
  return (
    <PageLayout>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '140px 24px 100px' }}>
        <div style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 12, letterSpacing: '0.12em', color: 'rgba(212,175,55,0.7)', textTransform: 'uppercase', marginBottom: 14, fontWeight: 600 }}>
            Legal
          </p>
          <h1 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700, marginBottom: 16 }}>
            Privacy Policy
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(245,240,232,0.4)' }}>
            Last updated: June 1, 2026 · Effective: June 1, 2026
          </p>
        </div>

        <div className="glass" style={{ borderRadius: 16, padding: '20px 28px', marginBottom: 48 }}>
          <p style={{ fontSize: 15, color: 'rgba(245,240,232,0.65)', lineHeight: 1.8 }}>
            AuraStudio Technologies, Inc. ("AuraStudio", "we", "us", or "our") is committed to protecting the privacy and security of your data and the data of your guests. This Privacy Policy describes how we collect, use, share, and protect information in connection with our salon management platform.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          {SECTIONS.map(({ title, content }) => (
            <div key={title}>
              <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 16, color: '#f5f0e8', fontFamily: 'Inter, sans-serif' }}>
                {title}
              </h2>
              <p style={{ fontSize: 15, color: 'rgba(245,240,232,0.6)', lineHeight: 1.85, whiteSpace: 'pre-wrap' }}>
                {content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  )
}
