/**
 * DEM-09 — where the visitor came from, carried from the landing URL to the enquiry.
 *
 * WHY THIS IS NOT READ INSIDE THE FORM. The `utm_*` parameters only exist on the URL the
 * visitor LANDS on. This is a react-router SPA: clicking from `/nightclub-lighting?utm_...`
 * through to `/contact` is a client-side navigation, which replaces the query string. By the
 * time the form is on screen the parameters are usually gone. So they are read once, at boot,
 * and kept.
 *
 * WHY sessionStorage AND NOT A MODULE VARIABLE. A module variable would survive client-side
 * navigation but not a refresh or a bookmark reopened in the same tab. sessionStorage survives
 * both and dies with the tab, which is the right lifetime for "this visit". It is deliberately
 * not localStorage: attribution that outlives the visit would credit a campaign for an enquiry
 * sent weeks later from a different channel.
 *
 * WHAT THE OTHER SIDE EXPECTS. Citadel's `publicQuoteRequestSchema` takes `utmSource`,
 * `utmMedium` and `utmCampaign` — camelCase, all optional, all nullable. It trims, maps empty
 * and whitespace to null, and TRUNCATES rather than rejecting, because a 400 over a tracking
 * parameter would lose a real customer's enquiry. This file makes the same trade for the same
 * reason: nothing here can fail a submission.
 */

/** The three parameters, in URL spelling, paired with the field Citadel stores them in. */
const UTM_FIELDS = [
  ['utm_source', 'utmSource'],
  ['utm_medium', 'utmMedium'],
  ['utm_campaign', 'utmCampaign'],
] as const

export type Attribution = {
  utmSource: string | null
  utmMedium: string | null
  utmCampaign: string | null
}

const EMPTY: Attribution = { utmSource: null, utmMedium: null, utmCampaign: null }

const STORAGE_KEY = 'lotron.attribution'

/**
 * Matches `UTM_LIMIT` in Citadel's validations. Everything here is attacker-controllable — it
 * is read straight off a URL anyone can craft — so the cap is what stops a query string being
 * used as this tab's storage. Citadel truncates to the same length on arrival, so a longer
 * value would be cut there anyway; cutting it here just keeps the junk out of the browser.
 */
const LIMIT = 200

/**
 * Storage is not guaranteed. It throws when the browser has storage blocked, and in older
 * private-browsing modes. That must never take the enquiry form down with it, so every access
 * is guarded and falls back to this in-memory copy — which still carries attribution across
 * client-side navigation, i.e. the common case.
 */
let inMemory: Attribution | null = null

/** Empty, whitespace and absent all become null, so "no campaign" has one spelling. */
const clean = (value: string | null): string | null => {
  const trimmed = value?.trim() ?? ''
  return trimmed ? trimmed.slice(0, LIMIT) : null
}

/**
 * Read the landing URL's `utm_*` parameters and keep them for the rest of the visit.
 *
 * Call this once, before the app renders. It is a no-op on a URL that carries none of them,
 * and that is the point: a refresh after the visitor has navigated away happens on a URL with
 * no parameters, and overwriting on every boot would erase the attribution it is meant to
 * preserve. Present parameters win — a second arrival on a fresh campaign link is genuinely
 * newer information — and all three are written together, so a campaign from one arrival can
 * never end up paired with a source from another.
 */
export function captureAttribution(search: string = window.location.search): void {
  const params = new URLSearchParams(search)
  if (!UTM_FIELDS.some(([param]) => params.has(param))) return

  const captured = { ...EMPTY }
  for (const [param, field] of UTM_FIELDS) {
    captured[field] = clean(params.get(param))
  }

  // A link with `?utm_source=` and nothing else says no more than a link with no parameters
  // at all. Storing it would replace a real earlier capture with three nulls.
  if (!UTM_FIELDS.some(([, field]) => captured[field])) return

  inMemory = captured
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(captured))
  } catch {
    // Held in memory instead; see `inMemory` above.
  }
}

/**
 * What to send with an enquiry. Always returns all three keys — Citadel accepts null and
 * stores it as "no campaign", so an omitted key and a null one mean the same thing there and
 * sending them unconditionally keeps the POST body one shape.
 */
export function readAttribution(): Attribution {
  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored) as Partial<Attribution>
      return {
        utmSource: clean(parsed.utmSource ?? null),
        utmMedium: clean(parsed.utmMedium ?? null),
        utmCampaign: clean(parsed.utmCampaign ?? null),
      }
    }
  } catch {
    // Unreadable or not valid JSON — someone else's key, or storage is blocked. Fall through.
  }
  return inMemory ?? EMPTY
}
