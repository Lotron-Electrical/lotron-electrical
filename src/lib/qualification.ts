/**
 * DEM-15 — this site's vocabulary, translated into the values Citadel's call order reads.
 *
 * WHAT THIS EXISTS TO FIX. The enquiry form already asks two of the four questions Citadel
 * scores a lead on, and neither answer reached the column that names it. The sector went into
 * the free-text `description` as prose, so it arrived as a sentence rather than a value the
 * triage rule can weigh; the timeline went into `urgency`, which is the how-fast-does-somebody-
 * ring-back field and not the when-does-the-work-run one. Two answers a stranger took the
 * trouble to give, both worth nothing to the order they get rung back in.
 *
 * WHY THE SITE CANNOT SIMPLY POST WHAT IT ALREADY HAS. `sector` and `timeframe` validate
 * through Citadel's `leadQualificationFields`, which REJECTS a value outside its enumeration
 * rather than truncating it — deliberately, and the reason is written into
 * `publicQuoteRequestSchema`: an unrecognised answer written into a column the call order is
 * computed from is worse than a 400. Posting 'Nightclubs & Venues' would 400 the enquiry, and
 * every call-to-action on this site points at that form. So the contract is that a caller with
 * its own vocabulary maps onto Citadel's values BEFORE it posts. This file is that mapping,
 * and it is the only place in this repo allowed to know Citadel's spellings.
 *
 * NOTHING HERE CAN FAIL A SUBMISSION — the same rule `attribution.ts` follows, for a stronger
 * reason. An option with no honest mapping sends NOTHING for that field. This file never
 * guesses, and it can never produce a value Citadel would refuse. `null` and an absent key
 * mean the same thing on that side (`optionalEnum` is `.optional().nullable()` and the route
 * reads `x || null`), so both keys are always present and the POST body keeps one shape.
 *
 * SENDING NOTHING LOSES NOTHING, which is why it is the right answer and not a compromise.
 * The form still folds the chosen sector into `description` in the visitor's own words, and
 * still posts the timeline as `urgency`, which Citadel appends to the description and puts in
 * the owner's alert. An unmapped option therefore degrades to exactly the behaviour this item
 * replaces — the answer is still in front of the owner, in prose, and they can set the column
 * by hand from the lead page. A guessed value would not degrade to anything: it would be
 * indistinguishable from an answer a customer actually gave.
 */

/**
 * Citadel's `LEAD_SECTOR_VALUES` and `LEAD_TIMEFRAME_VALUES`, restated because this repo
 * cannot import from that one. These are the spellings that get STORED, not labels — changing
 * a string here changes what lands in the column.
 */
export type LeadSector =
  | 'event'
  | 'commercial'
  | 'domestic'
  | 'led_upgrade'
  | 'subcontract'
  | 'other'

export type LeadTimeframe = 'asap' | 'weeks' | 'quarter' | 'planning'

/**
 * SEVEN OPTIONS ONTO SIX VALUES, and the collapsing is the actual work of this file.
 *
 * The first five keys are the five sector landing pages; the two after them are
 * `OTHER_ENQUIRY_TYPES` below. All seven have a line, including the ones that map to nothing:
 * an explicit `null` says a decision was taken, where a missing key would only say somebody
 * forgot.
 *
 * KEYED BY STRING RATHER THAN BY A UNION, because the five titles live in `content/sectors.ts`
 * typed as `string`, so there is no literal union to key on without changing that file's
 * shape. The consequence is stated rather than hidden: A SIXTH SECTOR PAGE ADDED WITHOUT A
 * LINE HERE SENDS NO SECTOR. That is the safe direction — a blank column rather than a wrong
 * one — and `content/sectors.ts` names this file in its own contract note, so the second place
 * to edit is written down next to the first. `TIMEFRAME` below can be keyed by its union and
 * is, which is why the two tables do not look alike.
 */
