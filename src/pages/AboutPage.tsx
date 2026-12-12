import { motion } from 'framer-motion'
import { Award, Globe, ShieldCheck, ArrowRight } from 'lucide-react'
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
    icon: Globe,
    title: 'Global Market Calibration',
    desc: 'Resumes and executive bios engineered for international boards, Fortune 500 enterprises, and retained executive search firms across North America, UK & Europe, Continental Europe, the Middle East, and Asia-Pacific.',
  },
  {
    icon: Award,
    title: 'Quantified Boardroom Storytelling',
    desc: 'We eliminate passive task lists and translate your tenure into clear P&L governance, revenue growth, M&A execution, and organizational scale.',
  },
  {
    icon: ShieldCheck,
    title: '1-on-1 Bespoke Execution',
    desc: 'Zero automated templates or junior outsourcing. Every career narrative is crafted directly through private executive consultation.',
  },
]

function AboutContent() {
  const { openBooking } = useBooking()
  const { settings } = useSiteSettings()

  return (
    <div className="pt-24 pb-12 md:pt-28 md:pb-16">
      <AuraReveal beat={1} variant="glide-left">
      <section className="container-x">
        <div className="grid items-start gap-6 md:gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <AuraCard className="rounded-3xl bg-white p-8 shadow-sm">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
              About David Executive Career
            </span>
            <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              Clear, Credible Career Positioning for Senior Decision-Makers.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-charcoal/80 md:text-lg">
              At senior leadership levels, career progression is rarely decided by who worked the hardest—it is decided by who communicates strategic value with the clearest authority.
            </p>
            <p className="mt-4 text-base leading-relaxed text-charcoal/75">
              <strong>David Executive Career</strong> was founded to bridge the gap between high-performing Directors, Vice Presidents, and C-Suite executives and the global opportunities they deserve. By combining modern ATS precision with classic boardroom positioning, we ensure your credentials command immediate respect before you ever enter the interview room.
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
                  The standard is not volume. It is clarity, authority, and evidence.
                </p>
              </div>
            </div>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => openBooking()}
                className="btn-primary inline-flex items-center gap-2"
              >
                <span>Schedule a Private Consultation</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>
          </AuraCard>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-3xl border border-hairline bg-white p-8 shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">
              Advisory Standards
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
              Why Senior Leaders Trust Our Practice
            </h2>
            <div className="mt-5 rounded-xl border border-emerald-verify/20 bg-emerald-verify/[0.045] px-4 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-verify">Operating base</p>
              <p className="mt-1 text-sm font-semibold text-ink">{settings.operatingBase}</p>
            </div>
            <AuraStaggerGroup className="mt-6 space-y-6">
              {PILLARS.map((p) => {
                const Icon = p.icon
                return (
                  <AuraStaggerItem key={p.title} className="flex gap-4">
                  <div className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hairline bg-alabaster text-ink">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-serif text-base font-semibold text-ink">{p.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{p.desc}</p>
                    </div>
                  </div>
                  </AuraStaggerItem>
                )
              })}
            </AuraStaggerGroup>
          </motion.div>
        </div>

        <div className="mt-8 md:mt-10">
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
      <SeoHead title="About David Executive Career | Executive Career Advisory" description="Learn about David Executive Career's global executive positioning standards." path="/about" />
      <AboutContent />
    </PageShell>
  )
}
