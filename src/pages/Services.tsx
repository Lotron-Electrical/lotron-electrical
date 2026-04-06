import { Link } from 'react-router-dom'

const services = [
  {
    title: 'Nightclubs & Bars',
    desc: 'Transform your venue into an immersive experience. We design and install addressable LED systems that react to music, sync with DJ sets, and create atmospheres that keep people coming back. From pixel-mapped ceilings to LED-lined bars, we handle the full installation.',
    features: ['Pixel mapping & DMX control', 'Music-reactive lighting', 'Custom fixture design', 'Ongoing support & maintenance'],
  },
  {
    title: 'Festivals & Events',
    desc: 'Large-scale LED installations for festivals, concerts, and live events. We work with event producers and production companies to deliver show-stopping lighting that\'s built to withstand outdoor conditions and tight bump-in schedules.',
    features: ['Rapid deployment capability', 'Weather-rated installations', 'Production team integration', 'Australia-wide & international'],
  },
  {
    title: 'Brands & Retail',
    desc: 'Make your brand impossible to ignore. We create custom lighting installations for retail spaces, showrooms, pop-ups, and brand activations that draw attention and drive foot traffic.',
    features: ['Brand colour matching', 'Interactive displays', 'Shopfront & window installations', 'Campaign-aligned lighting'],
  },
  {
    title: 'Creative Agencies',
    desc: 'We partner with creative agencies to bring concepts to life. Whether it\'s a client pitch that needs a technical backbone or a wild idea that needs someone to actually build it — we\'re your installation team.',
    features: ['Concept-to-build collaboration', 'Pre-visualisation & 3D renders', 'Technical feasibility consulting', 'White-label delivery'],
  },
  {
    title: 'Immersive Installations',
    desc: 'Art meets technology. We build interactive and responsive lighting installations for galleries, museums, public art commissions, and experiential spaces that blur the line between art and engineering.',
    features: ['Sensor-driven interactivity', 'Generative lighting patterns', 'Permanent & temporary installs', 'Artist collaboration'],
  },
]

export default function Services() {
  return (
    <>
      <section style={styles.hero}>
        <div className="container">
          <p className="section-label">Our Services</p>
          <h1 className="section-title" style={{ maxWidth: 700 }}>
            Custom LED Lighting for Every Creative Vision
          </h1>
          <p className="section-subtitle">
            From nightclubs to festivals, retail to art installations — we design,
            build, and install addressable LED systems that transform spaces.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {services.map((s, i) => (
            <div key={s.title} style={{ ...styles.serviceRow, flexDirection: i % 2 ? 'row-reverse' : 'row' }}>
              <div style={styles.servicePlaceholder}>
                <span style={{ fontSize: '3rem' }}>💡</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Project photo coming soon</span>
              </div>
              <div style={styles.serviceContent}>
                <h2 style={styles.serviceTitle}>{s.title}</h2>
                <p style={styles.serviceDesc}>{s.desc}</p>
                <ul style={styles.features}>
                  {s.features.map((f) => (
                    <li key={f} style={styles.feature}>
                      <span style={styles.check}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn btn-primary" style={{ marginTop: 16 }}>
                  Enquire About This Service
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="section-label">Our Process</p>
          <h2 className="section-title" style={{ marginBottom: 48 }}>How We Work</h2>
          <div className="grid-3" style={{ textAlign: 'left' }}>
            {[
              { step: '01', title: 'Consult', desc: 'We discuss your vision, budget, and space. We\'ll provide a free quote and a clear scope of what\'s possible.' },
              { step: '02', title: 'Design & Pre-Vis', desc: 'Our team creates 3D renders and pre-visualisations so you can see exactly what the finished installation will look like.' },
              { step: '03', title: 'Install & Commission', desc: 'Our licensed electricians install everything to code. We commission the system, train your team, and provide ongoing support.' },
            ].map((s) => (
              <div key={s.step} style={styles.processCard}>
                <span style={styles.processStep}>{s.step}</span>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title">Have a Project in Mind?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 32px' }}>
            Get in touch for a free consultation. We'll scope it, quote it, and show you what's possible.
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
    paddingBottom: 60,
    background: 'var(--bg-secondary)',
  },
  serviceRow: {
    display: 'flex',
    gap: 48,
    alignItems: 'center',
    marginBottom: 80,
  },
  servicePlaceholder: {
    flex: 1,
    background: 'var(--bg-card)',
    borderRadius: 12,
    border: '1px solid var(--border)',
    minHeight: 320,
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  serviceContent: {
    flex: 1,
  },
  serviceTitle: {
    fontSize: '1.6rem',
    fontWeight: 800,
    marginBottom: 16,
  },
  serviceDesc: {
    color: 'var(--text-secondary)',
    fontSize: '1rem',
    lineHeight: 1.7,
    marginBottom: 20,
  },
  features: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 8,
  },
  feature: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  check: {
    color: 'var(--accent)',
    fontWeight: 700,
  },
  processCard: {
    background: 'var(--bg-card)',
    borderRadius: 12,
    padding: 32,
    border: '1px solid var(--border)',
  },
  processStep: {
    display: 'block',
    fontSize: '2rem',
    fontWeight: 900,
    color: 'var(--accent)',
    marginBottom: 12,
  },
}
