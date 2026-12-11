import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Loader2, UploadCloud, X } from 'lucide-react'
import { useBooking } from '../BookingContext'
import { addLead } from '../lib/store'
import { GENERAL_OPTION, PACKAGE_OPTIONS } from '../data/packages'

const field = 'w-full rounded-lg border border-hairline bg-white px-4 py-3 text-sm outline-none transition focus:border-ink'

export default function BookingModal() {
  const { open, closeBooking, prefill } = useBooking()
  const [file, setFile] = useState<File | null>(null)
  const [drag, setDrag] = useState(false)
  const [done, setDone] = useState<{ resumeStored: boolean } | null>(null)
  const [pkg, setPkg] = useState(GENERAL_OPTION)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const input = useRef<HTMLInputElement>(null)

  // Pre-select the requested package every time the modal opens
  useEffect(() => {
    if (!open) return
    setPkg(PACKAGE_OPTIONS.includes(prefill) ? prefill : GENERAL_OPTION)
    setError('')
  }, [open, prefill])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeBooking()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open, closeBooking])

  useEffect(() => { if (!open) { setDone(null); setFile(null) } }, [open])

  const accept = (f?: File | null) => {
    if (!f) return
    if (f.size > 10 * 1024 * 1024) return setError('Please upload a file under 10MB.')
    setError('')
    setFile(f)
  }

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const val = (k: string) => String(f.get(k) ?? '').trim()
    setBusy(true)
    setError('')
    try {
      const res = await addLead(
        { name: val('name'), email: val('email'), currentRole: val('current'), targetRole: val('target'), linkedin: val('linkedin'), selectedPackage: pkg },
        file,
      )
      void (async () => {
        try {
          const web3Form = new FormData()
          web3Form.append('access_key', 'dc809c5d-24eb-4a0b-8f07-068a1bb45753')
          web3Form.append('from_name', 'David Executive Career')
          web3Form.append('subject', `Executive Audit Request from ${val('name')}`)
          web3Form.append('replyto', val('email'))
          web3Form.append('name', val('name'))
          web3Form.append('email', val('email'))
          web3Form.append('current_title', val('current'))
          web3Form.append('target_title', val('target'))
          web3Form.append('linkedin', val('linkedin'))
          web3Form.append('selected_package', pkg)
          web3Form.append('resume_name', file?.name ?? '')

          await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: web3Form,
          })
        } catch (err) {
          console.error('Failed to send consultation email notification.', err)
        }
      })()
      setDone(res)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeBooking}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Request a consultation"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 26 }}
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-2xl bg-white p-7 sm:rounded-2xl sm:p-9"
          >
            <button onClick={closeBooking} aria-label="Close" className="absolute right-4 top-4 rounded-full border border-hairline p-2"><X size={16} /></button>

            {done ? (
              <div className="py-10 text-center">
                <CheckCircle2 size={44} className="mx-auto text-emerald-verify" />
                <h3 className="mt-5 text-3xl font-semibold">Request received</h3>
                <p className="mx-auto mt-3 max-w-sm text-sm text-charcoal/75">Thank you. We will review your details and be in touch to schedule your consultation.</p>
                {!done.resumeStored && (
                  <p className="mx-auto mt-3 max-w-sm text-xs text-charcoal/60">Your resume file was too large to store in preview mode. Your details were saved; we will ask you to resend it.</p>
                )}
                <button onClick={closeBooking} className="btn-primary mt-8">Close</button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <p className="eyebrow">Consultation</p>
                <h3 className="text-3xl font-semibold leading-tight">Request your Executive Consultation</h3>

                <label className="block text-xs font-semibold">Package of interest
                  <select value={pkg} onChange={(e) => setPkg(e.target.value)} className={`${field} mt-1.5`}>
                    {PACKAGE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs font-semibold">Full name<input required name="name" className={`${field} mt-1.5`} autoComplete="name" /></label>
                  <label className="block text-xs font-semibold">Email<input required type="email" name="email" className={`${field} mt-1.5`} autoComplete="email" /></label>
                  <label className="block text-xs font-semibold">Current role<input required name="current" className={`${field} mt-1.5`} /></label>
                  <label className="block text-xs font-semibold">Target role<input required name="target" className={`${field} mt-1.5`} /></label>
                </div>
                <label className="block text-xs font-semibold">LinkedIn URL<input type="url" name="linkedin" placeholder="https://linkedin.com/in/..." className={`${field} mt-1.5`} /></label>

                <div
                  onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
                  onDragLeave={() => setDrag(false)}
                  onDrop={(e) => { e.preventDefault(); setDrag(false); accept(e.dataTransfer.files?.[0]) }}
                  onClick={() => input.current?.click()}
                  className={`flex cursor-pointer flex-col items-center rounded-lg border border-dashed p-6 text-center text-sm transition ${drag ? 'border-ink bg-alabaster' : 'border-ink/25'}`}
                >
                  <UploadCloud size={22} className="text-charcoal/70" />
                  {file ? <p className="mt-2 font-semibold">{file.name}</p> : <p className="mt-2"><strong>Drop your resume</strong> or click to browse</p>}
                  <p className="mt-1 text-xs text-charcoal/55">PDF or Word, up to 10MB</p>
                  <input ref={input} type="file" hidden accept=".pdf,.doc,.docx" onChange={(e) => accept(e.target.files?.[0])} />
                </div>

                {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

                <button type="submit" disabled={busy} className="btn-primary w-full disabled:opacity-60">
                  {busy ? <><Loader2 size={16} className="animate-spin" /> Sending</> : 'Request Consultation'}
                </button>
                <p className="text-center text-[11px] text-charcoal/55">Confidential. NDA available on request.</p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