const SECTOR: Record<string, LeadSector | null> = {
  // The three shapes entertainment lighting arrives in here. Citadel has one value for all
  // three, and this site has three pages because the pages are how each one gets found. The
  // column is only how a lead is weighed, and it weighs the three identically.
  'Nightclubs & Venues': 'event',
  'Festivals & Events': 'event',
  'Brand Activations': 'event',

  // Citadel's own label for this value is "Commercial / hospitality".
  Hospitality: 'commercial',

  // NO HONEST MAPPING. This single option is two of Citadel's values: "facades, feature walls,
  // pools and homes" is `commercial` at one end and `domestic` at the other, in roughly equal
  // measure, and the select does not ask which end. The two are not worth the same in the call
  // order either — 10 against 6 — so picking one is a coin toss that moves a real lead's
  // position in the queue. It picks neither.
  'Architectural & Residential': null,

  // A service line rather than a sector, and the one place the two taxonomies agree exactly:
  // every Dr Downlight job is old downlights out, LED units in, in one visit. It is sold on
  // colour control rather than on the power bill, but the work is the work, and `led_upgrade`
  // is the only one of the six that describes it at all.
  'Dr Downlight': 'led_upgrade',

  // NOT `other`, though the two look like the same word. Citadel's `other` is a qualification:
  // somebody looked at this lead and found it was none of the five named sectors. 'Something
  // else' is a statement about THIS MENU — the site offers five sectors, while Citadel also
  // has values for domestic construction, LED upgrades and subcontract work that no option
  // here covers, so a domestic rewire has nowhere to go but 'Something else'. Storing `other`
  // would assert a negative the visitor never made, and it scores 3 rather than 0: a false
  // answer that outranks an honest blank.
  'Something else': null,
}

/**
 * The timeline options, and where each one lands.
 *
 * THE OPTION LIST LIVES HERE, not in the form, so the list and the mapping cannot drift: the
 * table is keyed by the tuple's own union, so adding an option without deciding what it means
 * to the call order does not compile. That is the shape Citadel uses on its side and for the
 * same reason (`LEAD_*_META` in its `src/types/index.ts`) — a new value that silently scored
 * zero is the exact failure this shape exists to prevent. `SECTOR` above cannot have it, and
 * says why.
 */
export const TIMELINES = [
  'As soon as possible',
  'I have a fixed date',
  'Within a month',
  '1–3 months',
  '3+ months / still planning',
] as const

export type Timeline = (typeof TIMELINES)[number]

const TIMEFRAME: Record<Timeline, LeadTimeframe | null> = {
  'As soon as possible': 'asap',

  // NO HONEST MAPPING, and the only option here that is not a horizon at all. A fixed date is
  // a fact about the diary, not about how soon: the date is next Friday or it is next March,
  // and this select does not ask which. All four of Citadel's values are distances from today,
  // so any of them would be invented. The date itself goes in the message, where the owner
  // reads it, and `urgency` carries the words 'I have a fixed date' into the alert.
  'I have a fixed date': null,

  // Citadel's labels for these two are "Within a month" and "1–3 months", word for word.
  'Within a month': 'weeks',
  '1–3 months': 'quarter',

  // Citadel calls this one "Just planning", and "3+ months / still planning" is the same
  // claim: far enough out that it is not yet a job.
  '3+ months / still planning': 'planning',
}

/**
 * The two enquiry types that are not sector pages.
 *
 * They sit here rather than in the form because, unlike the five sector titles, nothing else
 * on the site owns their spelling — so this is the only file in which they could fall out of
 * step with a mapping, which is to say they cannot.
 *
 * Dr Downlight has its own page and its own calls-to-action into this form, so it needs a way
 * to say so. It comes after the five rather than among them: it is a service line, not a
 * sector.
 */
export const OTHER_ENQUIRY_TYPES = ['Dr Downlight', 'Something else'] as const

export interface Qualification {
  sector: LeadSector | null
  timeframe: LeadTimeframe | null
}

/**
 * One lookup for both tables. Not `table[key]` at the call site, because the tables are keyed
 * by what they know and the form hands over whatever is in the select: `''` before the visitor
 * touches it, and in principle a title from a page added without a line above. Anything a
 * table does not name is "not asked", which is what NULL means in these columns and what the
 * triage rule scores as zero.
 */
const lookup = <V>(table: Record<string, V | null>, key: string): V | null =>
  table[key] ?? null

/**
 * What this enquiry says about the job, in Citadel's words. Takes the two select values
 * exactly as the form holds them.
 *
 * "Did not answer" and "answered something no table here can honestly translate" both come out
 * as null, deliberately: to the call order they are the same thing — nothing was established —
 * and giving them two spellings would invite somebody to score one of them.
 */
export function qualify(sector: string, timeline: string): Qualification {
  return {
    sector: lookup(SECTOR, sector),
    timeframe: lookup(TIMEFRAME, timeline),
  }
}
