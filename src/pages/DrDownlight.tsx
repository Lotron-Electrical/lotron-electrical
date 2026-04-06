import { Link } from 'react-router-dom'

const features = [
  { title: 'Full RGBW Control', desc: 'Choose from 16 million colours plus warm, cool, and daylight white — all from one downlight.' },
  { title: 'Smart Home Ready', desc: 'Works with DMX, Art-Net, and popular smart home protocols for seamless integration.' },
  { title: 'Drop-In Replacement', desc: 'Fits standard downlight cutouts. We remove your old lights and install the upgrade in one visit.' },
  { title: 'Commercial Grade', desc: 'Built for reliability with premium LED chips and thermal management for long life.' },
]

const faqs = [
  { q: 'How long does installation take?', a: 'Most homes can be completed in a single day. We\'ll give you an exact timeframe when we quote.' },
  { q: 'Do I need to rewire my house?', a: 'No. The Ultra RGBW Downlight is a direct replacement for standard downlights. We handle all the wiring changes on the day.' },
  { q: 'Can I control them from my phone?', a: 'Yes. Depending on the control system you choose, you can use an app, wall panel, voice assistant, or all three.' },
  { q: 'What areas do you service?', a: 'We\'re based in Melbourne and service all of Victoria. For larger projects, we travel Australia-wide.' },
]

export default function DrDownlight() {
  return (
    <>
      <section style={styles.hero}>
        <div className="container">
          <p className="section-label">Dr Downlight</p>
          <h1 className="section-title" style={{ maxWidth: 700 }}>
            Ultra RGBW Downlight Upgrade
          </h1>
          <p className="section-subtitle" style={{ marginBottom: 32 }}>
            Replace your boring white downlights with full-colour RGBW smart lighting.
            One visit, zero rewiring, total control over your space.
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-primary">Book an Install</Link>
            <a href="tel:0468515481" className="btn btn-outline">Call 0468 515 481</a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            {features.map((f) => (
              <div key={f.title} style={styles.featureCard}>
                <h3 style={styles.featureTitle}>{f.title}</h3>
                <p style={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="section-label">How It Works</p>
          <h2 className="section-title" style={{ marginBottom: 48 }}>Three Simple Steps</h2>
          <div className="grid-3">
            {[
              { step: '1', title: 'Get a Quote', desc: 'Tell us how many downlights you have and what you\'re after. We\'ll send a fixed-price quote.' },
              { step: '2', title: 'We Install', desc: 'Our licensed electricians swap your old downlights for Ultra RGBW units — usually in one visit.' },
              { step: '3', title: 'You Control', desc: 'Set scenes, schedules, and colours from your phone, wall switch, or voice assistant.' },
            ].map((s) => (
              <div key={s.step} style={styles.stepCard}>
                <span style={styles.stepNum}>{s.step}</span>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container" style={{ maxWidth: 700, margin: '0 auto' }}>
          <p className="section-label">FAQ</p>
          <h2 className="section-title" style={{ marginBottom: 40 }}>Common Questions</h2>
          {faqs.map((f) => (
            <div key={f.q} style={styles.faq}>
              <h3 style={styles.faqQ}>{f.q}</h3>
              <p style={styles.faqA}>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={styles.cta}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, marginBottom: 16 }}>
            Ready to Upgrade Your Downlights?
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>
            Get a fixed-price quote — no obligation, no surprises.
          </p>
          <Link to="/contact" className="btn btn-primary">Get a Free Quote</Link>
        </div>
      </section>
    </>
  )
}

const styles: Record<string, React.CSSProperties> = {
  hero: {
    paddingTop: 140,
    paddingBottom: 80,
    background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)',
  },
  featureCard: {
    background: 'var(--bg-card)',
    borderRadius: 12,
    padding: 32,
    border: '1px solid var(--border)',
  },
  featureTitle: {
    fontSize: '1.15rem',
    fontWeight: 700,
    marginBottom: 8,
  },
  featureDesc: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    lineHeight: 1.7,
  },
  stepCard: {
    background: 'var(--bg-card)',
    borderRadius: 12,
    padding: 32,
    border: '1px solid var(--border)',
    textAlign: 'left' as const,
  },
  stepNum: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 40,
    borderRadius: 10,
    background: 'var(--accent)',
    color: '#000',
    fontWeight: 800,
    fontSize: '1.1rem',
    marginBottom: 16,
  },
  faq: {
    borderBottom: '1px solid var(--border)',
    paddingBottom: 24,
    marginBottom: 24,
  },
  faqQ: {
    fontSize: '1.05rem',
    fontWeight: 700,
    marginBottom: 8,
  },
  faqA: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    lineHeight: 1.7,
  },
  cta: {
    padding: '80px 0',
    background: 'linear-gradient(135deg, rgba(0,212,255,0.05) 0%, rgba(123,47,255,0.05) 100%)',
    borderTop: '1px solid var(--border)',
  },
}
