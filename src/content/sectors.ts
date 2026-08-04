/**
 * The five sector landing pages, as data.
 *
 * WHY THIS IS A DATA MODULE AND NOT FIVE PAGE COMPONENTS. Every one of these pages has the
 * same job — take someone who arrived on a sector-specific search or a paid ad and get them
 * to enquire — and the fastest way for those five to drift into five different layouts is to
 * write them five times. The layout lives once in `pages/Sector.tsx`; only the words differ.
 *
 * THE `title` FIELD IS A CONTRACT, NOT A LABEL. It must match `SECTORS` in
 * `components/EnquiryForm.tsx` and `sectors` in `pages/Home.tsx` character for character.
 * The sector page passes it to the form as `defaultSector`, and the form pre-selects by
 * matching an `<option value>` — a mismatch does not error, it just silently fails to
 * pre-select and Citadel gets a lead with no sector on it.
 *
 * IT IS ALSO A KEY IN `lib/qualification.ts` (DEM-15), which is the table saying which of
 * Citadel's six sector values this page's enquiries are stored as. A title changed here and
 * not there, or a SIXTH SECTOR ADDED without a line there, does not error either: that
 * sector's leads simply arrive with the column blank and are weighed as if nobody had asked.
 * The safe direction, deliberately — but it is silent, so it is written down here.
 *
 * NOTHING HERE MAY BE A CLAIM ABOUT WORK PERFORMED. charter.md §6: Lotron is a real licensed
 * contractor and these pages are read by real customers, so a named venue, a photograph, a
 * client, a timeframe or a number is a legal exposure rather than a copy decision. Everything
 * below is a generic true statement about what this kind of installation involves — which the
 * charter explicitly allows and which is also, for a page meant to rank, the more useful
 * content. Photographs of real installations arrive with DEM-03, which links back here.
 *
 * `searchLanguage` is not decoration. The acceptance test for DEM-02 is that each page ranks
 * for its own sector language "rather than repeating the homepage", so each page has to be
 * built out of the words that sector actually searches with. Those phrases are listed per
 * sector and then used in the headings and body copy of that page rather than sprinkled at
 * the bottom.
 */

export interface Faq {
  q: string
  a: string
}

export interface Sector {
  /** URL path. Keyword-first, because these are ad destinations as much as organic ones. */
  path: string
  /** Must match EnquiryForm's SECTORS entry exactly — see the note above. */
  title: string
  /** Short label for nav and footer, where the full title is too long. */
  shortLabel: string
  /**
   * The `<title>` and `<meta name="description">` for this sector's page.
   *
   * REQUIRED, DELIBERATELY. DEM-04's acceptance test is that *every* page has a unique title
   * and description, and the only way that stays true as sectors are added is for TypeScript
   * to refuse a sector that has not supplied its own. Do not derive these from `headline` —
   * a headline is written for the person reading the page and a title is written for the
   * search result, and two of these headlines are already too long to be titles.
   *
   * Keep the title under ~60 characters and the description under ~160, or Google truncates
   * them. Both must describe *this* page: a description repeated across two pages is the
   * failure mode this field exists to prevent.
   */
  metaTitle: string
  metaDescription: string
  /** Matches the card on the homepage, so the journey from card to page looks continuous. */
  icon: string
  /** The <h1>. Sector language, never the homepage's headline. */
  headline: string
  /** The one-paragraph promise under the h1. */
  intro: string
  /** The phrases this sector searches with. Used in the copy, not appended to it. */
  searchLanguage: string[]
  /** What the work actually consists of here. The substance of the page. */
  scope: { title: string; detail: string }[]
  /** Practical constraints specific to this sector — the part that proves we have done it. */
  constraintsTitle: string
  constraints: string[]
  faqs: Faq[]
  /** Closing line above the form. */
  closing: string
}

