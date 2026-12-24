// Roles and industries we prepare leaders for. Do NOT add client or employer names unless they are verified and permissioned.
const companies = ['Chief Executive Officers', 'Chief Financial Officers', 'Managing Directors', 'Board Directors', 'Vice Presidents', 'Technology', 'Financial Services', 'Consulting', 'Energy', 'Healthcare']

const palette = ['#FBBF24', '#34D399', '#38BDF8', '#F472B6', '#A78BFA', '#FB923C', '#2DD4BF', '#F87171', '#A3E635', '#60A5FA']

export default function Ticker() {
  const row = [...companies, ...companies]
  return (
    <section aria-label="Roles and industries we serve" className="border-y border-white/10 bg-ink py-3.5">
      <p className="eyebrow mb-2.5 text-center !text-white/60">Executive roles and industries we prepare leaders for</p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-10 pr-10">
          {row.map((c, i) => (
            <span key={i} className="whitespace-nowrap font-serif text-lg font-semibold tracking-tight" style={{ color: palette[i % companies.length % palette.length], textShadow: `0 0 18px ${palette[i % companies.length % palette.length]}55` }}>
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
