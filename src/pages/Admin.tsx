import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { BarChart3, ExternalLink, Inbox, Lock, LogOut, MessageSquareQuote } from 'lucide-react'
import Logo from '../components/Logo'
import LeadsTab from '../components/admin/LeadsTab'
import ContentTab from '../components/admin/ContentTab'
import MetricsTab from '../components/admin/MetricsTab'
import {
  passcodeSession, supabaseEnabled, supabaseHasSession, supabaseSignIn, supabaseSignOut,
} from '../lib/store'

const input = 'w-full rounded-lg border border-hairline bg-white px-4 py-3 text-sm outline-none transition focus:border-ink'

function Login({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState('')
  const [secret, setSecret] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true); setError('')
    try {
      if (supabaseEnabled) await supabaseSignIn(email, secret)
      else if (!passcodeSession.login(secret)) throw new Error('Incorrect passcode.')
      onDone()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed.')
    } finally { setBusy(false) }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-alabaster px-5">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-hairline bg-white p-8 shadow-[0_30px_60px_-30px_rgba(10,10,10,0.25)]">
        <Logo className="h-12" />
        <div className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/70">
          <Lock size={14} /> Admin Portal
        </div>
        <h1 className="mt-2 text-3xl font-semibold">Sign in</h1>

        {supabaseEnabled && (
          <label className="mt-6 block text-xs font-semibold">Email
            <input type="email" required autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className={`${input} mt-1.5`} />
          </label>
        )}
        <label className="mt-4 block text-xs font-semibold">{supabaseEnabled ? 'Password' : 'Admin passcode'}
          <input type="password" required autoFocus autoComplete="current-password" value={secret} onChange={(e) => setSecret(e.target.value)} className={`${input} mt-1.5`} />
        </label>

        {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
        <button disabled={busy} className="btn-primary mt-6 w-full disabled:opacity-60">{busy ? 'Signing in' : 'Sign in'}</button>

        {!supabaseEnabled && (
          <p className="mt-5 text-[11px] leading-relaxed text-charcoal/55">
            Preview mode: a passcode gate with data stored in this browser only. Connect Supabase for real authentication and shared data.
          </p>
        )}
        <Link to="/" className="mt-5 inline-block text-xs text-charcoal/60 underline">Back to site</Link>
      </form>
    </div>
  )
}

const TABS = [
  { id: 'leads', label: 'Consultation Leads & Resumes', icon: Inbox },
  { id: 'content', label: 'Manage Testimonials & FAQs', icon: MessageSquareQuote },
  { id: 'metrics', label: 'Site Metrics', icon: BarChart3 },
] as const
type TabId = (typeof TABS)[number]['id']

export default function Admin() {
  const [authed, setAuthed] = useState<boolean | null>(null)
  const [tab, setTab] = useState<TabId>('leads')

  useEffect(() => {
    if (supabaseEnabled) supabaseHasSession().then(setAuthed)
    else setAuthed(passcodeSession.active())
  }, [])

  useEffect(() => { document.title = 'Admin | David Executive Career' }, [])

  const logout = async () => {
    if (supabaseEnabled) await supabaseSignOut()
    else passcodeSession.logout()
    setAuthed(false)
  }

  if (authed === null) return <div className="p-10 text-sm text-charcoal/60">Loading</div>
  if (!authed) return <Login onDone={() => setAuthed(true)} />

  return (
    <div className="min-h-screen bg-alabaster">
      <header className="border-b border-hairline bg-white">
        <div className="container-x flex h-[68px] items-center justify-between">
          <div className="flex items-center gap-4">
            <Logo className="h-10" />
            <span className="hidden rounded-full border border-hairline px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] sm:inline">Admin</span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/" className="btn-outline !px-4 !py-2"><ExternalLink size={14} /> View site</Link>
            <button onClick={logout} className="btn-outline !px-4 !py-2"><LogOut size={14} /> Sign out</button>
          </div>
        </div>
      </header>

      <div className="container-x py-8">
        {!supabaseEnabled && (
          <p className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            Preview mode: data is saved in this browser only, so submissions from visitors on other devices will not appear here. Connect Supabase to collect real leads.
          </p>
        )}
        <div role="tablist" className="flex gap-1 overflow-x-auto rounded-xl border border-hairline bg-white p-1">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition ${tab === id ? 'bg-ink text-white' : 'text-charcoal hover:bg-alabaster'}`}
            >
              <Icon size={15} /> {label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {tab === 'leads' && <LeadsTab />}
          {tab === 'content' && <ContentTab />}
          {tab === 'metrics' && <MetricsTab />}
        </div>
      </div>
    </div>
  )
}
