/**
 * Every `<head>` tag on the site, as data.
 *
 * WHY ONE MODULE FOR BOTH THE BUILD AND THE BROWSER. These tags have to exist twice: baked
 * into the HTML at build time (so a crawler that does not run JavaScript still sees them) and
 * applied again at runtime (so a client-side navigation does not leave the previous page's
 * title in the tab). Those are two very different pieces of machinery, and if each one owned
 * its own copy of the copy they would drift — the usual result being a page whose Open Graph
 * description is a release behind its meta description. So both read `headFor()` and neither
 * knows what the tags say.
 *
 * `vite.config.ts` imports this to write the files. `components/Seo.tsx` imports it to sync
 * the DOM. Nothing else should.
 *
 * WHAT MAY GO IN HERE. Structured data has one rule that matters more than any schema
 * question: **it must describe what is actually on the page.** Marking up a review, a price
 * or an address that a visitor cannot see is a manual-action risk with Google and, for a real
 * licensed contractor, exactly the kind of unverifiable claim charter §6 forbids. So every
 * value below is either already published on the site (the phone number, the email, Melbourne,
 * REC 32787, the social profiles, the FAQ answers, the scope lists) or is structural. No
 * street address is asserted, because Lotron has not published one; no `priceRange`, no
 * `openingHours`, no `aggregateRating`, because those are facts nobody has supplied. See
 * DEM-05 in `citadel/docs/buildout/blockers.md` — the authoritative name/address/phone comes
 * from the Google Business Profile once it exists, and until then guessing one creates the
 * exact inconsistency that item is about.
 */

import { SECTORS } from './sectors'

/**
 * The deployed origin, and the one place it is written down.
 *
 * Canonical URLs and Open Graph URLs must be absolute, so this cannot be a relative path.
 * When a custom domain replaces the Render subdomain this is the only line that changes —
 * and it must change, because a canonical tag pointing at the old host tells Google the new
 * one is a duplicate of it.
 */
export const ORIGIN = 'https://lotron-electrical.onrender.com'

/** Business identity. Every field here is already visible somewhere on the site. */
export const BUSINESS = {
  name: 'Lotron Electrical',
  /** Footer and Contact both publish this. E.164 for the machine-readable copy. */
  telephone: '+61468515481',
  email: 'info@lotronelectrical.com',
  /** No street address: Lotron publishes a city, not premises. See the note at the top. */
  locality: 'Melbourne',
  region: 'VIC',
  country: 'AU',
  /** Printed in the hero trust line on every sector page. */
  licence: 'REC 32787',
  sameAs: [
    'https://www.instagram.com/lotronelectrical',
    'https://www.facebook.com/lotronelectrical',
  ],
  description:
    'Lotron Electrical designs, installs and commissions custom addressable LED lighting — fixtures, control system and programming as one job — for nightclubs and venues, festivals, brand activations, hospitality and architectural projects. Licensed electrical contractor REC 32787, Melbourne based, working Australia-wide and internationally.',
} as const

/**
 * The social share card. A generated brand card, not a photograph: the site has no images of
 * Lotron's own installations yet (that is DEM-03, and it is `[!]` waiting on Lloyd), and a
 * stock photo in the share preview would be presenting someone else's work as Lotron's.
 */
const OG_IMAGE = {
  path: '/og-cover.png',
  width: '1200',
  height: '630',
  alt: 'Lotron Electrical — custom LED lighting installation, Melbourne. Licensed electrical contractor REC 32787.',
} as const

/** Absolute URL for a site-relative path. `/` keeps its trailing slash; nothing else has one. */
export const absolute = (path: string): string => `${ORIGIN}${path}`

// ---------------------------------------------------------------------------------------
// Page inventory
// ---------------------------------------------------------------------------------------

/** A JSON-LD node. Loose by necessity — this is a graph, not a fixed shape. */
type JsonLdNode = Record<string, unknown>

export interface PageSeo {
  /** Route path, matching the `<Route path>` in App.tsx exactly. */
  path: string
  title: string
  description: string
  /** Trail under Home. Empty on the homepage, which gets no breadcrumb. */
  breadcrumb: string[]
  /** Page-specific graph nodes. The business and website nodes are added to every page. */
  nodes: JsonLdNode[]
}

const businessRef = { '@id': `${ORIGIN}/#business` }

/**
 * The `Service` node shared by the pages that describe an offering.
 *
 * `hasOfferCatalog` is built from the scope list that is rendered on the page, so the
 * structured data and the visible content cannot disagree. No `price` anywhere: every job
 * here is quoted, and inventing a number to satisfy a recommended field would be a claim.
 */
