import { ShieldCheck, Lock } from 'lucide-react'

interface ConfidentialityBadgeProps {
  compact?: boolean
}

export default function ConfidentialityBadge({ compact = false }: ConfidentialityBadgeProps) {
  if (compact) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-hairline bg-white/80 px-3.5 py-1.5 text-xs font-medium text-charcoal/80 backdrop-blur-sm">
        <Lock size={13} className="text-emerald-700" />
        <span>100% NDA &amp; Executive Confidentiality Protected</span>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-hairline bg-white/90 p-5 shadow-sm backdrop-blur-sm">
      <div className="flex items-start gap-3.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-700/20 bg-emerald-700/10 text-emerald-700">
          <ShieldCheck size={20} />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-serif text-base font-semibold text-charcoal">
              Strict Executive Confidentiality &amp; NDA Protocol
            </h4>
            <span className="rounded-full bg-emerald-700/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
              Verified Standard
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
            All career histories, proprietary business figures, board profiles, and consultation documents shared with{' '}
            <strong className="font-medium text-charcoal">David Executive Career</strong> are governed by strict non-disclosure protocols and are never shared or published without explicit written consent.
          </p>
        </div>
      </div>
    </div>
  )
}

