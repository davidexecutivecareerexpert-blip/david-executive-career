import { SiteBuilderCTA } from '../SiteBuilderRuntime'
import type { SiteBuilderSectionConfig } from '../../lib/siteBuilder'

export default function HomeConciergeBanner({ config }: { config?: SiteBuilderSectionConfig }) {

  return (
    <section className="bg-[#0B0D10] py-12 text-white md:py-16">
      <div className="container-x flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-verify">{config?.eyebrow || 'Private executive audit'}</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.08] sm:text-5xl">{config?.heading || 'Make the next leadership move with a clearer position.'}</h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/60">
            {config?.body || 'Discuss your current market position, target mandate, and the evidence required to move with confidence.'}
          </p>
        </div>
        {config && <SiteBuilderCTA page="home" section={config} className="shrink-0" />}
      </div>
    </section>
  )
}
