import { Link } from 'react-router-dom'
import EnquiryForm from '../components/EnquiryForm'
import { SECTORS, type Sector as SectorContent } from '../content/sectors'

/**
 * One layout, five pages. The words come from `content/sectors.ts`; nothing sector-specific
 * is hard-coded here, which is what stops the five drifting apart as they get edited.
 *
 * THESE ARE AD DESTINATIONS, so the page is ordered for someone who arrived cold and is
 * deciding whether to enquire — promise, then what the work actually is, then the objections
 * that stop people enquiring, then the form. The form is on the page rather than a click away
 * at /contact: sending paid traffic through an extra navigation step to reach the only
 * conversion point on the site loses a share of it for no reason.
 *
 * The form is given `defaultSector`, so a lead from this page reaches Citadel already
 * attributed to the sector rather than needing the visitor to re-state what they just clicked.
 */

const PHONE_DISPLAY = '0468 515 481'
const PHONE_HREF = 'tel:0468515481'

export default function Sector({ content }: { content: SectorContent }) {
  const others = SECTORS.filter((s) => s.path !== content.path)

  return (
    <>
      {/* Hero — the promise, the sector language, and the two ways to act on it */}
      <section style={styles.hero}>
        <div style={styles.heroGlow} />
        <div className="container" style={styles.heroInner}>
          <p className="section-label">
            {content.icon} {content.title}
          </p>
          <h1 style={styles.h1}>{content.headline}</h1>
          <p style={styles.intro}>{content.intro}</p>

          {/* The sector's own search language, shown as what the page covers rather than
              appended to the bottom of it. Same pill treatment as the homepage hero. */}
          <div style={styles.pills}>
            {content.searchLanguage.map((phrase) => (
              <span key={phrase} style={styles.pill}>
                {phrase}
              </span>
            ))}
          </div>

          <div style={styles.heroActions}>
            <a href="#enquire" className="btn btn-primary">
              Get a Free Quote
            </a>
            <a href={PHONE_HREF} className="btn btn-outline">
              Call {PHONE_DISPLAY}
            </a>
          </div>

          <p style={styles.trust}>
            REC 32787 — licensed electrical contractor, $20M public liability. Melbourne based,
            working Australia-wide and internationally.
          </p>
        </div>
      </section>

      {/* Scope — the substance */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <p className="section-label">What's Involved</p>
          <h2 className="section-title">What we install, and what we hand over</h2>
          <p className="section-subtitle" style={{ marginBottom: 48 }}>
            Fixtures, control and programming are one job here. We design it, install it under
            our own electrical licence, commission it and show your people how to run it.
          </p>

          <div style={styles.scopeList}>
            {content.scope.map((item, i) => (
              <div key={item.title} style={styles.scopeItem}>
                <span style={styles.scopeNum}>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 style={styles.scopeTitle}>{item.title}</h3>
                  <p style={styles.scopeDetail}>{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Constraints — the part that reads as experience rather than marketing */}
      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <p className="section-label">Before You Brief It</p>
          <h2 className="section-title">{content.constraintsTitle}</h2>
          <ul style={styles.constraintList}>
            {content.constraints.map((c) => (
              <li key={c} style={styles.constraint}>
                <span style={styles.bullet}>—</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQs — the objections that stop an enquiry */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <p className="section-label">Common Questions</p>
          <h2 className="section-title" style={{ marginBottom: 40 }}>
            What people ask us first
          </h2>
          <div style={styles.faqList}>
            {content.faqs.map((faq) => (
              <div key={faq.q} style={styles.faq}>
                <h3 style={styles.faqQ}>{faq.q}</h3>
                <p style={styles.faqA}>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The conversion point */}
      <section className="section" id="enquire" style={{ scrollMarginTop: 72 }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <p className="section-label">Get a Quote</p>
          <h2 className="section-title">Tell us about the project</h2>
          <p className="section-subtitle" style={{ marginBottom: 12 }}>
            {content.closing}
          </p>
          <p style={styles.formNote}>
            We reply within 24 hours. Or call{' '}
            <a href={PHONE_HREF} style={styles.inlineLink}>
              {PHONE_DISPLAY}
            </a>{' '}
            if it is easier.
          </p>
          <EnquiryForm defaultSector={content.title} />
        </div>
      </section>

      {/* Cross-links — a visitor who landed on the wrong one should not have to go back */}
      <section style={styles.otherWrap}>
        <div className="container">
          <p className="section-label" style={{ textAlign: 'center' }}>
            Other Sectors
          </p>
          <div style={styles.otherGrid}>
            {others.map((s) => (
              <Link key={s.path} to={s.path} style={styles.otherCard}>
                <span style={styles.otherIcon}>{s.icon}</span>
                <span style={styles.otherTitle}>{s.shortLabel}</span>
              </Link>
            ))}
          </div>
          <p style={styles.otherNote}>
            Not sure which one fits?{' '}
            <Link to="/contact" style={styles.inlineLink}>
              Describe it to us
            </Link>{' '}
            and we will tell you.
          </p>
        </div>
      </section>
    </>
  )
}

const styles: Record<string, React.CSSProperties> = {
  hero: {
    position: 'relative',
    // Clears the 72px fixed navbar. Scales down on short phone viewports so the headline
    // and at least one call to action stay above the fold.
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
    marginBottom: 22,
  },
  pills: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: 8,
    maxWidth: 720,
    marginBottom: 28,
  },
  pill: {
    border: '1px solid var(--border)',
    borderRadius: 100,
    padding: '5px 12px',
    fontSize: '0.72rem',
    fontWeight: 500,
    letterSpacing: 0.3,
    color: 'var(--text-secondary)',
  },
  heroActions: {
    display: 'flex',
    gap: 14,
    flexWrap: 'wrap' as const,
    marginBottom: 24,
  },
  trust: {
    color: 'var(--text-muted)',
    fontSize: '0.85rem',
    lineHeight: 1.7,
    maxWidth: 620,
  },
  scopeList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 28,
    maxWidth: 900,
  },
  scopeItem: {
    display: 'flex',
    gap: 20,
    alignItems: 'flex-start',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    padding: 28,
  },
  scopeNum: {
    color: 'var(--accent)',
    fontWeight: 900,
    fontSize: '1.1rem',
    lineHeight: 1.5,
    flexShrink: 0,
  },
  scopeTitle: {
    fontSize: '1.15rem',
    fontWeight: 700,
    marginBottom: 8,
  },
  scopeDetail: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    lineHeight: 1.75,
  },
  constraintList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 16,
    marginTop: 8,
  },
  constraint: {
    display: 'flex',
    gap: 14,
    color: 'var(--text-secondary)',
    fontSize: '1rem',
    lineHeight: 1.75,
  },
  bullet: {
    color: 'var(--accent)',
    fontWeight: 700,
    flexShrink: 0,
  },
  faqList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 20,
  },
  faq: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    padding: 28,
  },
  faqQ: {
    fontSize: '1.05rem',
    fontWeight: 700,
    marginBottom: 10,
  },
  faqA: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    lineHeight: 1.75,
  },
  formNote: {
    color: 'var(--text-muted)',
    fontSize: '0.9rem',
    marginBottom: 32,
  },
  inlineLink: {
    color: 'var(--accent)',
    fontWeight: 600,
    textDecoration: 'underline',
    textUnderlineOffset: 3,
  },
  otherWrap: {
    padding: '64px 0',
    borderTop: '1px solid var(--border)',
    background: 'var(--bg-secondary)',
  },
  otherGrid: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    justifyContent: 'center',
    gap: 16,
    marginTop: 24,
  },
  otherCard: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 100,
    padding: '10px 20px',
    fontSize: '0.9rem',
    fontWeight: 600,
    color: 'var(--text-secondary)',
    transition: 'all 0.2s',
  },
  otherIcon: {
    fontSize: '1.1rem',
  },
  otherTitle: {
    whiteSpace: 'nowrap' as const,
  },
  otherNote: {
    textAlign: 'center' as const,
    color: 'var(--text-muted)',
    fontSize: '0.9rem',
    marginTop: 28,
  },
}
