import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Services' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/dr-downlight', label: 'Dr Downlight' },
  { path: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  // Any route change closes the menu, including the phone's back gesture: the Navbar outlives
  // every page, and a plain boolean left the menu open on the page a back swipe landed on.
  // The path it was opened on is cleared (not just compared) the moment the path differs, so
  // coming back to that page later never reopens it. Adjusting state during render on a
  // changed input is React's documented pattern and avoids a frame of open sheet.
  const [openOn, setOpenOn] = useState<string | null>(null)
  if (openOn !== null && openOn !== pathname) setOpenOn(null)
  const open = openOn === pathname
  const setOpen = (v: boolean) => setOpenOn(v ? pathname : null)

  // While open: the page behind does not scroll under the sheet, Escape closes it, and
  // widening past the phone breakpoint (rotation) closes it, because the burger that would
  // close it is hidden at that width.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenOn(null)
    }
    const wide = window.matchMedia('(min-width: 769px)')
    const onWide = () => {
      if (wide.matches) setOpenOn(null)
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    // `backdrop-filter` makes the nav the containing block of any `position: fixed` child, so
    // the open panel (fixed, top 72, bottom 0) was sized against the 72px bar instead of the
    // screen: an 80px sheet with the links spilling over the page. The filter is dropped while
    // the menu is open (the sheet hides the page anyway) so the panel is fixed to the viewport.
    <nav style={{ ...styles.nav, ...(open ? styles.navOpen : {}) }}>
      <div className="container" style={styles.inner}>
        <Link to="/" style={styles.logo} onClick={() => setOpen(false)}>
          <span style={styles.logoMark}>L</span>
          <span>LOTRON</span>
        </Link>

        <div style={{ ...styles.links, ...(open ? styles.linksOpen : {}) }}>
          {navLinks.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              onClick={() => setOpen(false)}
              style={{
                ...styles.link,
                ...(pathname === l.path ? styles.linkActive : {}),
              }}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/contact" className="btn btn-primary" onClick={() => setOpen(false)} style={{ fontSize: '0.85rem', padding: '10px 24px' }}>
            Get a Quote
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          style={styles.burger}
          aria-label="Menu"
          aria-expanded={open}
        >
          <span style={{ ...styles.burgerLine, ...(open ? { transform: 'rotate(45deg) translate(5px, 5px)' } : {}) }} />
          <span style={{ ...styles.burgerLine, ...(open ? { opacity: 0 } : {}) }} />
          <span style={{ ...styles.burgerLine, ...(open ? { transform: 'rotate(-45deg) translate(5px, -5px)' } : {}) }} />
        </button>
      </div>
    </nav>
  )
}

const styles: Record<string, React.CSSProperties> = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    background: 'rgba(10, 10, 10, 0.9)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid var(--border)',
  },
  navOpen: {
    backdropFilter: 'none',
    background: 'var(--bg-primary)',
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 72,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    fontSize: '1.2rem',
    fontWeight: 800,
    letterSpacing: 3,
  },
  logoMark: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 36,
    height: 36,
    borderRadius: 8,
    background: 'var(--accent)',
    color: '#000',
    fontWeight: 900,
    fontSize: '1.1rem',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: 32,
  },
  linksOpen: {
    display: 'flex',
    flexDirection: 'column' as const,
    position: 'fixed' as const,
    top: 72,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'var(--bg-primary)',
    padding: 40,
    gap: 24,
    alignItems: 'flex-start',
    // A short landscape screen cannot fit every link; the sheet scrolls instead of trapping
    // the last ones off the bottom.
    overflowY: 'auto' as const,
  },
  link: {
    fontSize: '0.9rem',
    fontWeight: 500,
    color: 'var(--text-secondary)',
    transition: 'color 0.2s',
  },
  linkActive: {
    color: 'var(--accent)',
  },
  burger: {
    display: 'none',
    flexDirection: 'column' as const,
    gap: 5,
    background: 'none',
    border: 'none',
    padding: 4,
  },
  burgerLine: {
    display: 'block',
    width: 24,
    height: 2,
    background: '#fff',
    transition: 'all 0.3s',
  },
}

// Mobile styles via media query in CSS
const mobileCSS = `
@media (max-width: 768px) {
  nav button[aria-label="Menu"] { display: flex !important; }
  nav > div > div:last-of-type:not([style*="fixed"]) { display: none !important; }
}
`
const styleTag = document.createElement('style')
styleTag.textContent = mobileCSS
document.head.appendChild(styleTag)
