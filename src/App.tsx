import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Seo from './components/Seo'
import Home from './pages/Home'
import Services from './pages/Services'
import Portfolio from './pages/Portfolio'
import DrDownlight from './pages/DrDownlight'
import Contact from './pages/Contact'
import Sector from './pages/Sector'
import NotFound from './pages/NotFound'
import { SECTORS } from './content/sectors'

/**
 * React Router keeps the scroll position across a navigation, so a click near the bottom of
 * one page lands you near the bottom of the next one. The homepage sector cards make that
 * very visible — the cards sit well down the page, so without this you arrive halfway into
 * the sector page and never see its headline.
 *
 * A hash is left alone: an inbound link to `/nightclub-lighting#enquire` means the form, and
 * scrolling that to the top would defeat it.
 */
function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <Seo />
      <ScrollToTop />
      <Navbar />
      <main style={{ minHeight: '100vh', paddingTop: 0 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/dr-downlight" element={<DrDownlight />} />
          <Route path="/contact" element={<Contact />} />

          {/*
            Five explicit routes generated from the data, not one `/sectors/:slug` wildcard.
            The paths are keyword-first because these are paid-ad destinations as much as
            organic ones, and five real routes have no invalid-slug case to handle — a
            wildcard would introduce one this site does not currently have.
          */}
          {SECTORS.map((sector) => (
            <Route key={sector.path} path={sector.path} element={<Sector content={sector} />} />
          ))}

          {/*
            Last, and a catch-all. Without it an unknown path matches no route and `<main>`
            renders empty — navbar and footer around a blank column, with a 200 status and no
            indication anything went wrong. This also covers `/404` itself, which the build
            emits as a file but the router would otherwise not know.
          */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
