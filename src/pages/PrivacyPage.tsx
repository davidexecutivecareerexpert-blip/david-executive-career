import PageShell from '../components/PageShell'
import SeoHead from '../components/SeoHead'

export default function PrivacyPage() {
  return (
    <PageShell>
      <SeoHead title="Privacy & Confidentiality | David Executive Career" description="How David Executive Career protects executive career information and confidential documents." path="/privacy" />
      <div className="pt-24 pb-12 md:pt-28 md:pb-16">
        <section className="container-x max-w-4xl">
          <p className="eyebrow">Legal & confidentiality</p>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Executive Privacy & Confidentiality</h1>
          <p className="mt-5 text-lg leading-relaxed text-charcoal/70">
            Confidentiality is a core advisory standard. This policy explains how personal career information is handled when you request an executive consultation or submit a dossier.
          </p>
          <div className="mt-8 space-y-8 rounded-3xl border border-hairline bg-white p-8 sm:p-10 md:mt-10">
            <section>
              <h2 className="text-2xl font-semibold">Strict executive confidentiality</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                Career histories, compensation information, board profiles, and consultation documents are used solely to assess and deliver your requested advisory scope. They are never published or shared without explicit written consent.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold">Encrypted resume storage</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                Submitted resumes and supporting documents are stored through secured infrastructure with access restricted to authorized advisory operations. Transmission and storage controls are reviewed as part of the service delivery process.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold">No third-party data sharing</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                Personal information is not sold or shared with employers, recruiters, advertisers, or unrelated third parties. Limited service providers may process information only where required to operate the consultation and communication systems.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-semibold">Client right to deletion</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                You may request deletion of your submitted personal information and resume files at any time, subject to lawful record-retention obligations and any active engagement requirements.
              </p>
            </section>
          </div>
        </section>
      </div>
    </PageShell>
  )
}
