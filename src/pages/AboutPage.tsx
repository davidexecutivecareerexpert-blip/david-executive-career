import { motion } from 'framer-motion'
import { ArrowRight, Globe, ShieldCheck, Target } from 'lucide-react'
import PageShell from '../components/PageShell'
import IndustriesGrid from '../components/IndustriesGrid'
import ConfidentialityBadge from '../components/ConfidentialityBadge'
import { useBooking } from '../BookingContext'
import { handleArticleImageError } from '../lib/articlesStore'
import { AuraCard, AuraReveal, AuraStaggerGroup, AuraStaggerItem } from '../components/AuraReveal'
import SeoHead from '../components/SeoHead'
import { useSiteSettings } from '../lib/siteSettings'

const PILLARS = [
  {
    number: '01',
    title: 'Strategic Career Positioning',
    description:
      'Translating your career history, leadership scope, and measurable results into a sharp, recruiter-ready narrative that stands out in competitive executive searches.',
    Icon: Target,
  },
  {
    number: '02',
    title: 'Executive Opportunity Access',
    description:
      'Identifying and matching qualified professionals with high-value leadership roles, retained search channels, and global career pathways.',
    Icon: Globe,
  },
  {
    number: '03',
    title: 'Personalized Career Advisory',
    description:
      'Providing discreet, one-on-one strategic guidance for career transitions, executive interviews, and long-term career growth.',
    Icon: ShieldCheck,
  },
] as const

function AboutContent() {
  const { openBooking } = useBooking()
  const { settings } = useSiteSettings()

  return (
    <div className="pt-24 pb-12 md:pt-28 md:pb-16">
      <AuraReveal beat={1} variant="glide-left">
        <section className="container-x">
          <div className="grid items-start gap-6 md:gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <AuraCard className="rounded-3xl bg-white p-8 shadow-sm sm:p-10">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                  David Eniola · Founder and Principal Executive Career Strategist
                </p>
                <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-ink md:text-5xl">
                  David Executive Career: Where Professional Potential Meets Opportunity.
                </h1>
                <p className="mt-6 text-base leading-relaxed text-charcoal/80 md:text-lg">
                  David Executive Career was founded by David Eniola, a career strategist and recruitment specialist with over four years of hands-on experience in executive recruitment, talent sourcing, and career advisory. Built on a clear belief that capable professionals deserve direct access to career-defining roles, David established the practice to connect proven leaders with the organizations actively searching for them. Our work goes far beyond standard resume writing or transactional recruiting. We combine one-on-one career advisory, clear market positioning, and targeted opportunity strategy to help accomplished professionals step into their next leadership chapter.
                </p>
                <div className="mt-8 overflow-hidden rounded-2xl border border-hairline bg-obsidian shadow-[0_30px_70px_-50px_rgba(10,10,10,0.55)]">
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1524230572899-a752b3835840?auto=format&fit=crop&w=1400&q=85"
                      alt="Classic neoclassical executive architecture"
                      onError={handleArticleImageError}
                      className="h-full w-full object-cover grayscale-[35%] sepia-[18%] transition duration-700 hover:grayscale-0 hover:sepia-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
                    <p className="absolute bottom-5 left-6 max-w-sm font-serif text-lg leading-snug text-white">
                      Clear positioning. Direct access. A stronger next chapter.
                    </p>
                  </div>
                </div>
              </motion.div>
            </AuraCard>

            <div className="space-y-6">
              <AuraCard className="rounded-3xl bg-obsidian p-8 text-white shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-verify">Our Mission</p>
                <p className="mt-4 font-serif text-2xl leading-snug">
                  To help accomplished professionals clearly communicate their commercial value, build stronger market positioning, and connect with leadership roles matched to their qualifications, track record, and long-term goals.
                </p>
              </AuraCard>

              <AuraCard className="rounded-3xl border border-hairline bg-white p-8 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">Operating base</p>
                <p className="mt-2 text-lg font-semibold">{settings.operatingBase}</p>
                <div className="mt-6 border-t border-hairline pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">Our Vision</p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                    To stand as a globally trusted career strategy and talent advisory practice, defined by integrity, discretion, tailored execution, and measurable career outcomes.
                  </p>
                </div>
                <div className="mt-6 border-t border-hairline pt-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">Our Commitment</p>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                    Every leader brings a distinct career background, capability set, and ambition. We treat every engagement with individual focus, strict confidentiality, and attention to opportunities that genuinely matter.
                  </p>
                </div>
              </AuraCard>
            </div>
          </div>

          <div className="mt-10">
            <p className="eyebrow">Our three-pillar approach</p>
            <AuraStaggerGroup className="mt-8 grid gap-6 lg:grid-cols-3">
              {PILLARS.map(({ number, title, description, Icon }) => (
                <AuraStaggerItem key={number}>
                  <AuraCard className="flex h-full min-h-[290px] flex-col rounded-2xl bg-white p-7">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-3xl text-charcoal/20">{number}</span>
                      <span className="rounded-xl border border-hairline bg-alabaster p-3 text-emerald-verify">
                        <Icon size={20} />
                      </span>
                    </div>
                    <h2 className="mt-8 text-xl font-semibold">{title}</h2>
                    <p className="mt-4 text-sm leading-relaxed text-charcoal/70">{description}</p>
                  </AuraCard>
                </AuraStaggerItem>
              ))}
            </AuraStaggerGroup>
          </div>

          <AuraCard className="mt-10 grid overflow-hidden rounded-3xl bg-obsidian text-white lg:grid-cols-[1fr_0.8fr]">
            <div className="p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-verify">Founder & Principal Strategist</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold">David Eniola</h2>
              <p className="mt-2 text-sm text-white/65">Founder and Principal Executive Career Strategist</p>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70">
                Every engagement begins with your career, your ambitions, and the leadership opportunities that genuinely fit.
              </p>
            </div>
            <div className="border-t border-white/10 p-8 lg:border-l lg:border-t-0">
              <div className="relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-hairline shadow-sm">
                <img
                  src="/david.jpg"
                  alt="David Eniola, Founder and Principal Executive Career Strategist"
                  onError={handleArticleImageError}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/20 bg-ink/80 p-3 backdrop-blur-sm">
                  <p className="text-xs font-semibold text-white">David Eniola | Founder & Principal Executive Career Strategist</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-verify">Global Remote Advisory</p>
                </div>
              </div>
              <button type="button" onClick={() => openBooking()} className="btn-primary mt-6 w-full bg-white !text-ink hover:bg-white/90">
                Schedule a Private Consultation <ArrowRight size={15} />
              </button>
            </div>
          </AuraCard>

          <div className="mt-10">
            <ConfidentialityBadge />
          </div>
        </section>
      </AuraReveal>

      <AuraReveal beat={2} variant="glide-right"><IndustriesGrid /></AuraReveal>
    </div>
  )
}

export default function AboutPage() {
  return (
    <PageShell>
      <SeoHead title="About David Eniola | David Executive Career" description="Meet David Eniola, Founder and Principal Executive Career Strategist." path="/about" />
      <AboutContent />
    </PageShell>
  )
}
