import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Lock, LogOut, ArrowLeft, Users, FileText, BarChart3, Sliders, Newspaper, Layers } from 'lucide-react'
import { isSupabaseConfigured, supabase } from '../lib/store'
import { getSiteSettings } from '../lib/siteSettings'
import LeadsTab from '../components/admin/LeadsTab'
import ContentTab from '../components/admin/ContentTab'
import MetricsTab from '../components/admin/MetricsTab'
import SettingsTab from '../components/admin/SettingsTab'
import ArticlesTab from '../components/admin/ArticlesTab'
import SiteBuilderTab from '../components/admin/SiteBuilderTab'
import Logo from '../components/Logo'

type TabId = 'leads' | 'articles' | 'content' | 'metrics' | 'settings' | 'builder'

const SESSION_KEY = 'dec_admin_authed'

export default function Admin() {
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => { meta.remove() }
  }, [])
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(SESSION_KEY) === 'true')
  const [passcode, setPasscode] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [tab, setTab] = useState<TabId>('leads')

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setAuthed(true)
    })
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (isSupabaseConfigured && supabase) {
      const { error: authErr } = await supabase.auth.signInWithPassword({ email, password })
      if (authErr) {
        setError(authErr.message)
        return
      }
      setAuthed(true)
      return
    }

    const expected = import.meta.env.VITE_ADMIN_PASSCODE || (import.meta.env.PROD ? '' : getSiteSettings().adminPasscode || 'david-admin-preview')
    if (!expected) {
      setError('Admin sign-in requires Supabase to be configured.')
    } else if (passcode.trim() === expected) {
      sessionStorage.setItem(SESSION_KEY, 'true')
      setAuthed(true)
    } else {
      setError('Invalid executive admin passcode.')
    }
  }

  const handleLogout = async () => {
    sessionStorage.removeItem(SESSION_KEY)
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut()
    }
    setAuthed(false)
    setPasscode('')
  }

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#EAE6DC] p-4">
        <div className="w-full max-w-md rounded-3xl border border-hairline bg-white p-8 shadow-sm">
          <Logo className="h-12" />
          <div className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/55">
            <Lock size={13} /> Private Command Center
          </div>
          <h1 className="mt-2 font-serif text-2xl font-semibold text-ink">
            Executive Admin Sign In
          </h1>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            {isSupabaseConfigured ? (
              <>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
                    Admin Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-alabaster/50 px-4 py-2.5 text-sm focus:border-ink focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-hairline bg-alabaster/50 px-4 py-2.5 text-sm focus:border-ink focus:bg-white focus:outline-none"
                  />
                </div>
              </>
            ) : (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
                  Admin Passcode
                </label>
                <input
                  type="password"
                  required
                  placeholder="Enter admin passcode"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-hairline bg-alabaster/50 px-4 py-2.5 text-sm focus:border-ink focus:bg-white focus:outline-none"
                />
              </div>
            )}

            {error && <p className="text-xs font-medium text-red-600">{error}</p>}

            <button type="submit" className="btn-primary w-full justify-center">
              Access Command Center
            </button>
          </form>

          <div className="mt-6 border-t border-hairline pt-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-charcoal/65 hover:text-ink"
            >
              <ArrowLeft size={13} /> Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const tabs: { id: TabId; label: string; icon: typeof Users }[] = [
    { id: 'leads', label: 'Leads & Resumes', icon: Users },
    { id: 'articles', label: 'Articles Studio', icon: Newspaper },
    { id: 'builder', label: 'Site Builder', icon: Layers },
    { id: 'content', label: 'Testimonials & FAQs', icon: FileText },
    { id: 'metrics', label: 'Impact Metrics', icon: BarChart3 },
    { id: 'settings', label: 'All Site Settings', icon: Sliders },
  ]

  return (
    <div className="min-h-screen bg-[#EAE6DC] text-ink">
      <header className="border-b border-hairline bg-white/90 backdrop-blur-md">
        <div className="container-x flex h-[72px] items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Logo className="h-11" />
            </Link>
            <span className="hidden rounded-full border border-hairline bg-alabaster px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-charcoal/70 sm:inline-block">
              Admin Command Center
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-3.5 py-2 text-xs font-medium text-charcoal hover:border-ink"
            >
              <ArrowLeft size={13} /> View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-xs font-medium text-white hover:bg-black"
            >
              <LogOut size={13} /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="container-x py-10">
        {/* Tab Switcher */}
        <div className="mb-8 flex flex-wrap gap-2 border-b border-hairline pb-4">
          {tabs.map((t) => {
            const Icon = t.icon
            const active = tab === t.id
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'bg-ink text-white shadow-sm'
                    : 'border border-hairline bg-white text-charcoal/75 hover:border-ink hover:text-ink'
                }`}
              >
                <Icon size={15} />
                <span>{t.label}</span>
              </button>
            )
          })}
        </div>

        {tab === 'leads' && <LeadsTab />}
        {tab === 'articles' && <ArticlesTab />}
        {tab === 'builder' && <SiteBuilderTab />}
        {tab === 'content' && <ContentTab />}
        {tab === 'metrics' && <MetricsTab />}
        {tab === 'settings' && <SettingsTab />}
      </main>
    </div>
  )
}