const service = (args: {
  path: string
  name: string
  serviceType: string
  description: string
  scope?: { title: string; detail: string }[]
}): JsonLdNode => ({
  '@type': 'Service',
  '@id': `${absolute(args.path)}#service`,
  name: args.name,
  serviceType: args.serviceType,
  description: args.description,
  provider: businessRef,
  areaServed: [
    { '@type': 'City', name: 'Melbourne' },
    { '@type': 'State', name: 'Victoria' },
    { '@type': 'Country', name: 'Australia' },
  ],
  url: absolute(args.path),
  ...(args.scope?.length
    ? {
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${args.serviceType} — what the work covers`,
          itemListElement: args.scope.map((item) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: item.title,
              description: item.detail,
            },
          })),
        },
      }
    : {}),
})

/** `FAQPage` built from the Q&As actually rendered on that page. */
const faqPage = (path: string, faqs: { q: string; a: string }[]): JsonLdNode => ({
  '@type': 'FAQPage',
  '@id': `${absolute(path)}#faq`,
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
})

/**
 * The five static pages, then the five sector pages generated from `sectors.ts`.
 *
 * The sector half is generated rather than listed so that adding a sector cannot produce a
 * page with no title, no description and no sitemap entry — the three things DEM-04's
 * acceptance test checks. `metaTitle`/`metaDescription` are required fields on `Sector`, so
 * the compiler stops a sector that has not supplied them.
 */
export const PAGES: PageSeo[] = [
  {
    path: '/',
    title: 'Custom LED Lighting Installation, Melbourne | Lotron Electrical',
    description:
      'We design, install and commission custom addressable LED — fixtures, control and programming as one job — for nightclubs, festivals, activations and architecture. REC 32787.',
    breadcrumb: [],
    nodes: [],
  },
  {
    path: '/services',
    title: 'LED Lighting Design & Installation Services | Lotron Electrical',
    description:
      'Concept and 3D pre-visualisation, fixture and control design, licensed installation, commissioning and handover — the whole job in house rather than across three trades.',
    breadcrumb: ['Services'],
    nodes: [
      service({
        path: '/services',
        name: 'Custom LED Lighting for Every Creative Vision',
        serviceType: 'Custom addressable LED lighting installation',
        description:
          'Design, pre-visualisation, installation, commissioning and handover of custom addressable LED lighting and its control system, by a licensed electrical contractor.',
      }),
    ],
  },
  {
    path: '/portfolio',
    title: 'Installations We Have Built | Lotron Electrical',
    description:
      'What was installed, what it did for the client, and the sector it belongs to. Every project links through to what that kind of installation actually involves.',
    breadcrumb: ['Portfolio'],
    nodes: [],
  },
  {
    path: '/dr-downlight',
    title: 'Dr Downlight — Ultra RGBW Downlight Upgrade | Lotron Electrical',
    description:
      'Swap plain white downlights for full-colour RGBW smart lighting. Drop-in replacement, no rewiring, usually one visit, installed by licensed electricians.',
    breadcrumb: ['Dr Downlight'],
    nodes: [
      service({
        path: '/dr-downlight',
        name: 'Ultra RGBW Downlight Upgrade',
        serviceType: 'RGBW downlight upgrade and installation',
        description:
          'A direct-replacement RGBW smart downlight upgrade for homes and offices, installed by licensed electricians in a single visit with no rewiring.',
      }),
    ],
  },
  {
    path: '/contact',
    title: 'Contact Lotron Electrical | Free Lighting Quote, Melbourne',
    description:
      'Tell us about the project and get a free quote. We typically respond within 24 hours. Call 0468 515 481 or send the plans, the deck or a few photos on your phone.',
    breadcrumb: ['Contact'],
    nodes: [],
  },

  ...SECTORS.map((sector): PageSeo => {
    const nodes: JsonLdNode[] = [
      service({
        path: sector.path,
        name: sector.headline,
        serviceType: `${sector.title} lighting installation`,
        description: sector.intro,
        scope: sector.scope,
      }),
    ]
    if (sector.faqs.length) nodes.push(faqPage(sector.path, sector.faqs))

    return {
      path: sector.path,
      title: sector.metaTitle,
      description: sector.metaDescription,
      breadcrumb: [sector.title],
      nodes,
    }
  }),
]

/** Every route the site serves. Drives the sitemap and the per-route HTML the build emits. */
export const ROUTES: string[] = PAGES.map((page) => page.path)

/**
 * The not-found page, deliberately outside {@link PAGES}.
 *
 * It has a `<head>` and an HTML file like any other page, but it is not a route the site
 * serves: keeping it out of `PAGES` keeps it out of {@link ROUTES}, which is what drives the
 * sitemap. A sitemap that lists an error page is asking Google to index one.
 */
export const NOT_FOUND_PATH = '/404'

const NOT_FOUND: PageSeo = {
  path: NOT_FOUND_PATH,
  title: 'Page Not Found | Lotron Electrical',
  description:
    'That page does not exist. Find custom LED lighting installation by sector, or get in touch about a project.',
  breadcrumb: [],
  nodes: [],
}

const pageFor = (path: string): PageSeo => {
  // A path may arrive with a trailing slash from a link or an address bar; `/` is the only
  // route where the slash is the path.
  const normalised = path.length > 1 ? path.replace(/\/+$/, '') : path
  if (normalised === NOT_FOUND_PATH) return NOT_FOUND

  // An unknown path gets the not-found tags, not the homepage's. The homepage was the earlier
  // fallback and it is the wrong one for a URL that does not exist: it puts the homepage's
  // canonical on a page that is not the homepage, which tells Google to fold the error page
  // into `/` rather than to leave it alone.
  return PAGES.find((page) => page.path === normalised) ?? NOT_FOUND
}

// ---------------------------------------------------------------------------------------
// Head tags
// ---------------------------------------------------------------------------------------

/** One `<head>` element, described rather than rendered, so both consumers can build it. */
export interface HeadTag {
  tag: 'meta' | 'link' | 'script'
  attrs: Record<string, string>
  /** Text content, for the JSON-LD script. */
  text?: string
}

/**
 * Marks the tags this module owns.
 *
 * The build writes these into the HTML and the browser then has to replace them on a route
 * change. Without a marker the runtime would have to guess which tags were its own and would
 * end up appending a second `<meta name="description">` beside the baked-in one — two
 * descriptions, one of them wrong, and no error anywhere. Everything stamped with this is
 * removed and rewritten as a set.
 */
export const SEO_ATTR = 'data-seo'

/** Replaced in `index.html` at build time. Its absence is a build failure, not a warning. */
export const SEO_PLACEHOLDER = '<!--seo-head-->'

export function headFor(path: string): { title: string; tags: HeadTag[] } {
  const page = pageFor(path)
  const url = absolute(page.path)
  const image = absolute(OG_IMAGE.path)

  // The not-found page is the one page that must not be indexed, and the two tags it drops
  // are dropped for the same reason. A canonical is a claim that this URL is the preferred
  // address of this content, which is the opposite of what an error page is; and a JSON-LD
  // graph describing the business would be attached to a page that describes nothing, on a
  // URL a crawler is being told to leave out. `noindex` alone would leave both in place.
  const isNotFound = page.path === NOT_FOUND_PATH

  const tags: HeadTag[] = [
    { tag: 'meta', attrs: { name: 'description', content: page.description } },
    ...(isNotFound
      ? [{ tag: 'meta' as const, attrs: { name: 'robots', content: 'noindex' } }]
      : [{ tag: 'link' as const, attrs: { rel: 'canonical', href: url } }]),

    // Open Graph. Facebook, LinkedIn and the rest read these and do not run JavaScript,
    // which is the reason the build bakes them per route rather than leaving it to the app.
    { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
    { tag: 'meta', attrs: { property: 'og:site_name', content: BUSINESS.name } },
    { tag: 'meta', attrs: { property: 'og:title', content: page.title } },
    { tag: 'meta', attrs: { property: 'og:description', content: page.description } },
    { tag: 'meta', attrs: { property: 'og:url', content: url } },
    { tag: 'meta', attrs: { property: 'og:locale', content: 'en_AU' } },
    { tag: 'meta', attrs: { property: 'og:image', content: image } },
    { tag: 'meta', attrs: { property: 'og:image:width', content: OG_IMAGE.width } },
    { tag: 'meta', attrs: { property: 'og:image:height', content: OG_IMAGE.height } },
    { tag: 'meta', attrs: { property: 'og:image:alt', content: OG_IMAGE.alt } },

    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', attrs: { name: 'twitter:title', content: page.title } },
    { tag: 'meta', attrs: { name: 'twitter:description', content: page.description } },
    { tag: 'meta', attrs: { name: 'twitter:image', content: image } },
    { tag: 'meta', attrs: { name: 'twitter:image:alt', content: OG_IMAGE.alt } },
  ]

  if (!isNotFound) {
    tags.push({
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      text: JSON.stringify(graphFor(page), null, 2),
    })
  }

  return { title: page.title, tags }
}

/**
 * The JSON-LD graph for a page: the business and the website on every page, then the
 * breadcrumb and whatever that page specifically is.
 *
 * One `@graph` in one script rather than several scripts, so the nodes can reference each
 * other by `@id` — a `Service` says who provides it by pointing at the business node instead
 * of restating it, which is both smaller and impossible to let drift out of agreement.
 */
function graphFor(page: PageSeo): JsonLdNode {
  const url = absolute(page.path)

  const graph: JsonLdNode[] = [
    {
      // `LocalBusiness` because that is what DEM-04 asks for; `Electrician` because it is the
      // accurate subtype and Google reads the more specific one. Declaring both is valid.
      '@type': ['LocalBusiness', 'Electrician'],
      '@id': `${ORIGIN}/#business`,
      name: BUSINESS.name,
      description: BUSINESS.description,
      url: `${ORIGIN}/`,
      telephone: BUSINESS.telephone,
      email: BUSINESS.email,
      image: absolute(OG_IMAGE.path),
      logo: absolute('/favicon.svg'),
      address: {
        '@type': 'PostalAddress',
        addressLocality: BUSINESS.locality,
        addressRegion: BUSINESS.region,
        addressCountry: BUSINESS.country,
      },
      areaServed: [
        { '@type': 'City', name: 'Melbourne' },
        { '@type': 'State', name: 'Victoria' },
        { '@type': 'Country', name: 'Australia' },
      ],
      identifier: {
        '@type': 'PropertyValue',
        name: 'Registered Electrical Contractor (Victoria)',
        value: BUSINESS.licence,
      },
      sameAs: [...BUSINESS.sameAs],
    },
    {
      '@type': 'WebSite',
      '@id': `${ORIGIN}/#website`,
      name: BUSINESS.name,
      url: `${ORIGIN}/`,
      publisher: businessRef,
      inLanguage: 'en-AU',
    },
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${ORIGIN}/#website` },
      about: businessRef,
      inLanguage: 'en-AU',
    },
  ]

  if (page.breadcrumb.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
        ...page.breadcrumb.map((name, i) => ({
          '@type': 'ListItem',
          position: i + 2,
          name,
          item: url,
        })),
      ],
    })
  }

  graph.push(...page.nodes)

  return { '@context': 'https://schema.org', '@graph': graph }
}

