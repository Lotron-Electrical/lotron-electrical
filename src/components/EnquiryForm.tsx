import { useState, type FormEvent } from 'react'
import { SECTORS as SECTOR_PAGES } from '../content/sectors'
import { readAttribution } from '../lib/attribution'
import { OTHER_ENQUIRY_TYPES, TIMELINES, qualify } from '../lib/qualification'

/**
 * The site's lead capture. Posts to Citadel's public quote-request endpoint, which is the
 * only part of Citadel a page on this origin is allowed to call.
 *
 * THE ENDPOINT IS AN ENV VAR, NOT A CONSTANT. Going live has to be a config change on this
 * site and nothing else: point VITE_LEAD_ENDPOINT at the deployed host and the form is
 * live. Citadel already allows this origin by default, so no change is needed on that side.
 *
 * WHEN IT IS UNSET THE FORM STILL WORKS. An unconfigured build falls back to the mailto it
 * used before, because a contact form that silently goes nowhere is worse than one that
 * opens an email client. Every call-to-action on this site points here, so this is the only
 * place traffic converts.
 *
 * THE CONTRACT IS CITADEL'S, NOT OURS. publicQuoteRequestSchema requires `name` and
 * `phone`; `email` is optional and accepts "". `phone` being required is why it is a
 * required field below — it was optional here while the endpoint rejected a lead without
 * one, which would have failed every submission that left it blank.
 *
 * IT ALSO CARRIES THE ATTRIBUTION. `utmSource`/`utmMedium`/`utmCampaign` come from
 * `readAttribution()`, not from this form and not from the current URL — see
 * `lib/attribution.ts` for why the landing URL is the only place they exist. Nothing about
 * them is user-visible or user-editable, and nothing about them can fail a submission.
 *
 * AND IT CARRIES THE QUALIFICATION. DEM-15: the two selects below are two of the four
 * questions Citadel's call order is computed from, and their answers are translated into
 * Citadel's enumerations by `lib/qualification.ts` before they are posted. That translation
 * is deliberately not inline here — it is seven sector options onto six values and five
 * timelines onto four, with three judgements in it that are worth reading before they are
 * changed. What matters at this end is that `qualify()` cannot fail a submission and never
 * guesses: an option it has no honest mapping for sends nothing for that field.
 */

/**
 * The five sectors and this order are a contract. It used to be a literal repeated here and
 * kept in step by comment; it is now derived from the sector pages, so the option values and
 * the pages that pre-select them cannot drift apart.
 */
const SECTORS = SECTOR_PAGES.map((s) => s.title)

/**
 * `OTHER_ENQUIRY_TYPES` and `TIMELINES` used to be declared here. They now live in
 * `lib/qualification.ts`, beside the table that says what each option means to Citadel, so
 * that an option cannot be added in one file and go unmapped in the other. The five sector
 * titles above stay where they are: `content/sectors.ts` owns those, because the sector pages
 * pre-select by matching them.
 */

const PHONE = '0468 515 481'
const EMAIL = 'info@lotronelectrical.com'

const EMPTY = { name: '', phone: '', email: '', sector: '', timeline: '', message: '' }

type Status = 'idle' | 'sending' | 'sent' | 'error'

/**
 * `defaultSector` lets a sector landing page hand the form the sector the visitor already
 * chose by arriving there, so a lead reaches Citadel attributed without the visitor
 * re-stating it. It must be one of the `SECTORS` values above or the select falls back to
 * "Select a sector" — silently, since an unmatched `value` on a controlled select does not
 * error. Clearing after a successful send returns to this sector, not to blank.
 */
