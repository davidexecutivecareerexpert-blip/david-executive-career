import PageShell from '../components/PageShell'
import SeoHead from '../components/SeoHead'

export default function TermsPage() {
  return (
    <PageShell>
      <SeoHead title="Terms of Advisory Engagement | David Executive Career" description="Terms governing executive career advisory engagements and final document ownership." path="/terms" />
      <div className="pt-24 pb-12 md:pt-28 md:pb-16">
        <section className="container-x max-w-4xl">
          <p className="eyebrow">Legal & engagement</p>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Terms of Advisory Engagement</h1>
          <p className="mt-5 text-lg leading-relaxed text-charcoal/70">
            These terms define the scope and standards of executive career advisory engagements.
          </p>
          <div className="mt-8 space-y-8 rounded-3xl border border-hairline bg-white p-8 sm:p-10 md:mt-10">
            <section>
              <h2 className="text-2xl font-semibold">Advisory scope</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                Services are bespoke and confirmed in writing after an initial career and mandate review. Advisory work does not guarantee interviews, appointments, compensation outcomes, or placement.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold">Mutual NDA protection</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                Both parties agree to protect confidential career, commercial, compensation, and strategic information disclosed during the engagement. A separate NDA may be executed where requested.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold">Final document ownership</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                Upon full payment, the client receives ownership of the final career documents prepared for their personal use. David Executive Career retains ownership of its underlying methodologies, templates, and advisory frameworks.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold">Responsible use</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                Clients remain responsible for the accuracy of supplied career information and for all representations made to employers, boards, and search partners.
              </p>
            </section>
          </div>
        </section>
      </div>
    </PageShell>
  )
}
