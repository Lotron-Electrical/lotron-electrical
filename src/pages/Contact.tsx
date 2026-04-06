import { useState, type FormEvent } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    // TODO: Wire up to Formspree, Resend, or custom API
    // For now, construct mailto fallback
    const subject = encodeURIComponent(`Quote Request: ${form.service || 'General Enquiry'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service}\n\n${form.message}`
    )
    window.location.href = `mailto:info@lotronelectrical.com?subject=${subject}&body=${body}`
    setStatus('sent')
  }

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
        <div className="container" style={styles.grid}>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.row}>
              <div style={styles.field}>
                <label style={styles.label}>Name *</label>
                <input
                  required
                  style={styles.input}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Email *</label>
                <input
                  required
                  type="email"
                  style={styles.input}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div style={styles.row}>
              <div style={styles.field}>
                <label style={styles.label}>Phone</label>
                <input
                  style={styles.input}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="04XX XXX XXX"
                />
              </div>
              <div style={styles.field}>
                <label style={styles.label}>Service</label>
                <select
                  style={styles.input}
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option value="">Select a service</option>
                  <option value="Custom LED Lighting">Custom LED Lighting</option>
                  <option value="Dr Downlight">Dr Downlight</option>
                  <option value="Nightclub Installation">Nightclub Installation</option>
                  <option value="Festival / Event">Festival / Event</option>
                  <option value="Brand Activation">Brand Activation</option>
                  <option value="Immersive Installation">Immersive Installation</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Tell us about your project *</label>
              <textarea
                required
                rows={5}
                style={{ ...styles.input, resize: 'vertical' as const }}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Describe your space, what you're looking for, and any budget or timeline details..."
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Opening Email Client...' : 'Send Enquiry'}
            </button>

            {status === 'sent' && (
              <p style={{ color: 'var(--accent)', fontSize: '0.9rem', marginTop: 12 }}>
                Your email client should open. If it doesn't, email us directly at info@lotronelectrical.com
              </p>
            )}
          </form>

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
  grid: {
    display: 'grid',
    gridTemplateColumns: '1.5fr 1fr',
    gap: 60,
    alignItems: 'start',
  },
  form: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 20,
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: 20,
  },
  field: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 6,
  },
  label: {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: 'var(--text-secondary)',
  },
  input: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    padding: '12px 16px',
    color: 'var(--text-primary)',
    fontSize: '0.95rem',
    fontFamily: 'inherit',
    outline: 'none',
    transition: 'border-color 0.2s',
    width: '100%',
  },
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
