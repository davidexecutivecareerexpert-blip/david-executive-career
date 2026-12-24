import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import TransformationsPage from './pages/TransformationsPage'
import ServicesPage from './pages/ServicesPage'
import AboutPage from './pages/AboutPage'
import BookPage from './pages/BookPage'
import { checkAndRunAutoPublish } from './lib/autoArticleEngine'
import ErrorBoundary from './components/ErrorBoundary'
import { BookingProvider } from './BookingContext'
import BookingModal from './components/BookingModal'
import ConsultationRouter from './components/ConsultationRouter'

const Admin = lazy(() => import('./pages/Admin'))
const ArticlesPage = lazy(() => import('./pages/ArticlesPage'))
const InsightsPage = lazy(() => import('./pages/InsightsPage'))
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'))
const TermsPage = lazy(() => import('./pages/TermsPage'))
const FocusSectionPage = lazy(() => import('./pages/FocusSectionPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

const routeFallback = <div className="min-h-[40vh] p-10 text-sm text-charcoal/60">Loading executive content…</div>

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    // Lazy pages render after navigation, so wait briefly for the target section.
    let tries = 0
    const timer = window.setInterval(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        window.clearInterval(timer)
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96, behavior: 'smooth' })
      } else if (++tries > 40) {
        window.clearInterval(timer)
      }
    }, 100)
    return () => window.clearInterval(timer)
  }, [pathname, hash])
  return null
}

export default function App() {
  useEffect(() => {
    void checkAndRunAutoPublish()
  }, [])

  return (
    <ErrorBoundary>
      <BookingProvider>
        <ScrollToTop />
      <Suspense fallback={routeFallback}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/transformations" element={<TransformationsPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="/focus/:slug" element={<FocusSectionPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
        <BookingModal />
        <ConsultationRouter />
      </BookingProvider>
    </ErrorBoundary>
  )
}
