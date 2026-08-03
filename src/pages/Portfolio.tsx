import { Link } from 'react-router-dom'
import { SECTORS } from '../content/sectors'
import { publishedCaseStudies } from '../content/case-studies'

/**
 * The portfolio. DEM-03.
 *
 * SIX INVENTED PROJECTS USED TO LIVE HERE, hard-coded into this file — "Nightclub LED Ceiling",
 * "Festival Main Stage", "Retail Brand Activation" and three more, each with a description of
 * work performed, published under "Projects That Speak for Themselves". They came from the
 * original site template, not from Lloyd. charter.md §6: a fabricated installation, a made-up
 * client or an invented outcome on a real licensed contractor's website is a legal and
 * reputational exposure, not a copy problem. They are gone.
 *
 * What replaces them is the structure with no invented proof in it. The page renders whatever
 * is in `content/case-studies.ts` and nothing else, so publishing a real installation is a data
 * edit rather than a code change, and there is no path by which a card appears without a
 * photograph behind it.
 *
 * TWO BRANCHES, BOTH REAL. Today the list is empty and the page is honest about that while
 * still doing its job — a visitor who came looking for proof is routed to the five sector pages
 * (which is where "what we actually install" now lives) and to the enquiry form, rather than
 * hitting a dead end. The day photographs arrive the same page becomes the published grid. Both
 * branches were rendered and checked at a phone viewport before this shipped (charter §3).
 */

const PHONE_DISPLAY = '0468 515 481'
const PHONE_HREF = 'tel:0468515481'
const INSTAGRAM = 'https://www.instagram.com/lotronelectrical'

