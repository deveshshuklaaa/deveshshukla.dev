import { useEffect, useRef } from 'react'
import { useHashRoute, HOME_HREF } from './lib/router.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import CaseStudy from './pages/CaseStudy.jsx'

const shellStyle = {
  maxWidth: 'var(--content-max)',
  margin: '0 auto',
  padding: '24px clamp(16px, 4vw, 48px) 32px',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  gap: 20,
}

const HOME_TITLE = 'Devesh Shukla, Software & AI/ML developer'

function NotFound() {
  return (
    <main id="content" tabIndex={-1} style={{ padding: '48px 0', minHeight: '40vh' }}>
      <h1>Page not found</h1>
      <p>That page does not exist.</p>
      <a href={HOME_HREF}>Back to home</a>
    </main>
  )
}

export default function App() {
  const route = useHashRoute()

  useEffect(() => {
    if (route.page === 'home') document.title = HOME_TITLE
    else if (route.page === 'notFound') document.title = `Not found | ${HOME_TITLE}`
  }, [route.page])

  const routeKey = route.page === 'project' ? `project:${route.slug}` : route.page
  const prevKey = useRef(null)

  // Move focus to the new page's h1 after a route change (not on first load,
  // and not when the hash is an in-page anchor such as #work).
  useEffect(() => {
    const first = prevKey.current === null
    prevKey.current = routeKey
    if (first) return
    const hash = window.location.hash
    const isAnchor = hash !== '' && hash !== '#' && !hash.startsWith('#/')
    if (isAnchor) return
    const h1 = document.querySelector('main h1')
    if (h1) {
      h1.setAttribute('tabindex', '-1')
      h1.focus({ preventScroll: true })
    }
  }, [routeKey])

  const skipToContent = (e) => {
    e.preventDefault()
    document.getElementById('content')?.focus()
  }

  return (
    <div style={shellStyle}>
      <a className="skip-link" href="#content" onClick={skipToContent}>
        Skip to content
      </a>
      <Header />
      {route.page === 'home' && <Home />}
      {route.page === 'project' && (
        <main id="content" tabIndex={-1}>
          <CaseStudy slug={route.slug} />
        </main>
      )}
      {route.page === 'notFound' && <NotFound />}
      <Footer />
    </div>
  )
}
