import { useCallback, useEffect, useState } from 'react'
import { Download, Loader2, Trash2 } from 'lucide-react'
import { deleteLead, getResumeUrl, listLeads, onDataChange, updateLeadStatus, type Lead, type LeadStatus } from '../../lib/store'

const STATUSES: LeadStatus[] = ['New', 'Contacted', 'Booked']
const badge: Record<LeadStatus, string> = {
  New: 'bg-blue-50 text-blue-700 border-blue-200',
  Contacted: 'bg-amber-50 text-amber-800 border-amber-200',
  Booked: 'bg-emerald-50 text-emerald-700 border-emerald-200',
}

export default function LeadsTab() {
  const [leads, setLeads] = useState<Lead[] | null>(null)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState<'All' | LeadStatus>('All')
  const [busyId, setBusyId] = useState<string | null>(null)

  const refresh = useCallback(() => {
    listLeads().then((l) => { setLeads(l); setError('') }).catch((e) => setError(e.message))
  }, [])

  useEffect(() => { refresh(); return onDataChange(refresh) }, [refresh])

  const run = async (id: string, fn: () => Promise<unknown>) => {
    setBusyId(id)
    try { await fn(); refresh() } catch (e) { setError(e instanceof Error ? e.message : 'Action failed') }
    finally { setBusyId(null) }
  }

  const download = (lead: Lead) => run(lead.id, async () => {
    const url = await getResumeUrl(lead)
    if (!url) throw new Error('No stored file for this lead. It may have been too large to keep in preview mode.')
    const a = document.createElement('a')
    a.href = url
    a.download = lead.resumeName ?? 'resume'
    a.target = '_blank'
    a.rel = 'noopener'
    a.click()
  })

  const shown = (leads ?? []).filter((l) => filter === 'All' || l.status === filter)
  const count = (s: LeadStatus) => (leads ?? []).filter((l) => l.status === s).length

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-semibold">Consultation Leads</h2>
          <p className="mt-1 text-sm text-charcoal/65">{leads?.length ?? 0} total &bull; {count('New')} new &bull; {count('Contacted')} contacted &bull; {count('Booked')} booked</p>
        </div>
        <div className="flex gap-1 rounded-full border border-hairline bg-white p-1">
          {(['All', ...STATUSES] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-1.5 text-xs font-semibold ${filter === f ? 'bg-ink text-white' : 'text-charcoal'}`}>{f}</button>
          ))}
        </div>
      </div>

      {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <div className="mt-5 overflow-x-auto rounded-xl border border-hairline bg-white">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="border-b border-hairline bg-alabaster text-[11px] uppercase tracking-wider text-charcoal/60">
            <tr>
              {['Lead', 'Current → Target role', 'Package', 'Submitted', 'Status', 'Resume', ''].map((h) => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {leads === null && <tr><td colSpan={7} className="px-4 py-10 text-center text-charcoal/55">Loading</td></tr>}
            {leads !== null && shown.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-12 text-center text-charcoal/55">No leads yet. Submissions from the consultation form will appear here.</td></tr>
            )}
            {shown.map((l) => (
              <tr key={l.id} className="align-top">
                <td className="px-4 py-4">
                  <p className="font-semibold">{l.name}</p>
                  <a href={`mailto:${l.email}`} className="text-charcoal/70 underline">{l.email}</a>
                  {l.linkedin && <a href={l.linkedin} target="_blank" rel="noopener noreferrer" className="block text-xs text-charcoal/60 underline">LinkedIn</a>}
                </td>
                <td className="px-4 py-4">{l.currentRole}<span className="mx-1 text-charcoal/40">→</span>{l.targetRole}</td>
                <td className="px-4 py-4">{l.selectedPackage}</td>
                <td className="whitespace-nowrap px-4 py-4 text-charcoal/75">{new Date(l.createdAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</td>
                <td className="px-4 py-4">
                  <select
                    aria-label={`Status for ${l.name}`}
                    value={l.status}
                    onChange={(e) => run(l.id, () => updateLeadStatus(l.id, e.target.value as LeadStatus))}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold outline-none ${badge[l.status]}`}
                  >
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-4 py-4">
                  {l.resumeName ? (
                    <button onClick={() => download(l)} disabled={busyId === l.id} className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1.5 text-xs font-semibold hover:border-ink">
                      {busyId === l.id ? <Loader2 size={13} className="animate-spin" /> : <Download size={13} />} View / download
                    </button>
                  ) : <span className="text-xs text-charcoal/45">Not uploaded</span>}
                  {l.resumeName && <p className="mt-1 max-w-[160px] truncate text-[11px] text-charcoal/50">{l.resumeName}</p>}
                </td>
                <td className="px-4 py-4">
                  <button
                    aria-label={`Delete ${l.name}`}
                    onClick={() => { if (confirm(`Delete the lead from ${l.name}? This cannot be undone.`)) run(l.id, () => deleteLead(l)) }}
                    className="rounded-full p-2 text-charcoal/50 hover:bg-red-50 hover:text-red-600"
                  ><Trash2 size={15} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
