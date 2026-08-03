import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import {
  NOT_FOUND_PATH,
  renderHead,
  robotsTxt,
  ROUTES,
  sitemapXml,
  SEO_PLACEHOLDER,
} from './src/content/seo'

/**
 * Writes each route's `<head>` into its own HTML file at build time.
 *
 * WHY THE BUILD DOES THIS AND NOT THE APP. This is a client-rendered SPA, so every URL is
 * served the same shell and the app fills it in. Google renders JavaScript and would see the
 * right tags either way — but the Open Graph and Twitter card scrapers do not run any, and
 * neither do most link-preview bots. Left to the app alone, every sector page shared into
 * Facebook, LinkedIn or a group chat would preview as the homepage. So the build emits a real
 * `dist/<route>/index.html` per route with that route's title, description, canonical, cards
 * and JSON-LD already in it, and `components/Seo.tsx` only has to keep up after a client-side
 * navigation.
 *
 * THERE IS NO REWRITE BEHIND THIS, AND THAT IS WHY EVERY ROUTE NEEDS A FILE. An earlier
 * version of this comment claimed `public/_redirects` sent everything else to `/index.html`.
 * It did not: `_redirects` is a Netlify and Cloudflare Pages convention and Render has never
 * read it, so the file sat in the repo doing nothing and the ten files written below are the
 * only reason a cold URL load works at all. The file is gone (DEM-11) so that nobody reads it
 * as a safety net again. The practical consequence: a route added to `ROUTES` gets a file and
 * works; a path with no file is a real 404, which is what `404.html` is for.
 */
function seoBuild(): Plugin {
  return {
    name: 'lotron-seo-build',
    apply: 'build',
    async writeBundle(options) {
      const outDir = options.dir
      if (!outDir) throw new Error('[lotron-seo] no output directory')

      const shell = await readFile(join(outDir, 'index.html'), 'utf8')

      // A missing marker means index.html was edited without knowing about this plugin. Fail
      // the build: the alternative is ten pages that silently ship with no title at all.
      if (!shell.includes(SEO_PLACEHOLDER)) {
        throw new Error(
          `[lotron-seo] ${SEO_PLACEHOLDER} is not in index.html — every page would ship with no ` +
            'title, description, canonical or structured data. Put the marker back in <head>.',
        )
      }

      for (const route of ROUTES) {
        const html = shell.replace(SEO_PLACEHOLDER, renderHead(route))
        const file = route === '/' ? join(outDir, 'index.html') : join(outDir, route, 'index.html')
        await mkdir(dirname(file), { recursive: true })
        await writeFile(file, html)
      }

      // The not-found page, at the filename static hosts conventionally serve for a path that
      // matched nothing. It is written from the same shell as every other page, so it arrives
      // with the real stylesheet and the real app rather than as a bare HTML document — the
      // router then renders `NotFound` for whatever path the visitor actually asked for.
      await writeFile(
        join(outDir, '404.html'),
        shell.replace(SEO_PLACEHOLDER, renderHead(NOT_FOUND_PATH)),
      )

      await writeFile(join(outDir, 'sitemap.xml'), sitemapXml())
      await writeFile(join(outDir, 'robots.txt'), robotsTxt())
    },
  }
}

/**
 * The same substitution for `vite dev`, which serves index.html from memory and never reaches
 * the build hook above. It can only inject one route's tags — the homepage's — because the
 * dev server hands the same document to every URL; `components/Seo.tsx` corrects it on mount.
 * Development therefore behaves like the SPA-only version of the site, which is the right way
 * round: the runtime path is the one that needs exercising locally.
 */
function seoDev(): Plugin {
  return {
    name: 'lotron-seo-dev',
    apply: 'serve',
    transformIndexHtml(html) {
      return html.replace(SEO_PLACEHOLDER, renderHead('/'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), seoDev(), seoBuild()],
})
