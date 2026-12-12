import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import TransformationsPage from './pages/TransformationsPage'
import ServicesPage from './pages/ServicesPage'
import AboutPage from './pages/AboutPage'
import InsightsPage from './pages/InsightsPage'
import ArticlesPage from './pages/ArticlesPage'
import BookPage from './pages/BookPage'
import { checkAndRunAutoPublish } from './lib/autoArticleEngine'

const Admin = lazy(() => import('./pages/Admin'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])
  return null
}

export default function App() {
  useEffect(() => {
    void checkAndRunAutoPublish()
  }, [])

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/transformations" element={<TransformationsPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/insights" element={<InsightsPage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/book" element={<BookPage />} />
        <Route
          path="/admin"
          element={
            <Suspense fallback={<div className="p-10 text-sm text-charcoal/60">Loading</div>}>
              <Admin />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
