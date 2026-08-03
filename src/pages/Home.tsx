import { Link } from 'react-router-dom'
import { sectorByTitle } from '../content/sectors'

// These five sectors and this order are a contract — the sector pages are built from them.
const sectors = [
  {
    icon: '🎛️',
    title: 'Nightclubs & Venues',
    desc: 'DMX-controlled bars, pixel-mapped ceilings and washes, programmed into scenes the venue can run itself on a normal night.',
  },
  {
    icon: '🎪',
    title: 'Festivals & Events',
    desc: 'Rigged, powered, programmed and struck on a temporary site — built for tight load-in windows and repeat set-ups.',
  },
  {
    icon: '✨',
    title: 'Brand Activations',
    desc: 'Lighting built to a creative brief and a fixed opening date, for pop-ups, launches and experiential builds.',
  },
  {
    icon: '🍸',
    title: 'Hospitality',
    desc: 'Bars, restaurants and hotels where the light has to look considered at 6pm, hold up at midnight, and be simple for staff to drive.',
  },
  {
    icon: '🏛️',
    title: 'Architectural & Residential',
    desc: 'Facades, feature walls, pools and homes — colour-changing light integrated into the build and controlled from a phone or wall panel.',
  },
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
      {/* Hero — one call to action, above the fold */}
      <section style={styles.hero}>
        <div style={styles.heroOverlay} />
        <div className="container" style={styles.heroContent}>
          <p className="section-label">Custom Lighting Installations</p>
          <h1 style={styles.heroTitle}>
            We Transform Spaces<br />
            With Light
          </h1>
          <p style={styles.heroSub}>
            We design, install and commission custom addressable LED — fixtures, control system
            and programming — as one job, by a licensed electrical contractor. Melbourne based,
            working Australia-wide and internationally.
          </p>
          <div style={styles.heroPills}>
            {sectors.map((s) => (
              <span key={s.title} style={styles.heroPill}>{s.title}</span>
            ))}
          </div>
          <div style={styles.heroCTA}>
            <Link to="/contact" className="btn btn-primary">Get a Free Quote</Link>
          </div>
          {/* No divider glyph — it dangles on its own line once this strip wraps on a phone. */}
          <div style={styles.heroTrust}>
            <a href="tel:0468515481" style={styles.heroPhone}>📞 0468 515 481</a>
            <span style={styles.heroLicense}>REC 32787 — licensed, $20M public liability</span>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <p className="section-label">Who We Build For</p>
          <h2 className="section-title">Five Sectors We Know Well</h2>
          <p className="section-subtitle" style={{ marginBottom: 48 }}>
            The same capability lands differently in each one. Every project runs from concept and
            pre-visualisation through installation to commissioning and handover.
          </p>
          <div style={styles.sectorGrid}>
            {/*
              Matched to its landing page by title, not by index. Both lists are the same five
              in the same order today, but an index match breaks silently the moment one of
              them is reordered, and a title match cannot — `sectors.ts` documents the title
              as a contract for exactly this reason. If a title ever stops matching, the card
              renders as it did before rather than linking somewhere wrong.
            */}
            {sectors.map((s) => {
              const page = sectorByTitle(s.title)
              const body = (
                <>
                  <span style={styles.cardIcon}>{s.icon}</span>
                  <h3 style={styles.cardTitle}>{s.title}</h3>
                  <p style={styles.cardDesc}>{s.desc}</p>
                </>
              )

              return page ? (
                <Link key={s.title} to={page.path} style={styles.cardLink}>
                  {body}
                  <span style={styles.cardCta}>See what we install →</span>
                </Link>
              ) : (
                <div key={s.title} style={styles.card}>
                  {body}
                </div>
              )
            })}
          </div>
          <p style={styles.sectorNote}>
            We work directly with venues and brands, and as the technical build partner behind
            creative agencies and production companies. Much of it is immersive work — interactive
            and responsive installations where the lighting is the experience rather than the
            fitting. For homes and offices that want smart colour control without a custom build,{' '}
            <Link to="/dr-downlight" style={styles.inlineLink}>Dr Downlight</Link> is our RGBW
            downlight upgrade.
          </p>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/services" className="btn btn-outline">Learn More About Our Services</Link>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="section">
        <div className="container" style={styles.expertiseWrap}>
          <p className="section-label">How We Do It</p>
          <h2 className="section-title">A Team of Specialists</h2>
          <p className="section-subtitle" style={{ marginBottom: 32 }}>
            Lighting like this sits across trades — the electrical work, the design, the control
            software and the visuals all have to line up. We cover the lot in house, so the parts
            meet properly instead of at your expense.
          </p>
          <div style={styles.tags}>
            {expertise.map((e) => (
              <span key={e} style={styles.tag}>{e}</span>
            ))}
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
            Our work is for businesses and clients with a creative goal in mind. Based in Melbourne,
            we service Australia and worldwide — with you across sales, pre-visualisation,
            installation and commissioning, and licensed to sign off the electrical work at the end
            of it.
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
            Send us the brief — drawings, a moodboard or a rough idea is enough to quote from.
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

// Shared by the linked card and the unlinked fallback, so the two cannot look different.
const cardBase: React.CSSProperties = {
  // 300px basis, not 260 — at a 1152px container four 260s still fit (1136), which
  // strands a fifth card alone. 300 caps the row at three, so five land as 3+2.
  flex: '1 1 300px',
  maxWidth: 340,
  background: 'var(--bg-card)',
  borderRadius: 12,
  padding: 32,
  border: '1px solid var(--border)',
  transition: 'all 0.2s',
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
    // Must clear the 72px fixed navbar; scales down on short phone viewports so the
    // single CTA and the sector pills stay above the fold.
    paddingTop: 'clamp(100px, 13vh, 130px)',
    paddingBottom: 'clamp(48px, 8vh, 80px)',
  },
  heroTitle: {
    fontSize: 'clamp(2.3rem, 6vw, 4.5rem)',
    fontWeight: 900,
    lineHeight: 1.05,
    marginBottom: 20,
  },
  heroSub: {
    fontSize: '1.05rem',
    color: 'var(--text-secondary)',
    maxWidth: 600,
    lineHeight: 1.65,
    marginBottom: 22,
  },
  heroPills: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: 8,
    maxWidth: 620,
    marginBottom: 28,
  },
  heroPill: {
    border: '1px solid var(--border)',
    borderRadius: 100,
    padding: '5px 12px',
    fontSize: '0.72rem',
    fontWeight: 500,
    letterSpacing: 0.3,
    color: 'var(--text-secondary)',
    whiteSpace: 'nowrap' as const,
  },
  heroCTA: {
    marginBottom: 28,
  },
  heroTrust: {
    display: 'flex',
    alignItems: 'center',
    columnGap: 20,
    rowGap: 6,
    flexWrap: 'wrap' as const,
  },
  heroPhone: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    textDecoration: 'none',
  },
  heroLicense: {
    color: 'var(--text-muted)',
    fontSize: '0.85rem',
  },
  // Flex-wrap, not a grid. Five cards never divide evenly, so the trailing row is always
  // short — centring it reads as deliberate. A grid can't centre a partial last row:
  // `grid-3` gives a left-hung 3+2, and `auto-fit` gives an orphaned 4+1 at 1280px+.
  sectorGrid: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    justifyContent: 'center',
    gap: 32,
  },
  card: cardBase,
  // An <a> is inline by default, so the card has to be told to be a block again. Column
  // flex lets the call to action sit on the baseline of every card in the row: cards in a
  // wrapped flex row stretch to a shared height, so `marginTop: auto` lines them all up
  // however long each description runs.
  cardLink: {
    ...cardBase,
    display: 'flex',
    flexDirection: 'column' as const,
  },
  cardCta: {
    marginTop: 'auto',
    paddingTop: 18,
    color: 'var(--accent)',
    fontSize: '0.85rem',
    fontWeight: 600,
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
  sectorNote: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    lineHeight: 1.8,
    maxWidth: 780,
    margin: '40px auto 0',
    textAlign: 'center' as const,
  },
  inlineLink: {
    color: 'var(--accent)',
    textDecoration: 'underline',
    textUnderlineOffset: 3,
  },
  expertiseWrap: {
    maxWidth: 780,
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
