import { PageLayout } from '../shared'

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    content: `By accessing or using AuraStudio's platform, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using the platform. AuraStudio reserves the right to modify these terms at any time, with 30 days' notice for material changes.`,
  },
  {
    title: '2. Use of the Platform',
    content: `AuraStudio grants you a limited, non-exclusive, non-transferable licence to access and use the platform for your internal business operations. You agree not to: (a) sublicence, resell, or otherwise distribute platform access; (b) reverse engineer or attempt to extract source code; (c) use the platform to store or transmit unlawful, harmful, or offensive content; (d) introduce malicious code; (e) attempt to gain unauthorised access to systems or data; (f) use the platform in any manner that violates applicable law.`,
  },
  {
    title: '3. Subscription & Billing',
    content: `Subscriptions are billed in advance on a monthly or annual basis. Your subscription automatically renews unless cancelled at least 5 business days before the renewal date. Annual subscriptions are non-refundable after 30 days. Monthly subscriptions may be cancelled at any time and will remain active until the end of the billing period. We reserve the right to modify pricing with 60 days' written notice. Continued use after price change constitutes acceptance.`,
  },
  {
    title: '4. Data Ownership',
    content: `You retain full ownership of all data you upload or generate through AuraStudio, including guest profiles, appointment records, and business data. AuraStudio claims no ownership rights over your data. You grant AuraStudio a limited licence to process your data solely for the purpose of providing the platform services. We process your data as a data processor on your behalf; you are the data controller responsible for compliance with applicable data protection law.`,
  },
  {
    title: '5. Intellectual Property',
    content: `The AuraStudio platform, including its software, algorithms, user interface, design, trademarks, and all associated intellectual property, are owned exclusively by AuraStudio Technologies, Inc. Nothing in these terms grants you any right or licence to use AuraStudio's intellectual property beyond what is necessary to use the platform as described herein. Any feedback you provide to AuraStudio may be used by us without obligation to you.`,
  },
  {
    title: '6. Service Level Agreement',
    content: `AuraStudio commits to 99.9% monthly uptime for core platform services (Booking API, CRM, Payment Processing). In the event of downtime below this threshold, customers are eligible for service credits of 10% of monthly fees per hour of downtime, up to 30% of monthly fees. Scheduled maintenance (communicated 48 hours in advance) is excluded from uptime calculations. Enterprise Maison plan customers receive a separate 99.99% SLA.`,
  },
  {
    title: '7. Limitation of Liability',
    content: `To the maximum extent permitted by law, AuraStudio shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or goodwill, arising from your use of the platform. AuraStudio's total liability for any claim shall not exceed the amounts paid by you in the 12 months preceding the claim.`,
  },
  {
    title: '8. Governing Law',
    content: `These Terms shall be governed by the laws of England and Wales. Any disputes arising under these Terms shall be resolved through binding arbitration in London, UK, under the LCIA Arbitration Rules. Notwithstanding the foregoing, either party may seek injunctive relief in any court of competent jurisdiction.`,
  },
]

export default function Terms() {
  return (
    <PageLayout>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '140px 24px 100px' }}>
        <div style={{ marginBottom: 56 }}>
          <p style={{ fontSize: 12, letterSpacing: '0.12em', color: 'rgba(212,175,55,0.7)', textTransform: 'uppercase', marginBottom: 14, fontWeight: 600 }}>
            Legal
          </p>
          <h1 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700, marginBottom: 16 }}>
            Terms of Service
          </h1>
          <p style={{ fontSize: 15, color: 'rgba(245,240,232,0.4)' }}>
            Last updated: June 1, 2026 · Effective: June 1, 2026
          </p>
        </div>

        <div className="glass" style={{ borderRadius: 16, padding: '20px 28px', marginBottom: 48 }}>
          <p style={{ fontSize: 15, color: 'rgba(245,240,232,0.65)', lineHeight: 1.8 }}>
            These Terms of Service ("Terms") govern your access to and use of AuraStudio's salon, spa, and wellness management platform. Please read these Terms carefully before using the platform. If you have any questions, contact legal@aurastudio.io.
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
