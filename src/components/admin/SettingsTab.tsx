import { useEffect, useState } from 'react'
import { CalendarClock, Check, RotateCcw, Shield, Globe, Mail, Newspaper, Sliders } from 'lucide-react'
import { DEFAULT_SETTINGS, useSiteSettings } from '../../lib/siteSettings'
import { publishNextScheduledArticle } from '../../lib/autoArticleEngine'

export default function SettingsTab() {
  const { settings, updateSettings } = useSiteSettings()
  const [form, setForm] = useState(settings)
  const [saved, setSaved] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [publishMessage, setPublishMessage] = useState('')

  useEffect(() => setForm(settings), [settings])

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

  const publishNow = async () => {
    setPublishing(true)
    setPublishMessage('')
    updateSettings(form)
    try {
      const article = await publishNextScheduledArticle(form.autoPublishConfig.focusCategory, false)
      setPublishMessage(article ? `"${article.title}" published live.` : 'Every briefing in this focus is already published.')
    } catch (error) {
      setPublishMessage(error instanceof Error ? error.message : 'Unable to publish the next briefing.')
    } finally {
      setPublishing(false)
    }
  }

  const lastPublished = form.autoPublishConfig.lastAutoPublishedAt
    ? new Date(form.autoPublishConfig.lastAutoPublishedAt).toLocaleString()
    : 'Not published yet'
  const nextScheduled = form.autoPublishConfig.lastAutoPublishedAt
    ? new Date(
        new Date(form.autoPublishConfig.lastAutoPublishedAt).getTime()
          + form.autoPublishConfig.intervalDays * 24 * 60 * 60 * 1000,
      ).toLocaleDateString()
    : 'Ready now'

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

        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
              Operating Base / Headquarters
            </label>
            <input
              type="text"
              value={form.operatingBase}
              onChange={(e) => setForm({ ...form, operatingBase: e.target.value })}
              placeholder="Global Remote Advisory"
              className="mt-1.5 w-full rounded-xl border border-hairline bg-alabaster/50 px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:bg-white focus:outline-none"
            />
          </div>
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
              placeholder="+44 20 7946 0000"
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

      {/* 3. Automated Article Publishing */}
      <div className="rounded-2xl border border-hairline bg-white p-6">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-charcoal/55">
          <Newspaper size={14} /> Automated Article Publishing
        </div>
        <div className="mt-1 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-xl font-semibold text-ink">Executive Briefing Engine</h3>
            <p className="mt-1 text-sm text-charcoal/70">
              Publishes authoritative executive career briefings every 2–3 days. Save settings to activate or pause the schedule.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
              form.autoPublishConfig.enabled ? 'bg-emerald-verify/10 text-emerald-verify' : 'bg-charcoal/10 text-charcoal/60'
            }`}>
              {form.autoPublishConfig.enabled ? 'Active' : 'Paused'}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={form.autoPublishConfig.enabled}
              onClick={() =>
                setForm({
                  ...form,
                  autoPublishConfig: {
                    ...form.autoPublishConfig,
                    enabled: !form.autoPublishConfig.enabled,
                  },
                })
              }
              className={`relative h-7 w-12 rounded-full transition ${form.autoPublishConfig.enabled ? 'bg-emerald-verify' : 'bg-charcoal/25'}`}
            >
              <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${form.autoPublishConfig.enabled ? 'left-6' : 'left-1'}`} />
              <span className="sr-only">{form.autoPublishConfig.enabled ? 'Pause automated publishing' : 'Enable automated publishing'}</span>
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
            Publishing cadence
            <select
              value={form.autoPublishConfig.intervalDays}
              onChange={(event) =>
                setForm({
                  ...form,
                  autoPublishConfig: {
                    ...form.autoPublishConfig,
                    intervalDays: Number(event.target.value) as 2 | 3,
                  },
                })
              }
              className="mt-1.5 w-full rounded-xl border border-hairline bg-alabaster/50 px-4 py-2.5 text-sm normal-case tracking-normal text-ink focus:border-ink focus:bg-white focus:outline-none"
            >
              <option value={2}>Every 2 Days</option>
              <option value={3}>Every 3 Days</option>
            </select>
          </label>
          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
            Editorial topic focus
            <select
              value={form.autoPublishConfig.focusCategory}
              onChange={(event) =>
                setForm({
                  ...form,
                  autoPublishConfig: {
                    ...form.autoPublishConfig,
                    focusCategory: event.target.value as typeof form.autoPublishConfig.focusCategory,
                  },
                })
              }
              className="mt-1.5 w-full rounded-xl border border-hairline bg-alabaster/50 px-4 py-2.5 text-sm normal-case tracking-normal text-ink focus:border-ink focus:bg-white focus:outline-none"
            >
              <option value="All">All Executive Topics</option>
              <option value="C-Suite Positioning">C-Suite Positioning</option>
              <option value="Executive Search">Executive Search</option>
              <option value="Board & Compensation">Board &amp; Compensation</option>
            </select>
          </label>
        </div>

        <div className="mt-5 grid gap-3 rounded-xl bg-alabaster p-4 sm:grid-cols-2">
          <div className="flex gap-3">
            <CalendarClock size={17} className="mt-0.5 shrink-0 text-emerald-verify" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/50">Last published</p>
              <p className="mt-1 text-sm font-medium text-ink">{lastPublished}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <CalendarClock size={17} className="mt-0.5 shrink-0 text-emerald-verify" />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/50">Next scheduled</p>
              <p className="mt-1 text-sm font-medium text-ink">{form.autoPublishConfig.enabled ? nextScheduled : 'Paused'}</p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button type="button" disabled={publishing} onClick={() => void publishNow()} className="btn-primary disabled:opacity-60">
            <Newspaper size={15} /> {publishing ? 'Publishing…' : 'Publish Next Briefing Now'}
          </button>
          {publishMessage && <p role="status" className="text-xs font-medium text-charcoal/65">{publishMessage}</p>}
          <p className="text-[11px] text-charcoal/50">Manual publishing does not change the automatic schedule.</p>
        </div>
      </div>

      {/* 4. Hero Copy & Security */}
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
