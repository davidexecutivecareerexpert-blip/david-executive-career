// Company names shown here must reflect places clients have genuinely landed interviews/offers.
// Edit this list to match your real client outcomes.
const companies = ['Google', 'McKinsey & Company', 'Goldman Sachs', 'Microsoft', 'Amazon', 'Deloitte', 'Stripe', 'Unilever', 'Shell', 'HSBC']

export default function Ticker() {
  const row = [...companies, ...companies]
  return (
    <section aria-label="Companies where clients landed interviews" className="border-y border-white/10 bg-ink py-7">
      <p className="eyebrow mb-5 text-center !text-white/60">Our leaders have interviewed &amp; landed offers at</p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-14 pr-14">
          {row.map((c, i) => (
            <span key={i} className="whitespace-nowrap font-serif text-2xl font-semibold tracking-tight text-white">
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