export const SECTORS: Sector[] = [
  {
    path: '/nightclub-lighting',
    title: 'Nightclubs & Venues',
    shortLabel: 'Nightclubs & Venues',
    metaTitle: 'Nightclub & Venue Lighting Installation | Lotron Electrical',
    metaDescription:
      'Pixel-mapped ceilings, DMX addressing and scene programming your bar staff can actually run. Installed and certified by a licensed electrical contractor, REC 32787.',
    icon: '🎛️',
    headline: 'Nightclub & Venue Lighting Installation',
    intro:
      'A room has to look like a night out and still be runnable by whoever is behind the bar on a quiet Tuesday. We install both halves as one job — the addressable LED itself, and the DMX control and scene programming that lets your staff drive it without calling anyone.',
    searchLanguage: [
      'nightclub lighting installation',
      'DMX lighting control for venues',
      'pixel mapped ceiling',
      'LED bar lighting',
      'music reactive lighting',
    ],
    scope: [
      {
        title: 'Pixel-mapped ceilings, walls and bar fronts',
        detail:
          'Addressable LED laid out as a mapped surface rather than a strip that only changes colour, so the room can run a wash, a chase or full video content across it. We handle the layout, the fixture selection, the data topology and the mounting detail so it looks built in rather than stuck on.',
      },
      {
        title: 'DMX universes, addressing and patching',
        detail:
          'Every fixture addressed and patched into a documented universe plan. Done properly this is invisible; done badly it is the reason a venue ends up with a light that nobody can turn off. You get the patch sheet at handover.',
      },
      {
        title: 'Scene programming your staff can actually use',
        detail:
          'Named scenes for the states a venue actually has — open, peak, last drinks, close, and a full-bright clean mode — on a wall panel or a tablet. The goal is that nobody needs to understand DMX to run the room.',
      },
      {
        title: 'Sound-reactive and DJ-synced modes',
        detail:
          'Lighting that follows the music, either from an audio feed or triggered from the booth, with a sensible fallback so the room never goes dark because a signal dropped.',
      },
      {
        title: 'The electrical work, signed off',
        detail:
          'Circuit and dimming design, switchboard changes, cable routes and testing, done by a licensed electrical contractor (REC 32787) rather than coordinated across two trades who each assume the other has it.',
      },
    ],
    constraintsTitle: 'What makes a venue install different',
    constraints: [
      'You cannot lose a trading night. Most of this work happens after close or on your quietest day, staged so the room opens as normal.',
      'Existing switchboard capacity decides what is possible before the design does — we check it early rather than discovering it at install.',
      'Access above a ceiling and heat around fixtures both drive the fixture choice, not just the look.',
      'Whoever runs the room on the night is the real user. If they cannot work the panel in thirty seconds, the install has failed regardless of how it looks.',
    ],
    faqs: [
      {
        q: 'Can you install without closing the venue?',
        a: 'Usually yes. Most venue work is staged overnight or across your quietest days, with the room made safe and presentable before each opening. Where a section genuinely has to be closed we scope that up front so it lands on a night you choose rather than a night we choose.',
      },
      {
        q: 'Do we need a lighting operator to run it?',
        a: 'No. The system is programmed into named scenes on a panel or tablet, so bar staff can change the room without touching a lighting desk. If you do have an operator or a visiting DJ, the same rig can be driven from a desk or from the booth.',
      },
      {
        q: 'Can you work with the fixtures we already have?',
        a: 'Often. If the existing rig is addressable and in reasonable condition it can usually be re-patched into the new control rather than replaced. We look at what is there before quoting a replacement.',
      },
    ],
    closing:
      'Tell us about the room — a floor plan, a few photos on your phone or a rough description is enough to quote from.',
  },

  {
    path: '/festival-event-lighting',
    title: 'Festivals & Events',
    shortLabel: 'Festivals & Events',
    metaTitle: 'Festival & Event Lighting Installation | Lotron Electrical',
    metaDescription:
      'Temporary power, weather-rated fixtures, rigging and long DMX runs — programmed before load-in and struck clean afterwards. Melbourne based, working Australia-wide.',
    icon: '🎪',
    headline: 'Festival & Event Lighting — Rigged, Powered, Programmed, Struck',
    intro:
      'Temporary sites punish anything that was not thought through in advance. We build event lighting to survive a tight bump-in, a long night and weather that was not in the forecast, then take it down cleanly and set it up the same way again at the next site.',
    searchLanguage: [
      'festival lighting installation',
      'event lighting contractor',
      'temporary power and distribution',
      'outdoor LED installation',
      'bump-in bump-out lighting',
    ],
    scope: [
      {
        title: 'Temporary power and distribution',
        detail:
          'Generator or supply tie-in, distribution, RCD protection and load balancing across the site, tested and documented. This is the part that most often decides whether a show runs, and it is licensed electrical work.',
      },
      {
        title: 'Weather-rated fixtures and terminations',
        detail:
          'IP-rated fixtures chosen for where they actually sit, with terminations and cable runs built for water, dust and people standing on them — not indoor gear taped up and hoped for.',
      },
      {
        title: 'Rigging and long DMX runs',
        detail:
          'Fixtures rigged to structure or truss with the right hardware, and data topology designed for the distances a site actually has, so a run across a field does not turn into flickering fixtures at the far end.',
      },
      {
        title: 'Programmed before load-in, not during it',
        detail:
          'Scenes and cues built and pre-visualised off site so the bump-in window is spent installing rather than programming. You arrive at a rig that already does what it is meant to do.',
      },
      {
        title: 'Strike, repack and repeat set-ups',
        detail:
          'Struck and repacked so the next set-up is faster than the last. For touring or recurring events the rig is documented and cased to go back up the same way every time.',
      },
    ],
    constraintsTitle: 'What makes a temporary site different',
    constraints: [
      'The bump-in window is the real constraint. Everything that can be built, tested or programmed off site, is.',
      'Generator capacity and phase balance have to be settled before the design is locked, not after the fixtures are ordered.',
      'Weather is a design input on an outdoor site — IP rating, cable routes and terminations all follow from it.',
      'Temporary supply still has to be safe and tested. That is licensed work, and it is where corners get cut most often.',
      'A show has no second night. Redundancy on the things that would end it costs less than the alternative.',
    ],
    faqs: [
      {
        q: 'Do you work with our production company or run it ourselves?',
        a: 'Either. We work directly with event organisers, and we also work as the technical build partner behind production companies and creative agencies — including white-label, where the client only ever sees your team.',
      },
      {
        q: 'How far will you travel?',
        a: 'We are Melbourne based and work Australia-wide, and internationally. Travel, freight and accommodation are quoted openly as part of the job rather than buried in it.',
      },
      {
        q: 'Can you supply an operator for the event?',
        a: 'Yes, or we can program it to run unattended on a timeline or on simple triggers your team controls. Which one is right usually comes down to whether the show changes during the night.',
      },
    ],
    closing:
      'Send the site plan, the dates and the load-in window. Even a rough brief is enough to tell you what is realistic.',
  },

  {
    path: '/brand-activation-lighting',
    title: 'Brand Activations',
    shortLabel: 'Brand Activations',
    metaTitle: 'Brand Activation & Pop-Up Lighting | Lotron Electrical',
    metaDescription:
      'Interactive, sensor-driven light built to the creative brief, with accurate brand colour and pre-visualisation for sign-off. White-label delivery for agencies.',
    icon: '✨',
    headline: 'Brand Activation & Pop-Up Lighting',
    intro:
      'An activation has a creative brief and an opening date, and neither of them moves. We build lighting to both — including the interactive and responsive kind, where the light is the thing people came to stand in rather than the thing lighting it.',
    searchLanguage: [
      'brand activation lighting',
      'pop-up lighting installation',
      'experiential lighting',
      'interactive light installation',
      'shopfront and window lighting',
    ],
    scope: [
      {
        title: 'Built to the creative brief',
        detail:
          'We work from the concept the agency or brand already has — moodboards, renders, a deck — and turn it into something that can actually be built, powered and signed off, then tell you honestly where the concept and the physics disagree.',
      },
      {
        title: 'Brand colour that is actually your colour',
        detail:
          'RGBW rather than RGB where colour accuracy matters, calibrated so a brand colour reads correctly on the wall and on camera. Getting a specific brand colour out of coloured light is a different problem from getting it out of paint, and it is worth solving before opening night.',
      },
      {
        title: 'Interactive and sensor-driven pieces',
        detail:
          'Installations that respond to movement, touch, sound or input — built with the software as well as the hardware, since we write the control code in house rather than buying a fixed-function box and living with what it does.',
      },
      {
        title: 'Pre-visualisation for sign-off',
        detail:
          '3D renders and animated pre-vis so the client approves what they are going to get, before anything is fabricated. It is the cheapest point at which to change your mind.',
      },
      {
        title: 'Install, run and make good',
        detail:
          'Installed inside a short tenancy, run for the duration, then removed with the space made good. Landlord and centre-management requirements are part of the plan from the start.',
      },
    ],
    constraintsTitle: 'What makes an activation different',
    constraints: [
      'The opening date is immovable, so the schedule is built backwards from it with the long-lead items identified first.',
      'Short tenancies come with landlord and centre rules about fixings, power and access. They shape the design, so we get them early.',
      'Make-good on removal is part of the job, not a surprise at the end of it.',
      'It will be photographed. Fixtures, flicker and colour accuracy all have to hold up on camera, not just to the eye.',
      'Agencies often need us invisible. White-label delivery is normal here — your client, your brand, our build.',
    ],
    faqs: [
      {
        q: 'We are an agency. Can you work white-label?',
        a: 'Yes, and a good deal of our work runs that way. We can sit behind your team entirely, or come to client meetings as your technical partner — whichever the relationship needs.',
      },
      {
        q: 'Can you help while the concept is still forming?',
        a: 'That is the cheapest time to involve us. Technical feasibility, budget reality and pre-visualisation before a concept is pitched saves rebuilding it after it is sold.',
      },
      {
        q: 'Can it be reused at the next activation?',
        a: 'Often yes, if that is a goal from the start. Designing for reuse changes fixture choice, mounting and casing, so it is worth saying early rather than after the first build.',
      },
    ],
    closing:
      'Send the deck, the moodboard or the render. We will tell you what it costs to build and where it needs to change.',
  },

  {
    path: '/hospitality-lighting',
    title: 'Hospitality',
    shortLabel: 'Hospitality',
    metaTitle: 'Hospitality Lighting for Bars & Restaurants | Lotron Electrical',
    metaDescription:
      'Scenes for the whole trading day, warm dimming, and control a new starter can run on their first shift. Installed around trading by a licensed contractor.',
    icon: '🍸',
    headline: 'Hospitality Lighting for Bars, Restaurants & Hotels',
    intro:
      'Hospitality lighting has to look considered at six, hold up at midnight, and be simple enough that nobody has to think about it in between. We design the scenes across the whole trading day and install the control that switches between them on its own.',
    searchLanguage: [
      'restaurant lighting design and installation',
      'bar lighting installation',
      'hotel lighting control',
      'dimming and scene control',
      'feature lighting for hospitality fit-out',
    ],
    scope: [
      {
        title: 'Scenes for the whole trading day',
        detail:
          'Lunch, afternoon, dinner service, late and close are different rooms in the same space. We program them as named scenes on a schedule so the room changes with the service instead of when someone remembers.',
      },
      {
        title: 'Warm dimming and colour temperature',
        detail:
          'Light that warms as it dims, the way people expect an evening to feel, and colour temperature chosen for the food, the finishes and the skin tones in the room rather than for the spec sheet.',
      },
      {
        title: 'Feature and architectural elements',
        detail:
          'Back-of-bar, joinery, coves, feature walls and facades — addressable where it earns it, so a venue can shift its whole mood for an event without re-rigging anything.',
      },
      {
        title: 'Control that survives staff turnover',
        detail:
          'A wall panel or phone control with named scenes and a hard fallback to full-bright. The test is whether a new starter can run the room on their first shift without being shown.',
      },
      {
        title: 'Coordinated with the fit-out and signed off',
        detail:
          'Cable routes, circuits and switchboard work planned with the builder and the designer so the light is in the build rather than added to it — and certified by a licensed electrical contractor at the end.',
      },
    ],
    constraintsTitle: 'What makes a hospitality fit-out different',
    constraints: [
      'Trading usually continues. Staged, out-of-hours work that leaves a presentable room every morning is the normal shape of these jobs.',
      'Guests are present. Noise, dust and access are part of the plan, not an afterthought.',
      'Emergency and exit lighting is a compliance obligation that sits alongside the feature work and cannot be traded against it.',
      'Staff turnover is high. Anything that needs training will stop being used within a season.',
      'Lighting a menu is a real constraint — colour rendering matters more here than in almost any other sector.',
    ],
    faqs: [
      {
        q: 'Can this be done without closing?',
        a: 'Usually. Most hospitality work is staged overnight or through your quietest periods, with the space returned to service each day. Where a genuine closure is needed we identify it at quote stage so you can pick the window.',
      },
      {
        q: 'We are mid-way through a fit-out. Is it too late?',
        a: 'Depends on whether the walls and ceilings are closed. Before plaster is the ideal moment, but there is almost always a surface-mounted or retrofit route — it just costs more and constrains the design.',
      },
      {
        q: 'Can it tie into what we already have?',
        a: 'Often yes. Existing dimming and switching can frequently be brought under one control rather than replaced, so you end up with one panel instead of three.',
      },
    ],
    closing:
      'Send the floor plan or the fit-out drawings, and tell us how the room is meant to feel at each part of the day.',
  },

  {
    path: '/architectural-lighting',
    title: 'Architectural & Residential',
    shortLabel: 'Architectural & Residential',
    metaTitle: 'Architectural & Residential Feature Lighting | Lotron Electrical',
    metaDescription:
      'Facades, coves, feature walls and pools, with colour-changing light built into the structure rather than mounted onto it. Controlled from a phone or a wall panel.',
    icon: '🏛️',
    headline: 'Architectural & Residential Feature Lighting',
    intro:
      'Facades, feature walls, pools and homes, with colour-changing light built into the structure rather than mounted onto it afterwards. Integrated during construction where we can, retrofitted properly where we cannot, and controlled from a phone or a wall panel.',
    searchLanguage: [
      'architectural lighting installation',
      'facade lighting',
      'feature wall lighting',
      'pool and landscape lighting',
      'smart home colour lighting',
    ],
    scope: [
      {
        title: 'Facades and exterior features',
        detail:
          'Building facades, entries and landscape features lit with IP-rated addressable fixtures selected for the exposure they actually face — weather, UV and, near the coast, salt.',
      },
      {
        title: 'Coves, joinery and feature walls',
        detail:
          'Light integrated into the architecture, where the fixture is not visible and only the effect is. This is detailing work: the shadow line, the diffuser and the mounting depth decide whether it reads as architecture or as a strip light.',
      },
      {
        title: 'Pools, water and wet areas',
        detail:
          'Pool and water-feature lighting to the right IP and isolation requirements. This is one of the places where the electrical licence is not a formality — the compliance rules around water are strict and non-negotiable.',
      },
      {
        title: 'Built into the construction programme',
        detail:
          'Cable routes and fixture positions coordinated with the builder before the walls close. Involving us at first fix is the difference between a clean integrated result and a compromise.',
      },
      {
        title: 'Control from a phone or a wall panel',
        detail:
          'Scenes for everyday use and for the nights that are not everyday, controlled from a wall panel, a phone, or integrated into home automation you already run.',
      },
    ],
    constraintsTitle: 'What makes architectural work different',
    constraints: [
      'Timing beats everything. Cable routes have to be in before plaster, so the useful conversation happens at design stage, not at handover.',
      'Exterior fixtures are chosen for exposure, not for the catalogue photo. IP rating, UV and salt all shorten the list.',
      'Facade lighting can attract council or heritage requirements, and light spill onto neighbours is a real planning consideration.',
      'Anything around water carries strict compliance requirements. There is no informal version of that work.',
      'It has to still work in ten years. Accessible fixtures and documented control are worth more than the last ten percent of brightness.',
    ],
    faqs: [
      {
        q: 'Our build is already underway. When do you need to be involved?',
        a: 'Before the walls and ceilings close, if integrated light is the goal. After that, surface-mounted and retrofit options still exist and still look good — the design is just working around the building instead of with it.',
      },
      {
        q: 'Can you work with our architect or builder?',
        a: 'Yes, and it goes better when we do. We coordinate fixture positions, cable routes and switchboard requirements directly with the build team so nothing has to be cut back open.',
      },
      {
        q: 'We just want better downlights, not a custom build.',
        a: 'Then you want Dr Downlight — our RGBW downlight upgrade for homes and offices that want smart colour control without a custom installation.',
      },
    ],
    closing:
      'Send the plans, the elevations or a few photos of the space. Early is better than detailed.',
  },
]

/** Lookup used by the footer and by cross-links from the homepage. */
export const sectorByTitle = (title: string): Sector | undefined =>
  SECTORS.find((s) => s.title === title)
