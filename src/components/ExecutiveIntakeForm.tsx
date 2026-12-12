import { useRef, useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, UploadCloud } from 'lucide-react'
import { addLead } from '../lib/store'
import { GENERAL_OPTION, PACKAGE_OPTIONS } from '../data/packages'

const field = 'w-full rounded-lg border border-hairline bg-white px-4 py-3 text-sm outline-none transition focus:border-ink'

const SENIORITY_OPTIONS = ['Director', 'VP', 'SVP / EVP', 'C-Suite / MD', 'Board']
const REGION_OPTIONS = ['Global / Remote', 'UK & Europe', 'North America', 'Middle East (MENA)', 'Continental Europe', 'Asia-Pacific']
const TIMELINE_OPTIONS = ['Immediate Search', '30-60 Days', 'Confidential Exploration']

type Props = {
  initialPackage?: string
  initialFocus?: string
  initialContext?: string
  initialRegion?: string
  compact?: boolean
  onClose?: () => void
}

export default function ExecutiveIntakeForm({
  initialPackage = GENERAL_OPTION,
  initialFocus = '',
  initialContext = '',
  initialRegion = '',
  compact = false,
  onClose,
}: Props) {
  const [file, setFile] = useState<File | null>(null)
  const [drag, setDrag] = useState(false)
  const [done, setDone] = useState<{ resumeStored: boolean } | null>(null)
  const [pkg, setPkg] = useState(PACKAGE_OPTIONS.includes(initialPackage) ? initialPackage : GENERAL_OPTION)
  const [mandate, setMandate] = useState([
    initialFocus ? `Consultation focus: ${initialFocus}` : '',
    initialContext ? `Context: ${initialContext}` : '',
  ].filter(Boolean).join('\n\n'))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const selectedRegion = REGION_OPTIONS.find((region) => region === initialRegion)
    ?? (initialRegion === 'Middle East' ? 'Middle East (MENA)' : '')

  const accept = (next?: File | null) => {
    if (!next) return
    if (!/\.(pdf|docx?)$/i.test(next.name)) {
      setError('Please upload a PDF, DOC, or DOCX resume.')
      return
    }
    if (next.size > 10 * 1024 * 1024) {
      setError('Please upload a file under 10MB.')
      return
    }
    setError('')
    setFile(next)
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const val = (key: string) => String(form.get(key) ?? '').trim()
    const dossier = {
      name: val('name'),
      email: val('email'),
      currentRole: val('current'),
      targetRole: val('target'),
      linkedin: val('linkedin'),
      selectedPackage: pkg,
      seniority: val('seniority'),
      targetRegion: val('region'),
      transitionTimeline: val('timeline'),
      executiveMandate: val('mandate'),
    }

    setBusy(true)
    setError('')
    try {
      const result = await addLead(dossier, file)

      const web3Form = new FormData()
      web3Form.append('access_key', 'dc809c5d-24eb-4a0b-8f07-068a1bb45753')
      web3Form.append('from_name', 'David Executive Career')
      web3Form.append('subject', `Executive Advisory Intake from ${dossier.name}`)
      web3Form.append('replyto', dossier.email)
      web3Form.append('name', dossier.name)
      web3Form.append('email', dossier.email)
      web3Form.append('current_role', dossier.currentRole)
      web3Form.append('target_role', dossier.targetRole)
      web3Form.append('linkedin', dossier.linkedin)
      web3Form.append('engagement_tier', dossier.selectedPackage)
      web3Form.append('seniority_level', dossier.seniority)
      web3Form.append('target_market_region', dossier.targetRegion)
      web3Form.append('transition_timeline', dossier.transitionTimeline)
      web3Form.append('executive_mandate_career_goals', dossier.executiveMandate)
      web3Form.append('resume_name', file?.name ?? '')
      if (file) web3Form.append('resume', file)

      void fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: web3Form,
      }).catch((notificationError) => {
        console.error('Failed to send consultation email notification.', notificationError)
      })

      setDone(result)
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  if (done) {
    return (
      <div className="py-10 text-center">
        <CheckCircle2 size={44} className="mx-auto text-emerald-verify" />
        <h3 className="mt-5 text-3xl font-semibold">Dossier received</h3>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-charcoal/75">
          Thank you. Your executive profile has been logged for confidential review. We will be in touch to schedule the strategic audit.
        </p>
        {!done.resumeStored && (
          <p className="mx-auto mt-3 max-w-lg text-xs text-charcoal/60">
            Your resume was too large for browser preview storage. Your dossier was saved; we will ask you to resend the file.
          </p>
        )}
        {onClose && <button type="button" onClick={onClose} className="btn-primary mt-8">Close</button>}
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="border-b border-hairline pb-5">
        <p className="eyebrow">Confidential Executive Intake Dossier</p>
        <h3 className={`${compact ? 'text-2xl' : 'text-3xl'} mt-2 font-semibold leading-tight`}>
          Define your next mandate
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
          Provide the strategic context required for a focused senior-level career audit.
        </p>
      </div>

      <label className="block text-xs font-semibold">
        Engagement tier
        <select value={pkg} onChange={(event) => setPkg(event.target.value)} className={`${field} mt-1.5`}>
          {PACKAGE_OPTIONS.map((option) => <option key={option}>{option}</option>)}
        </select>
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-semibold">Full name<input required name="name" className={`${field} mt-1.5`} autoComplete="name" /></label>
        <label className="block text-xs font-semibold">Email<input required type="email" name="email" className={`${field} mt-1.5`} autoComplete="email" /></label>
        <label className="block text-xs font-semibold">Current role<input required name="current" className={`${field} mt-1.5`} /></label>
        <label className="block text-xs font-semibold">Target role<input required name="target" className={`${field} mt-1.5`} /></label>
        <label className="block text-xs font-semibold">
          Seniority level
          <select required name="seniority" defaultValue="" className={`${field} mt-1.5`}>
            <option value="" disabled>Select current level</option>
            {SENIORITY_OPTIONS.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label className="block text-xs font-semibold">
          Target market / region
          <select required name="region" defaultValue={selectedRegion} className={`${field} mt-1.5`}>
            <option value="" disabled>Select target market</option>
            {REGION_OPTIONS.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label className="block text-xs font-semibold">
          Transition timeline
          <select required name="timeline" defaultValue="" className={`${field} mt-1.5`}>
            <option value="" disabled>Select timeline</option>
            {TIMELINE_OPTIONS.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label className="block text-xs font-semibold">LinkedIn URL<input type="url" name="linkedin" placeholder="https://linkedin.com/in/..." className={`${field} mt-1.5`} /></label>
      </div>

      <label className="block text-xs font-semibold">
        Executive mandate / career goals
        <textarea
          required
          name="mandate"
          rows={5}
          value={mandate}
          onChange={(event) => setMandate(event.target.value)}
          placeholder="Describe the leadership mandate, commercial scope, sector focus, board aspirations, compensation expectations, or confidential constraints that should shape your audit."
          className={`${field} mt-1.5 resize-y`}
        />
      </label>

      <div
        onDragOver={(event) => { event.preventDefault(); setDrag(true) }}
        onDragLeave={() => setDrag(false)}
        onDrop={(event) => { event.preventDefault(); setDrag(false); accept(event.dataTransfer.files?.[0]) }}
        onClick={() => input.current?.click()}
        className={`flex cursor-pointer flex-col items-center rounded-lg border border-dashed p-6 text-center text-sm transition ${drag ? 'border-ink bg-alabaster' : 'border-ink/25'}`}
      >
        <UploadCloud size={22} className="text-charcoal/70" />
        {file ? <p className="mt-2 font-semibold">{file.name}</p> : <p className="mt-2"><strong>Drop your resume</strong> or click to browse</p>}
        <p className="mt-1 text-xs text-charcoal/55">PDF, DOC, or DOCX up to 10MB</p>
        <input ref={input} type="file" hidden accept=".pdf,.doc,.docx" onChange={(event) => accept(event.target.files?.[0])} />
      </div>

      {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-60">
        {busy ? <><Loader2 size={16} className="animate-spin" /> Securing dossier</> : 'Submit Executive Advisory Dossier'}
      </button>
      <p className="text-center text-[11px] text-charcoal/55">Confidential. NDA available on request.</p>
    </form>
  )
}
