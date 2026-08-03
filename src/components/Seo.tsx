import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { headFor, SEO_ATTR } from '../content/seo'

/**
 * Keeps `<head>` in agreement with the route after a client-side navigation.
 *
 * WHY THIS EXISTS AT ALL. The build bakes the correct tags into each route's HTML, so a
 * cold load of any URL is already right and this component has nothing to fix. What it fixes
 * is the second page: React Router changes the URL without a document load, so without this
 * a visitor who clicks from the homepage to a sector page keeps the homepage's title in the
 * tab and its description in the DOM. Google renders JavaScript and crawls each URL cold, so
 * that would not usually cost a ranking — it is simply wrong, and it is wrong in the one
 * place a person can see it.
 *
 * WHY IT MANIPULATES THE DOM INSTEAD OF RENDERING TAGS. React 19 hoists a `<title>`, `<meta>`
 * or `<link>` rendered anywhere in the tree up into `<head>`. That is the obvious way to
 * write this and it is the wrong one here, because hoisting *appends* — it does not know
 * about the tags the build already wrote into the HTML, so every page would end up with two
 * descriptions, two canonicals and two Open Graph blocks, one of them stale, with no error
 * raised anywhere. Removing the previous set by marker and writing a fresh one is the only
 * version where the head is provably the tags for the current route and nothing else.
 *
 * ONE INSTANCE, MOUNTED IN `App`. Pages do not opt in. If a page had to remember to declare
 * its own metadata then a new page would ship with the last one's, which is exactly the
 * failure DEM-04's acceptance test — every page has a unique title and description — is
 * checking for. Metadata is looked up from the path in `content/seo.ts`, so adding a route
 * to the router without adding it there is visible immediately: it falls back to the
 * not-found tags, which carry `noindex` and no canonical, so the omission shows up as a page
 * that refuses to be indexed rather than as one quietly wearing another page's identity.
 */
export default function Seo() {
  const { pathname } = useLocation()

  // Layout effect, not effect: this runs before the browser paints, so the tab title never
  // shows the previous page's text for a frame during a navigation.
  useLayoutEffect(() => {
    const { title, tags } = headFor(pathname)
    const head = document.head

    document.title = title
    head.querySelectorAll(`[${SEO_ATTR}]`).forEach((node) => node.remove())

    for (const { tag, attrs, text } of tags) {
      const el = document.createElement(tag)
      for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value)
      el.setAttribute(SEO_ATTR, '')
      if (text !== undefined) el.textContent = text
      head.appendChild(el)
    }
  }, [pathname])

  return null
}
