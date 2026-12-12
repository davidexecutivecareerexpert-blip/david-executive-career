import { ArrowRight, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageShell from '../components/PageShell'
import SeoHead from '../components/SeoHead'

export default function NotFoundPage() {
  return (
    <PageShell>
      <SeoHead title="Page Not Found | David Executive Career" description="The requested page could not be found." path="/404" />
      <section className="flex min-h-[78vh] items-center bg-[#EAE6DC] py-12 md:py-16">
        <div className="container-x">
          <div className="mx-auto max-w-3xl rounded-3xl border border-hairline bg-white/90 p-8 text-center shadow-[0_35px_90px_-60px_rgba(10,10,10,0.55)] backdrop-blur-sm sm:p-12">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-verify/20 bg-emerald-verify/10 text-emerald-verify">
              <Compass size={25} />
            </span>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-charcoal/50">404 · Executive route unavailable</p>
            <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">This corridor does not exist.</h1>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-charcoal/70">
              Return to the executive journal, explore your career transformation, or request a private advisory consultation.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/" className="btn-primary">Return Home <ArrowRight size={15} /></Link>
              <Link to="/articles" className="btn-outline">Read Articles</Link>
              <Link to="/book" className="btn-outline">Submit Executive Dossier &amp; Resume</Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
