import { Link } from 'react-router-dom'

const services = [
  { icon: '🏪', title: 'Night Clubs & Bars', desc: 'Immersive LED installations that transform nightlife venues into unforgettable experiences.' },
  { icon: '🎪', title: 'Festivals & Events', desc: 'Large-scale lighting for festivals, concerts, and live events across Australia and beyond.' },
  { icon: '🏢', title: 'Brands & Retail', desc: 'Custom lighting that elevates brand spaces, showrooms, and retail environments.' },
  { icon: '🎨', title: 'Creative Agencies', desc: 'Collaborative installations for agencies pushing the boundaries of experiential design.' },
  { icon: '🌐', title: 'Immersive Installations', desc: 'Art meets technology — interactive and responsive lighting for galleries, museums, and public spaces.' },
  { icon: '💡', title: 'Dr Downlight', desc: 'Ultra RGBW downlight upgrades for homes and commercial spaces that want smart colour control.' },
]

const expertise = [
  'Commercial & Residential Construction',
  'Tier 1 Electrical Construction',
  '3D Design, CAD & Animation',
  'Audio-Visual & Stage Lighting',
  'Software Development & Design',
  'Videography & Photography',
]

const partners = ['Poat Designs', 'ENTTEC', 'QLC+', 'ESA Lighting', 'Grumpy Sailor']

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroOverlay} />
        <div className="container" style={styles.heroContent}>
          <p className="section-label">Creative Technology Installation Specialists</p>
          <h1 style={styles.heroTitle}>
            We Transform Spaces<br />
            With Light
          </h1>
          <p style={styles.heroSub}>
            Cutting-edge addressable LED installations for venues, brands, festivals,
            and immersive experiences — across Australia and the world.
          </p>
          <div style={styles.heroCTAs}>
            <Link to="/contact" className="btn btn-primary">Get a Free Quote</Link>
            <Link to="/portfolio" className="btn btn-outline">See Our Work</Link>
          </div>
          <div style={styles.heroTrust}>
            <a href="tel:0468515481" style={styles.heroPhone}>📞 0468 515 481</a>
            <span style={styles.heroDivider}>|</span>
            <span style={styles.heroLicense}>REC: 32787 — Licensed & Insured</span>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <p className="section-label">What We Do</p>
          <h2 className="section-title">Services Built for Creative Impact</h2>
          <p className="section-subtitle" style={{ marginBottom: 48 }}>
            From concept to commissioning, we handle every stage of your lighting project.
          </p>
          <div className="grid-3">
            {services.map((s) => (
              <div key={s.title} style={styles.card}>
                <span style={styles.cardIcon}>{s.icon}</span>
                <h3 style={styles.cardTitle}>{s.title}</h3>
                <p style={styles.cardDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/services" className="btn btn-outline">Learn More About Our Services</Link>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="section">
        <div className="container" style={styles.expertiseGrid}>
          <div>
            <p className="section-label">How We Do It</p>
            <h2 className="section-title">A Team of Specialists</h2>
            <p className="section-subtitle" style={{ marginBottom: 32 }}>
              Our team brings deep expertise across construction, design, and technology
              — so your project is in expert hands from start to finish.
            </p>
            <div style={styles.tags}>
              {expertise.map((e) => (
                <span key={e} style={styles.tag}>{e}</span>
              ))}
            </div>
          </div>
          <div style={styles.expertiseRight}>
            <div style={styles.stat}>
              <span style={styles.statNum}>100+</span>
              <span style={styles.statLabel}>Projects Delivered</span>
            </div>
            <div style={styles.stat}>
              <span style={styles.statNum}>10+</span>
              <span style={styles.statLabel}>Years Experience</span>
            </div>
            <div style={styles.stat}>
              <span style={styles.statNum}>AU & Global</span>
              <span style={styles.statLabel}>Service Area</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto' }}>
          <p className="section-label">Why Work With Us</p>
          <h2 className="section-title" style={{ marginBottom: 24 }}>
            Your Vision, Our Expertise
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', lineHeight: 1.8, marginBottom: 40 }}>
            Our services are tailored to businesses and clients that have a creative goal in mind.
            Based in Melbourne, we service Australia and worldwide — supporting you across sales,
            pre-visualisation, installation, and commissioning.
          </p>
          <Link to="/contact" className="btn btn-primary">Let's Talk About Your Project</Link>
        </div>
      </section>

      {/* Partners */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <p className="section-label">Partners & Friends</p>
          <div style={styles.partners}>
            {partners.map((p) => (
              <span key={p} style={styles.partner}>{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.cta}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', fontWeight: 800, marginBottom: 16 }}>
            Ready to Light Up Your Space?
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: 32 }}>
            Get a free quote — we typically respond within 24 hours.
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-primary">Get a Free Quote</Link>
            <a href="tel:0468515481" className="btn btn-outline">Call 0468 515 481</a>
          </div>
        </div>
      </section>
    </>
  )
}

const styles: Record<string, React.CSSProperties> = {
  hero: {
    position: 'relative',
    minHeight: '90vh',
    display: 'flex',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)',
    overflow: 'hidden',
  },
  heroOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(ellipse at 30% 50%, rgba(0,212,255,0.08) 0%, transparent 60%)',
  },
  heroContent: {
    position: 'relative',
    zIndex: 1,
    paddingTop: 120,
    paddingBottom: 80,
  },
  heroTitle: {
    fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
    fontWeight: 900,
    lineHeight: 1.05,
    marginBottom: 24,
  },
  heroSub: {
    fontSize: '1.15rem',
    color: 'var(--text-secondary)',
    maxWidth: 560,
    lineHeight: 1.7,
    marginBottom: 36,
  },
  heroCTAs: {
    display: 'flex',
    gap: 16,
    flexWrap: 'wrap' as const,
    marginBottom: 40,
  },
  heroTrust: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    flexWrap: 'wrap' as const,
  },
  heroPhone: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    textDecoration: 'none',
  },
  heroDivider: {
    color: 'var(--text-muted)',
  },
  heroLicense: {
    color: 'var(--text-muted)',
    fontSize: '0.85rem',
  },
  card: {
    background: 'var(--bg-card)',
    borderRadius: 12,
    padding: 32,
    border: '1px solid var(--border)',
    transition: 'all 0.2s',
  },
  cardIcon: {
    fontSize: '2rem',
    display: 'block',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: '1.1rem',
    fontWeight: 700,
    marginBottom: 8,
  },
  cardDesc: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    lineHeight: 1.6,
  },
  expertiseGrid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 0.8fr',
    gap: 60,
    alignItems: 'center',
  },
  tags: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: 10,
  },
  tag: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 6,
    padding: '8px 16px',
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
  },
  expertiseRight: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 24,
  },
  stat: {
    background: 'var(--bg-card)',
    borderRadius: 12,
    padding: '28px 32px',
    border: '1px solid var(--border)',
  },
  statNum: {
    display: 'block',
    fontSize: '1.8rem',
    fontWeight: 800,
    color: 'var(--accent)',
    marginBottom: 4,
  },
  statLabel: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
  },
  partners: {
    display: 'flex',
    justifyContent: 'center',
    gap: 48,
    flexWrap: 'wrap' as const,
    marginTop: 24,
  },
  partner: {
    color: 'var(--text-muted)',
    fontSize: '1rem',
    fontWeight: 600,
    letterSpacing: 1,
  },
  cta: {
    padding: '80px 0',
    background: 'linear-gradient(135deg, rgba(0,212,255,0.05) 0%, rgba(123,47,255,0.05) 100%)',
    borderTop: '1px solid var(--border)',
  },
}
