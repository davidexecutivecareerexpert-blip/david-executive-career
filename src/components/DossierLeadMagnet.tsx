import { useState, type FormEvent } from 'react'
import { CheckCircle2, Download, Loader2, LockKeyhole } from 'lucide-react'
import { submitLead } from '../lib/store'

const CHECKLIST = [
  'Executive headline aligned to mandate and market',
  'Board & P&L summary with quantified scope',
  'Search taxonomy and senior-level keywords',
  'Career achievements structured by commercial impact',
  'LinkedIn headline, About section, and experience alignment',
  'Compensation, equity, and offer-leverage preparation',
]

const downloadChecklist = () => {
  const content = `DAVID EXECUTIVE CAREER\nExecutive Resume & LinkedIn Architecture Checklist\n\n${CHECKLIST.map((item, index) => `${index + 1}. ${item}`).join('\n')}\n\nConfidential executive career advisory resource.`
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'Executive-Positioning-Dossier-Checklist.txt'
  link.click()
  URL.revokeObjectURL(url)
}

export default function DossierLeadMagnet() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [complete, setComplete] = useState(false)
  const [error, setError] = useState('')

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await submitLead({
        name: name.trim(),
        email: email.trim(),
        currentRole: 'Dossier lead',
        targetRole: 'Executive Positioning Dossier',
        linkedin: '',
        selectedPackage: 'Executive Dossier Download',
        seniority: 'Not specified',
        targetRegion: 'Global / Remote',
        transitionTimeline: 'Confidential Exploration',
        executiveMandate: 'Requested the Executive Resume & LinkedIn Architecture Checklist.',
      }, null)

      const form = new FormData()
      form.append('access_key', 'dc809c5d-24eb-4a0b-8f07-068a1bb45753')
      form.append('from_name', 'David Executive Career')
      form.append('subject', 'Executive Dossier Download Request')
      form.append('replyto', email.trim())
      form.append('name', name.trim())
      form.append('email', email.trim())
      form.append('selected_package', 'Executive Dossier Download')
      void fetch('https://api.web3forms.com/submit', { method: 'POST', body: form }).catch((notificationError) => {
        console.error('Failed to send dossier lead notification.', notificationError)
      })
      setComplete(true)
      downloadChecklist()
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Unable to unlock the dossier.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="rounded-3xl border border-hairline bg-white p-7 shadow-[0_30px_80px_-55px_rgba(10,10,10,0.45)] sm:p-9">
      <div className="flex items-center gap-3 text-emerald-verify">
        <LockKeyhole size={19} />
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em]">Private executive resource</p>
      </div>
      <h2 className="mt-4 text-3xl font-semibold leading-tight">Executive Positioning Dossier</h2>
      <p className="mt-4 text-sm leading-relaxed text-charcoal/70">
        Unlock the printable Resume & LinkedIn Architecture Checklist used to evaluate executive narrative readiness.
      </p>

      {complete ? (
        <div className="mt-7 rounded-2xl border border-emerald-verify/20 bg-emerald-verify/[0.045] p-5">
          <CheckCircle2 size={24} className="text-emerald-verify" />
          <p className="mt-3 font-semibold">Your dossier is unlocked.</p>
          <p className="mt-2 text-sm leading-relaxed text-charcoal/65">The checklist download has started. You can download it again below.</p>
          <button type="button" onClick={downloadChecklist} className="btn-primary mt-5">
            <Download size={15} /> Download Checklist
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-7 space-y-4">
          <label className="block text-xs font-semibold">
            Name
            <input
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              className="mt-1.5 w-full rounded-xl border border-hairline px-4 py-3 text-sm outline-none focus:border-ink"
            />
          </label>
          <label className="block text-xs font-semibold">
            Email
            <input
              required
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              className="mt-1.5 w-full rounded-xl border border-hairline px-4 py-3 text-sm outline-none focus:border-ink"
            />
          </label>
          {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}
          <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-60">
            {busy ? <><Loader2 size={15} className="animate-spin" /> Unlocking dossier</> : <><Download size={15} /> Unlock & Download</>}
          </button>
          <p className="text-center text-[11px] text-charcoal/45">Confidential. No public list or unsolicited outreach.</p>
        </form>
      )}
    </div>
  )
}
