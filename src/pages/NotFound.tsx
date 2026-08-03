import { Link } from 'react-router-dom'
import { SECTORS } from '../content/sectors'

/**
 * The page an unknown URL gets.
 *
 * WHY IT IS A REACT PAGE AND NOT A STATIC `public/404.html`. The obvious way to give a static
 * host a 404 is to hand-write one and drop it in `public/`. It would ship unstyled: the
 * stylesheet is a hash-named bundle emitted by the build, so a file written before the build
 * cannot name it. Building the page as a route instead means `vite.config.ts` can render it
 * through the same shell as the ten real pages, with the same CSS and the same navbar and
 * footer, and there is one copy of it rather than two that drift.
 *
 * IT MAKES NO CLAIMS. Charter §6 — this is navigation only. Everything on it is either a link
 * to a page that exists or the phone number already published in the footer and on Contact.
 * An error page is the last place to put a sentence nobody has verified.
 */
export default function NotFound() {
  return (
    <>
      <section style={styles.hero}>
        <div className="container">
          <p className="section-label">Error 404</p>
          <h1 className="section-title">This Page Doesn't Exist</h1>
          <p className="section-subtitle">
            The link may be out of date, or the address may have a typo in it. Everything the
            site does have is one click away below.
          </p>

          <div style={styles.actions}>
            <Link to="/contact" className="btn btn-primary">Get a Free Quote</Link>
            <a href="tel:0468515481" className="btn btn-outline">Call 0468 515 481</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={styles.columns}>
            {/*
              Generated from the same data the sector pages and the footer are, so a sector
              added later cannot be missing from the one page whose entire job is to link to
              everything.
            */}
            <div>
              <h2 style={styles.heading}>Lighting by Sector</h2>
              <ul style={styles.list}>
                {SECTORS.map((sector) => (
                  <li key={sector.path} style={styles.item}>
                    <Link to={sector.path} style={styles.link}>{sector.title}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 style={styles.heading}>Everything Else</h2>
              <ul style={styles.list}>
                <li style={styles.item}><Link to="/" style={styles.link}>Home</Link></li>
                <li style={styles.item}><Link to="/services" style={styles.link}>Services</Link></li>
                <li style={styles.item}><Link to="/portfolio" style={styles.link}>Our Work</Link></li>
                <li style={styles.item}><Link to="/dr-downlight" style={styles.link}>Dr Downlight</Link></li>
                <li style={styles.item}><Link to="/contact" style={styles.link}>Contact Us</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

const styles: Record<string, React.CSSProperties> = {
  hero: {
    // Clears the fixed navbar, as every other hero on the site does.
    paddingTop: 140,
    paddingBottom: 60,
    background: 'var(--bg-secondary)',
  },
  actions: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: 16,
    marginTop: 32,
  },
  columns: {
    display: 'grid',
    // Two columns that collapse below the container's own width rather than at a breakpoint:
    // each column stops shrinking at 260px and the second one wraps under the first.
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: 40,
  },
  heading: {
    fontSize: '0.85rem',
    fontWeight: 700,
    letterSpacing: 1,
    textTransform: 'uppercase' as const,
    marginBottom: 20,
    color: 'var(--text-primary)',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  item: {
    borderTop: '1px solid var(--border)',
  },
  link: {
    display: 'block',
    padding: '16px 0',
    color: 'var(--text-secondary)',
    fontSize: '1rem',
    fontWeight: 600,
  },
}
