import EnquiryForm from '../components/EnquiryForm'

export default function Contact() {
  return (
    <>
      <section style={styles.hero}>
        <div className="container">
          <p className="section-label">Contact Us</p>
          <h1 className="section-title">Let's Talk About Your Project</h1>
          <p className="section-subtitle">
            Get a free quote — we typically respond within 24 hours.
          </p>
        </div>
      </section>

      <section className="section">
        {/* `.contact-grid` is in index.css, not here. It has to collapse to one column on a
            phone, and a media query cannot override an inline style — which is exactly how
            this page shipped with a 120px-wide form and its sidebar off the right edge. */}
        <div className="container contact-grid">
          <EnquiryForm />

          <div style={styles.sidebar}>
            <div style={styles.sidebarCard}>
              <h3 style={styles.sidebarTitle}>Call Us</h3>
              <a href="tel:0468515481" style={styles.sidebarLink}>0468 515 481</a>
              <p style={styles.sidebarNote}>Mon–Fri, 8am–6pm AEST</p>
            </div>

            <div style={styles.sidebarCard}>
              <h3 style={styles.sidebarTitle}>Email</h3>
              <a href="mailto:info@lotronelectrical.com" style={styles.sidebarLink}>info@lotronelectrical.com</a>
              <p style={styles.sidebarNote}>We reply within 24 hours</p>
            </div>

            <div style={styles.sidebarCard}>
              <h3 style={styles.sidebarTitle}>Location</h3>
              <p style={styles.sidebarLink}>Melbourne, Victoria</p>
              <p style={styles.sidebarNote}>Servicing all of Australia + international</p>
            </div>

            <div style={styles.sidebarCard}>
              <h3 style={styles.sidebarTitle}>Follow Us</h3>
              <div style={{ display: 'flex', gap: 16 }}>
                <a href="https://www.instagram.com/lotronelectrical" target="_blank" rel="noopener noreferrer" style={styles.sidebarLink}>Instagram</a>
                <a href="https://www.facebook.com/lotronelectrical" target="_blank" rel="noopener noreferrer" style={styles.sidebarLink}>Facebook</a>
              </div>
            </div>

            <div style={{ ...styles.sidebarCard, background: 'rgba(0,212,255,0.05)', borderColor: 'rgba(0,212,255,0.2)' }}>
              <h3 style={styles.sidebarTitle}>Licensed & Insured</h3>
              <p style={styles.sidebarNote}>REC: 32787</p>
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
  // The two-column grid is `.contact-grid` in index.css, not here (DEM-13).
  // The form's own styles moved to components/EnquiryForm.tsx with the form.
  sidebar: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 16,
  },
  sidebarCard: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    padding: 24,
  },
  sidebarTitle: {
    fontSize: '0.85rem',
    fontWeight: 700,
    letterSpacing: 1,
    textTransform: 'uppercase' as const,
    marginBottom: 8,
    color: 'var(--text-primary)',
  },
  sidebarLink: {
    color: 'var(--accent)',
    fontSize: '1rem',
    fontWeight: 600,
    textDecoration: 'none',
  },
  sidebarNote: {
    color: 'var(--text-muted)',
    fontSize: '0.85rem',
    marginTop: 4,
  },
}
