import { Link } from 'react-router-dom'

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
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr 1fr',
    gap: 40,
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

// Responsive footer
const css = `
@media (max-width: 768px) {
  footer > div > div:first-child { grid-template-columns: 1fr !important; }
}
`
const s = document.createElement('style')
s.textContent = css
document.head.appendChild(s)
