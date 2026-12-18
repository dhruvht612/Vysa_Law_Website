import { Suspense, lazy, useEffect, useRef } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import { Navigation7 } from './components/ui/navigation-7'
import { Footer } from './components/Footer'
import Announcement4 from './components/ui/announcement-4'
import { areas } from './data/areas'
import { articles } from './data/articles'
import Home from './pages/Home'
import About from './pages/About'
import PracticeAreas from './pages/PracticeAreas'
import AreaPage from './pages/AreaPage'
import Attorney from './pages/Attorney'
import Insights from './pages/Insights'
import Article from './pages/Article'
import Contact from './pages/Contact'
import Resources from './pages/Resources'
import ClosingCosts from './pages/ClosingCosts'
import Consultation from './pages/Consultation'
import { Privacy, LegalNotice } from './pages/Legal'
import NotFound from './pages/NotFound'
// The staff area is loaded only when someone opens /admin, so visitors never download it.
const Overview = lazy(() => import('./admin/Overview'))
const Enquiries = lazy(() => import('./admin/Enquiries'))
const Appointments = lazy(() => import('./admin/Appointments'))
const Articles = lazy(() => import('./admin/Articles'))
const Analytics = lazy(() => import('./admin/Analytics'))
const SiteEditor = lazy(() => import('./admin/SiteEditor'))
const AdminSettings = lazy(() => import('./admin/Settings'))
import { ROUTER_MODE } from './lib/router'

function RouteEffects({ mainRef }: { mainRef: React.RefObject<HTMLElement | null> }) {
  const { pathname } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    window.scrollTo(0, 0)
    if (first.current) { first.current = false; return }
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname, mainRef])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  if (pathname.startsWith('/admin')) {
    return (
      <>
        <RouteEffects mainRef={mainRef} />
        <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
          <Suspense fallback={<p role="status" className="p-10 text-subtle">Loading the staff area…</p>}>
          <Routes>
            <Route path="/admin" element={<Overview />} />
            <Route path="/admin/enquiries" element={<Enquiries />} />
            <Route path="/admin/appointments" element={<Appointments />} />
            <Route path="/admin/analytics" element={<Analytics />} />
            <Route path="/admin/site" element={<SiteEditor />} />
            <Route path="/admin/articles" element={<Articles />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
          </Suspense>
        </main>
      </>
    )
  }
  return (
    <>
      <a href="#main" className="skip" onClick={(e) => { e.preventDefault(); mainRef.current?.focus() }}>Skip to content</a>
      <RouteEffects mainRef={mainRef} />
      <Announcement4 />
      <Navigation7 />
      <main id="main" ref={mainRef} tabIndex={-1}>
        <div key={pathname} className="page-in">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/practice-areas" element={<PracticeAreas />} />
            {areas.map((a) => <Route key={a.id} path={`/practice-areas/${a.id}`} element={<AreaPage id={a.id} />} />)}
            <Route path="/attorney/trupti-vyas" element={<Attorney />} />
            <Route path="/insights" element={<Insights />} />
            {articles.map((a) => <Route key={a.slug} path={`/insights/${a.slug}`} element={<Article slug={a.slug} />} />)}
            <Route path="/resources" element={<Resources />} />
            <Route path="/resources/closing-costs" element={<ClosingCosts />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/consultation" element={<Consultation />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/legal-notice" element={<LegalNotice />} />
            <Route path="*" element={ROUTER_MODE === 'hash' ? <Navigate to="/" replace /> : <NotFound />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </>
  )
}