export default function Portfolio() {
  const published = publishedCaseStudies()
  const hasWork = published.length > 0

  return (
    <>
      {/* Hero. The copy differs by branch because the honest thing to say differs by branch —
          a headline claiming a body of published work would be false on the empty page. */}
      <section style={styles.hero}>
        <div style={styles.heroGlow} />
        <div className="container" style={styles.heroInner}>
          <p className="section-label">Our Work</p>
          {hasWork ? (
            <>
              <h1 style={styles.h1}>Installations We Have Built</h1>
              <p style={styles.intro}>
                What was installed, what it did for the client, and the sector it belongs to.
                Every project links through to what that kind of installation involves.
              </p>
            </>
          ) : (
            <>
              <h1 style={styles.h1}>Photographs of our installations are on their way</h1>
              <p style={styles.intro}>
                This page will hold real Lotron installations — the photograph, what we installed
                and what it did. We would rather leave it empty than fill it with stock imagery or
                work that is not ours. Until it is up, the most useful thing we can show you is
                exactly what an install in your sector involves.
              </p>
            </>
          )}
        </div>
      </section>

      {hasWork ? (
        /* Published work. One card per installation: the photograph, a badge that links to the
           installation's sector page, what was installed and the outcome. */
        <section className="section">
          <div className="container">
            <div className="grid-2">
              {published.map(({ study, sector }) => (
                <article key={study.slug} id={study.slug} style={styles.card}>
                  <img
                    src={study.photo.src}
                    alt={study.photo.alt}
                    style={styles.photo}
                    loading="lazy"
                  />
                  <div style={styles.cardBody}>
                    {/* Inline colour on purpose: `a { color: inherit }` in index.css would
                        otherwise take this badge back to body text and it would stop reading
                        as a link. */}
                    <Link to={sector.path} style={styles.badge}>
                      <span aria-hidden="true">{sector.icon}</span>
                      {sector.shortLabel}
                      <span aria-hidden="true" style={styles.badgeArrow}>
                        →
                      </span>
                    </Link>
                    <h2 style={styles.cardTitle}>{study.title}</h2>

                    <p style={styles.fieldLabel}>What we installed</p>
                    <p style={styles.fieldBody}>{study.installed}</p>

                    <p style={styles.fieldLabel}>The outcome</p>
                    <p style={styles.fieldBody}>{study.outcome}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : (
        /* The empty state. Not a placeholder grid pretending to be work — a route onward.
           Deliberately compact rather than a second copy of the homepage's sector section. */
        <section className="section">
          <div className="container">
            <p className="section-label">Where To Start</p>
            <h2 className="section-title">What we install, by sector</h2>
            <p className="section-subtitle" style={{ marginBottom: 40 }}>
              Each of these covers the scope of the work, what makes that sector different, and
              the questions people ask us before they brief a job.
            </p>

            <div style={styles.sectorGrid}>
              {SECTORS.map((s) => (
                <Link key={s.path} to={s.path} style={styles.sectorCard}>
                  <span style={styles.sectorIcon} aria-hidden="true">
                    {s.icon}
                  </span>
                  <span style={styles.sectorTitle}>{s.shortLabel}</span>
                  <span style={styles.sectorLink}>See what's involved →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Shared close. Instagram is where work actually gets posted today, so it is the honest
          answer to "can I see something" on the empty branch and still useful on the full one. */}
      <section style={styles.ctaWrap}>
        <div className="container" style={styles.cta}>
          <h2 style={styles.ctaTitle}>
            {hasWork ? 'Want to see more?' : 'Want to see the work?'}
          </h2>
          <p style={styles.ctaText}>
            We post installations to Instagram as they go in. Or tell us about your project and we
            will show you work relevant to it — call{' '}
            <a href={PHONE_HREF} style={styles.inlineLink}>
              {PHONE_DISPLAY}
            </a>{' '}
            or send us the brief.
          </p>
          <div style={styles.ctaActions}>
            <a
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              Follow on Instagram
            </a>
            <Link to="/contact" className="btn btn-primary">
              Start Your Project
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

const styles: Record<string, React.CSSProperties> = {
  hero: {
    position: 'relative',
    // Same clamp as the sector pages: clears the 72px fixed navbar and still leaves the
    // headline above the fold on a short phone viewport.
    paddingTop: 'clamp(104px, 13vh, 140px)',
    paddingBottom: 'clamp(48px, 7vh, 72px)',
    background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 55%, #0a0a0a 100%)',
    overflow: 'hidden',
  },
  heroGlow: {
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(ellipse at 25% 45%, rgba(0,212,255,0.09) 0%, transparent 62%)',
  },
  heroInner: {
    position: 'relative',
    zIndex: 1,
  },
  h1: {
    fontSize: 'clamp(2rem, 5vw, 3.4rem)',
    fontWeight: 900,
    lineHeight: 1.08,
    marginBottom: 18,
    maxWidth: 900,
  },
  intro: {
    fontSize: '1.05rem',
    color: 'var(--text-secondary)',
    maxWidth: 660,
    lineHeight: 1.7,
  },
  card: {
    background: 'var(--bg-card)',
    borderRadius: 12,
    border: '1px solid var(--border)',
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: 260,
    objectFit: 'cover' as const,
    background: 'var(--bg-secondary)',
  },
  cardBody: {
    padding: 28,
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    border: '1px solid var(--border)',
    borderRadius: 100,
    padding: '6px 14px',
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: 0.5,
    // Cyan on the near-black card, not body grey — this is the link to the sector page.
    color: 'var(--accent)',
    background: 'rgba(0, 212, 255, 0.08)',
    marginBottom: 14,
  },
  badgeArrow: {
    fontWeight: 400,
  },
  cardTitle: {
    fontSize: '1.35rem',
    fontWeight: 700,
    lineHeight: 1.25,
    marginBottom: 18,
  },
  fieldLabel: {
    fontSize: '0.7rem',
    fontWeight: 700,
    letterSpacing: 1.5,
    textTransform: 'uppercase' as const,
    color: 'var(--text-muted)',
    marginBottom: 6,
  },
  fieldBody: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    lineHeight: 1.7,
    marginBottom: 18,
  },
  sectorGrid: {
    display: 'grid',
    // Wraps to one column on a phone without needing a media query, and fills the row on
    // desktop regardless of the five not dividing evenly.
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: 20,
  },
  sectorCard: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 10,
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    padding: 28,
  },
  sectorIcon: {
    fontSize: '1.8rem',
    lineHeight: 1,
  },
  sectorTitle: {
    fontSize: '1.1rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  sectorLink: {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: 'var(--accent)',
  },
  ctaWrap: {
    padding: '72px 0',
    borderTop: '1px solid var(--border)',
    background: 'var(--bg-secondary)',
  },
  cta: {
    textAlign: 'center' as const,
    maxWidth: 640,
  },
  ctaTitle: {
    fontSize: 'clamp(1.5rem, 3vw, 2rem)',
    fontWeight: 800,
    marginBottom: 14,
  },
  ctaText: {
    color: 'var(--text-secondary)',
    fontSize: '1rem',
    lineHeight: 1.7,
    marginBottom: 28,
  },
  ctaActions: {
    display: 'flex',
    gap: 16,
    justifyContent: 'center',
    flexWrap: 'wrap' as const,
  },
  inlineLink: {
    color: 'var(--accent)',
    fontWeight: 600,
    textDecoration: 'underline',
    textUnderlineOffset: 3,
  },
}
