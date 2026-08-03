import { Link } from 'react-router-dom'
import { SECTORS } from '../content/sectors'

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div className="container">
        <div style={styles.grid}>
          <div>
            <div style={styles.logo}>
              <span style={styles.logoMark}>L</span>
              <span style={{ fontWeight: 800, letterSpacing: 3 }}>LOTRON</span>
            </div>
            <p style={styles.desc}>
              Melbourne-based electrical contractor specialising in addressable LED projects.
              Residential, commercial, industrial &amp; events.
            </p>
            <p style={styles.license}>REC: 32787</p>
          </div>

          {/*
            Every page on the site carries the footer, so this is the one place all five
            sector pages are linked from regardless of where a visitor landed. Generated from
            the same data the pages are, so a sector cannot exist without a link to it.
          */}
          <div>
            <h4 style={styles.heading}>Sectors</h4>
            {SECTORS.map((sector) => (
              <Link key={sector.path} to={sector.path} style={styles.link}>
                {sector.shortLabel}
              </Link>
            ))}
          </div>

          <div>
            <h4 style={styles.heading}>Services</h4>
            <Link to="/services" style={styles.link}>Custom LED Lighting</Link>
            <Link to="/dr-downlight" style={styles.link}>Dr Downlight</Link>
            <Link to="/portfolio" style={styles.link}>Our Work</Link>
          </div>

          <div>
            <h4 style={styles.heading}>Company</h4>
            <Link to="/contact" style={styles.link}>Contact Us</Link>
            <a href="https://www.instagram.com/lotronelectrical" target="_blank" rel="noopener noreferrer" style={styles.link}>Instagram</a>
            <a href="https://www.facebook.com/lotronelectrical" target="_blank" rel="noopener noreferrer" style={styles.link}>Facebook</a>
          </div>

          <div>
            <h4 style={styles.heading}>Get in Touch</h4>
            <a href="tel:0468515481" style={styles.link}>0468 515 481</a>
            <a href="mailto:info@lotronelectrical.com" style={styles.link}>info@lotronelectrical.com</a>
            <p style={{ ...styles.link, cursor: 'default' }}>Melbourne, Australia</p>
          </div>
        </div>

        <div style={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Lotron Electrical. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

const styles: Record<string, React.CSSProperties> = {
  footer: {
    borderTop: '1px solid var(--border)',
    padding: '60px 0 30px',
    background: 'var(--bg-secondary)',
  },
  grid: {
    // Five columns now the sectors are here. The brand column keeps a wider share but not
    // the old 2fr — at five columns that left the link columns too narrow for a label like
    // "Architectural & Residential" to sit on one line.
    display: 'grid',
    gridTemplateColumns: '1.6fr 1fr 1fr 1fr 1fr',
    gap: 32,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
    fontSize: '1.1rem',
  },
  logoMark: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    borderRadius: 6,
    background: 'var(--accent)',
    color: '#000',
    fontWeight: 900,
  },
  desc: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    lineHeight: 1.7,
    marginBottom: 12,
  },
  license: {
    color: 'var(--text-muted)',
    fontSize: '0.8rem',
  },
  heading: {
    fontSize: '0.85rem',
    fontWeight: 700,
    letterSpacing: 1,
    textTransform: 'uppercase' as const,
    marginBottom: 16,
    color: 'var(--text-primary)',
  },
  link: {
    display: 'block',
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    marginBottom: 10,
    transition: 'color 0.2s',
  },
  bottom: {
    borderTop: '1px solid var(--border)',
    marginTop: 40,
    paddingTop: 24,
    textAlign: 'center' as const,
    color: 'var(--text-muted)',
    fontSize: '0.8rem',
  },
}

// Responsive footer. The 1024px tier is new with the fifth column: five columns fit a
// desktop container but crush into wrapped two-word labels on a tablet.
const css = `
@media (max-width: 1024px) {
  footer > div > div:first-child { grid-template-columns: repeat(3, 1fr) !important; }
}
@media (max-width: 768px) {
  footer > div > div:first-child { grid-template-columns: 1fr !important; }
}
`
const s = document.createElement('style')
s.textContent = css
document.head.appendChild(s)
