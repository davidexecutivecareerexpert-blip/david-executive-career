import Logo from './Logo'
import { useBooking } from '../BookingContext'

export default function Footer() {
  const { openBooking } = useBooking()
  return (
    <footer className="bg-obsidian text-white">
      <div className="container-x py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="inline-block rounded-md bg-white px-3 py-2">
              <Logo className="h-9" />
            </div>
            <h2 className="mt-8 max-w-md text-3xl font-semibold leading-tight sm:text-4xl">Your next role is a positioning problem. Let&rsquo;s solve it.</h2>
            <button onClick={() => openBooking()} className="mt-7 inline-flex rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-alabaster">Book Executive Audit</button>
          </div>
          <div>
            <p className="eyebrow !text-white/50">Explore</p>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {[['Transformations', '#transformations'], ['Process', '#process'], ['Packages', '#packages'], ['Client Wins', '#wins'], ['FAQ', '#faq']].map(([l, h]) => (
                <li key={h}><a href={h} className="hover:text-white">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow !text-white/50">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li>Global · Remote-first</li>
              <li>All engagements confidential</li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} David Executive Career. All rights reserved.</p>
          <p>Executive resumes · LinkedIn authority · Interview strategy</p>
        </div>
      </div>
    </footer>
  )
}
