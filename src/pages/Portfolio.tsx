import { Link } from 'react-router-dom'

const projects = [
  { title: 'Nightclub LED Ceiling', category: 'Nightclubs', desc: 'Full pixel-mapped ceiling installation with DMX control and music reactivity.' },
  { title: 'Festival Main Stage', category: 'Festivals', desc: 'Large-scale LED installation for a multi-day music festival main stage.' },
  { title: 'Retail Brand Activation', category: 'Brands', desc: 'Interactive LED wall for a major brand pop-up activation.' },
  { title: 'Gallery Immersive Space', category: 'Immersive', desc: 'Responsive light installation for a contemporary art gallery exhibition.' },
  { title: 'Bar LED Fitout', category: 'Nightclubs', desc: 'Complete LED bar and lounge fitout with addressable RGB strips and custom control.' },
  { title: 'Corporate Event', category: 'Events', desc: 'LED staging and lighting design for a large-scale corporate event.' },
]

export default function Portfolio() {
  return (
    <>
      <section style={styles.hero}>
        <div className="container">
          <p className="section-label">Our Work</p>
          <h1 className="section-title" style={{ maxWidth: 700 }}>
            Projects That Speak for Themselves
          </h1>
          <p className="section-subtitle">
            A selection of our LED lighting installations across nightclubs, festivals, brands, and immersive spaces.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {projects.map((p) => (
              <div key={p.title} style={styles.card}>
                <div style={styles.placeholder}>
                  <span style={{ fontSize: '2.5rem' }}>💡</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Photo coming soon</span>
                </div>
                <div style={styles.cardBody}>
                  <span style={styles.category}>{p.category}</span>
                  <h3 style={styles.cardTitle}>{p.title}</h3>
                  <p style={styles.cardDesc}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={styles.cta}>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: 8 }}>
              Want to see more? Follow us on Instagram for our latest work.
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="https://www.instagram.com/lotronelectrical" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Follow on Instagram
              </a>
              <Link to="/contact" className="btn btn-primary">Start Your Project</Link>
            </div>
          </div>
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
  card: {
    background: 'var(--bg-card)',
    borderRadius: 12,
    border: '1px solid var(--border)',
    overflow: 'hidden',
    transition: 'border-color 0.2s',
  },
  placeholder: {
    height: 260,
    background: 'var(--bg-secondary)',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  cardBody: {
    padding: 24,
  },
  category: {
    display: 'inline-block',
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: 1,
    textTransform: 'uppercase' as const,
    color: 'var(--accent)',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: '1.2rem',
    fontWeight: 700,
    marginBottom: 8,
  },
  cardDesc: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    lineHeight: 1.6,
  },
  cta: {
    textAlign: 'center' as const,
    marginTop: 64,
    padding: '48px 0',
    borderTop: '1px solid var(--border)',
  },
}
