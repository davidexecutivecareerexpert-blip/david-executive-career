import { useState } from 'react'
import { Check, RotateCcw, Shield, Globe, Mail, Sliders } from 'lucide-react'
import { DEFAULT_SETTINGS, useSiteSettings } from '../../lib/siteSettings'

export default function SettingsTab() {
  const { settings, updateSettings } = useSiteSettings()
  const [form, setForm] = useState(settings)
  const [saved, setSaved] = useState(false)

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    updateSettings(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const handleReset = () => {
    updateSettings(DEFAULT_SETTINGS)
    setForm(DEFAULT_SETTINGS)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <form onSubmit={handleSave} className="space-y-8">
      {/* 1. Live Consultation Availability */}
      <div className="rounded-2xl border border-hairline bg-white p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-charcoal/55">
          <Globe size={14} /> Live Client Availability
        </div>
        <h3 className="mt-1 font-serif text-xl font-semibold text-ink">
          Consultation Intake Status
        </h3>
        <p className="mt-1 text-sm text-charcoal/70">
          Controls the live availability indicator shown across your website and booking pages.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                availabilityStatus: 'accepting',
                availabilityText: 'Accepting New Executive Clients',
              })
            }
            className={`rounded-xl border p-4 text-left transition ${
              form.availabilityStatus === 'accepting'
                ? 'border-emerald-700 bg-emerald-700/10'
                : 'border-hairline bg-alabaster/50 hover:border-charcoal'
            }`}
          >
            <div className="flex items-center gap-2 font-medium text-ink">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
              Accepting New Clients
            </div>
            <p className="mt-1 text-xs text-charcoal/65">Displays active green availability badge</p>
          </button>

          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                availabilityStatus: 'waitlist',
                availabilityText: 'Waitlist Only — Next Cohort Opening Soon',
              })
            }
            className={`rounded-xl border p-4 text-left transition ${
              form.availabilityStatus === 'waitlist'
                ? 'border-amber-700 bg-amber-700/10'
                : 'border-hairline bg-alabaster/50 hover:border-charcoal'
            }`}
          >
            <div className="flex items-center gap-2 font-medium text-ink">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-600" />
              Waitlist Only
            </div>
            <p className="mt-1 text-xs text-charcoal/65">Signals high demand &amp; selective intake</p>
          </button>
        </div>

        <div className="mt-4">
          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
            Custom Status Banner Text
          </label>
          <input
            type="text"
            value={form.availabilityText}
            onChange={(e) => setForm({ ...form, availabilityText: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-hairline bg-alabaster/50 px-4 py-2.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* 2. Contact & Direct Executive Channels */}
      <div className="rounded-2xl border border-hairline bg-white p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-charcoal/55">
          <Mail size={14} /> Direct Executive Channels
        </div>
        <h3 className="mt-1 font-serif text-xl font-semibold text-ink">
          Contact &amp; Social Links
        </h3>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
              Official Email
            </label>
            <input
              type="email"
              value={form.contactEmail}
              onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-hairline bg-alabaster/50 px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
              WhatsApp Business (Optional)
            </label>
            <input
              type="text"
              placeholder="+234 800 000 0000"
              value={form.whatsappNumber}
              onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-hairline bg-alabaster/50 px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
              LinkedIn Profile URL
            </label>
            <input
              type="url"
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-hairline bg-alabaster/50 px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* 3. Hero Copy & Security */}
      <div className="rounded-2xl border border-hairline bg-white p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-charcoal/55">
          <Sliders size={14} /> Brand Copy &amp; Security
        </div>
        <h3 className="mt-1 font-serif text-xl font-semibold text-ink">
          Homepage Messaging &amp; Admin Passcode
        </h3>

        <div className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
              Hero Headline
            </label>
            <input
              type="text"
              value={form.heroHeadline}
              onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-hairline bg-alabaster/50 px-4 py-2.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
              Hero Subheadline
            </label>
            <textarea
              rows={2}
              value={form.heroSubheadline}
              onChange={(e) => setForm({ ...form, heroSubheadline: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-hairline bg-alabaster/50 px-4 py-2.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal/65">
              <Shield size={13} /> Admin Passcode
            </label>
            <input
              type="text"
              value={form.adminPasscode}
              onChange={(e) => setForm({ ...form, adminPasscode: e.target.value })}
              className="mt-1.5 w-full max-w-sm rounded-xl border border-hairline bg-alabaster/50 px-4 py-2.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Save / Reset Actions */}
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" className="btn-primary inline-flex items-center gap-2">
          {saved ? <Check size={16} /> : null}
          <span>{saved ? 'All Settings Saved!' : 'Save All Website Settings'}</span>
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-4 py-2.5 text-sm font-medium text-charcoal hover:border-ink"
        >
          <RotateCcw size={14} /> Reset Defaults
        </button>
      </div>
    </form>
  )
}