export default function EnquiryForm({ defaultSector = '' }: { defaultSector?: string } = {}) {
  const blank = { ...EMPTY, sector: defaultSector }
  const [form, setForm] = useState(blank)
  const [status, setStatus] = useState<Status>('idle')

  const endpoint = import.meta.env.VITE_LEAD_ENDPOINT

  const set = (field: keyof typeof EMPTY) => (value: string) =>
    setForm((current) => ({ ...current, [field]: value }))

  /**
   * The sector and the message are one field to Citadel; keep the sector legible in it.
   *
   * STILL DONE, EVEN THOUGH `sector` NOW HAS ITS OWN COLUMN (DEM-15). The column stores which
   * of Citadel's six values this is; the line here stores what the visitor actually picked,
   * and the two are not the same fact. Three of the seven options collapse into `event`, and
   * two map to nothing at all — for those two this line is the only record of the answer, and
   * it is what lets the owner set the column by hand from the lead page.
   */
  const describe = () =>
    `${form.sector ? `Sector: ${form.sector}\n\n` : ''}${form.message}`.trim()

  /**
   * The attribution is deliberately absent from this body. The customer sends this email from
   * their own client and can read every line of it; a campaign code in there is confusing to
   * them and worth nothing to us, since a mailto lead never reaches the leads table anyway.
   */
  const openMailClient = () => {
    const subject = encodeURIComponent(`Quote Request: ${form.sector || 'General Enquiry'}`)
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Phone: ${form.phone}`,
        `Email: ${form.email || '(not given)'}`,
        `Sector: ${form.sector || '(not given)'}`,
        `Timeline: ${form.timeline || '(not given)'}`,
        '',
        form.message,
      ].join('\n'),
    )
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    // No endpoint configured — this build is not pointed at Citadel yet.
    if (!endpoint) {
      openMailClient()
      setStatus('sent')
      return
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          description: describe(),
          // STILL SENT, AND STILL THE TIMELINE (DEM-15). `urgency` is free text on Citadel's
          // side: it is appended to the description and printed in the owner's alert, which is
          // the only channel where 'I have a fixed date' survives — that option maps to no
          // timeframe, so this line is what tells the person holding the phone anything at all
          // about when. Citadel means "how fast should somebody ring back" by the same word on
          // its own form, and the two meanings are a real collision; resolving it is SAL-22's
          // job, on both sides at once, and dropping this field here first would take the
          // information away before anywhere else carried it.
          urgency: form.timeline,
          // The two selects above, in Citadel's words rather than ours, so they land in the
          // columns the call order is computed from instead of arriving as prose. Spread the
          // same way the attribution is: always both keys, null for an option with no honest
          // mapping. See lib/qualification.ts.
          ...qualify(form.sector, form.timeline),
          // Read at submit rather than at render: the form can be mounted before the visitor
          // has arrived from anywhere in particular, and this is the last honest moment.
          ...readAttribution(),
        }),
      })

      if (!res.ok) {
        // The body is for us, not for the customer: it can say things like "No business
        // configured", which means nothing to someone trying to book a job.
        console.error('Enquiry failed', res.status, await res.text().catch(() => ''))
        setStatus('error')
        return
      }

      setForm(blank)
      setStatus('sent')
    } catch (err) {
      // A blocked CORS response arrives here as an indistinguishable network error, which
      // is why it is worth logging the real one.
      console.error('Enquiry could not be sent', err)
      setStatus('error')
    }
  }

  const sending = status === 'sending'

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div className="form-row">
        <div style={styles.field}>
          <label style={styles.label} htmlFor="enquiry-name">
            Name *
          </label>
          <input
            id="enquiry-name"
            required
            autoComplete="name"
            style={styles.input}
            value={form.name}
            onChange={(e) => set('name')(e.target.value)}
            placeholder="Your name"
          />
        </div>
        <div style={styles.field}>
          <label style={styles.label} htmlFor="enquiry-phone">
            Phone *
          </label>
          <input
            id="enquiry-phone"
            required
            type="tel"
            autoComplete="tel"
            style={styles.input}
            value={form.phone}
            onChange={(e) => set('phone')(e.target.value)}
            placeholder="04XX XXX XXX"
          />
        </div>
      </div>

      <div className="form-row">
        <div style={styles.field}>
          <label style={styles.label} htmlFor="enquiry-email">
            Email
          </label>
          <input
            id="enquiry-email"
            type="email"
            autoComplete="email"
            style={styles.input}
            value={form.email}
            onChange={(e) => set('email')(e.target.value)}
            placeholder="you@example.com"
          />
        </div>
        <div style={styles.field}>
          <label style={styles.label} htmlFor="enquiry-sector">
            What's the project?
          </label>
          <select
            id="enquiry-sector"
            style={styles.input}
            value={form.sector}
            onChange={(e) => set('sector')(e.target.value)}
          >
            <option value="">Select a sector</option>
            {SECTORS.map((sector) => (
              <option key={sector} value={sector}>
                {sector}
              </option>
            ))}
            {OTHER_ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div style={styles.field}>
        <label style={styles.label} htmlFor="enquiry-timeline">
          When do you need it?
        </label>
        <select
          id="enquiry-timeline"
          style={styles.input}
          value={form.timeline}
          onChange={(e) => set('timeline')(e.target.value)}
        >
          <option value="">No fixed timeline</option>
          {TIMELINES.map((timeline) => (
            <option key={timeline} value={timeline}>
              {timeline}
            </option>
          ))}
        </select>
      </div>

      <div style={styles.field}>
        <label style={styles.label} htmlFor="enquiry-message">
          Tell us about your project *
        </label>
        <textarea
          id="enquiry-message"
          required
          rows={5}
          style={{ ...styles.input, resize: 'vertical' }}
          value={form.message}
          onChange={(e) => set('message')(e.target.value)}
          placeholder="Describe your space, what you're looking for, and any budget or timeline details..."
        />
      </div>

      <button type="submit" className="btn btn-primary" disabled={sending}>
        {sending ? 'Sending...' : 'Send Enquiry'}
      </button>

      {status === 'sent' && (
        <p style={styles.success} role="status">
          {endpoint
            ? "Thanks — we've got your enquiry and will be in touch within 24 hours."
            : `Your email client should open. If it doesn't, email us directly at ${EMAIL}.`}
        </p>
      )}

      {status === 'error' && (
        <p style={styles.error} role="alert">
          Something went wrong sending that — nothing has been lost, your details are still
          below. Please call us on{' '}
          <a href={`tel:${PHONE.replace(/\s/g, '')}`} style={styles.errorLink}>
            {PHONE}
          </a>{' '}
          or email{' '}
          <a href={`mailto:${EMAIL}`} style={styles.errorLink}>
            {EMAIL}
          </a>
          , or{' '}
          <button type="button" onClick={openMailClient} style={styles.linkButton}>
            open it in your email client
          </button>
          .
        </p>
      )}
    </form>
  )
}

const styles: Record<string, React.CSSProperties> = {
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  // The paired-field row is `.form-row` in index.css, not here: it has to collapse to one
  // column on a phone and an inline style cannot be overridden by a media query.
  field: {
    display: 'flex',
    flexDirection: 'column',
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
  success: {
    color: 'var(--accent)',
    fontSize: '0.9rem',
    marginTop: 4,
  },
  error: {
    color: 'var(--text-primary)',
    fontSize: '0.9rem',
    marginTop: 4,
    lineHeight: 1.6,
  },
  errorLink: {
    color: 'var(--accent)',
    fontWeight: 600,
  },
  linkButton: {
    background: 'none',
    border: 'none',
    padding: 0,
    font: 'inherit',
    color: 'var(--accent)',
    fontWeight: 600,
    textDecoration: 'underline',
    cursor: 'pointer',
  },
}