// ---------------------------------------------------------------------------------------
// Build-time serialisation
// ---------------------------------------------------------------------------------------

const escapeAttr = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

const escapeText = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * The `<head>` block for a route, as HTML, to be substituted for {@link SEO_PLACEHOLDER}.
 *
 * The JSON-LD escapes `<` as `\u003c` rather than `&lt;`. A `<script>` element's
 * contents are not HTML-decoded, so the entity would survive into the parsed JSON as five
 * literal characters; `\u003c` is a valid JSON escape for the same character and,
 * being escaped, cannot close the script element early either.
 */
export function renderHead(path: string): string {
  const { title, tags } = headFor(path)
  const lines = [`<title>${escapeText(title)}</title>`]

  for (const tag of tags) {
    const attrs = Object.entries({ ...tag.attrs, [SEO_ATTR]: '' })
      .map(([key, value]) => (value === '' ? ` ${key}` : ` ${key}="${escapeAttr(value)}"`))
      .join('')

    if (tag.text === undefined) {
      lines.push(`<${tag.tag}${attrs} />`)
    } else {
      const safe = tag.text.replace(/</g, '\\u003c')
      lines.push(`<${tag.tag}${attrs}>${safe}</${tag.tag}>`)
    }
  }

  return lines.join('\n    ')
}

/**
 * `sitemap.xml`, generated from {@link ROUTES} rather than typed out, so a new sector page
 * cannot ship without an entry.
 *
 * `<loc>` only. `<lastmod>` would have to come from the build clock, which changes on every
 * deploy whether or not the page did, and `<priority>`/`<changefreq>` are ignored by Google.
 */
export function sitemapXml(): string {
  const urls = ROUTES.map(
    (route) => `  <url>\n    <loc>${escapeText(absolute(route))}</loc>\n  </url>`,
  ).join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

/** `robots.txt`. Everything is public; the point of the file is to announce the sitemap. */
export function robotsTxt(): string {
  return `User-agent: *
Allow: /

Sitemap: ${absolute('/sitemap.xml')}
`
}
