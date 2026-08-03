import { SECTORS, type Sector } from './sectors'

/**
 * Published installations, as data. DEM-03.
 *
 * THE LIST IS EMPTY AND THAT IS THE CORRECT STATE TODAY. A case study is a claim about work
 * Lotron actually performed, for a real client, with a real photograph of it. charter.md §6:
 * "build the structure, never the proof" — a fabricated installation, a made-up client, an
 * invented outcome or a stock photo presented as Lotron's work is a legal and reputational
 * exposure, not a copy problem. Six invented projects were published here before this change
 * and have been removed; see the DEM-03 commit.
 *
 * The raw material the backlog expected — `job_photos` in Citadel — does not exist. That
 * database is empty (0 users, 0 jobs, 0 photos; ground-truth.md "System state", re-confirmed
 * by query 2026-08-03). The photographs are on Lloyd's phone and nowhere a relay can reach,
 * so DEM-03 is `[!]` on him supplying them. blockers.md says exactly what is needed.
 *
 * WHEN THEY ARRIVE, THIS FILE IS THE ONLY EDIT. Drop the images into
 * `public/images/portfolio/`, add an entry per installation below, and the portfolio page
 * switches from its empty state to the published grid with no other change. The type is
 * deliberately strict about it: every field the DEM-03 acceptance test names — a photo, the
 * sector, what was installed, the outcome — is required, so an entry cannot be half-written
 * into existence and no card can render without its proof.
 */

export interface CaseStudy {
  /** Stable id, used as a React key and as an anchor target. */
  slug: string
  /** What this installation was, in the customer's words. Not a client's name unless Lloyd
   *  has cleared it — a venue that has not agreed to be named is its own exposure. */
  title: string
  /**
   * Must match a `Sector.title` in `sectors.ts` character for character. That is what links
   * the study to its DEM-02 page; an unmatched value drops the study rather than linking it
   * somewhere wrong. See `publishedCaseStudies` below.
   */
  sectorTitle: string
  /** Required. There is no case study without a photograph of the installation. */
  photo: {
    /** Path under `public/`, e.g. `/images/portfolio/foo.jpg`. */
    src: string
    /** Describes the installation. Screen readers and a failed image load both use it. */
    alt: string
  }
  /** What was installed — fixtures, control, the electrical work. */
  installed: string
  /** What it did for the client. The reason the study is worth reading. */
  outcome: string
}

/**
 * Empty by design — see the note at the top of this file. Do not add an entry that is not a
 * real Lotron installation with a real photograph of it.
 */
export const CASE_STUDIES: CaseStudy[] = []

/**
 * A study paired with the sector page it belongs to.
 *
 * Matched by title rather than by index or by path, and a study whose sector does not resolve
 * is DROPPED rather than published unlinked. The acceptance test requires every published
 * installation to link to its matching sector page, so a study that cannot link is not a
 * publishable study — failing closed here is what stops a typo in `sectorTitle` from quietly
 * shipping a card that satisfies nothing.
 */
export interface PublishedCaseStudy {
  study: CaseStudy
  sector: Sector
}

export function publishedCaseStudies(
  studies: CaseStudy[] = CASE_STUDIES,
): PublishedCaseStudy[] {
  return studies.flatMap((study) => {
    const sector = SECTORS.find((s) => s.title === study.sectorTitle)
    return sector ? [{ study, sector }] : []
  })
}
