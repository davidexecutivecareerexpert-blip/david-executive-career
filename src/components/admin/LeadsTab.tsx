import { Fragment, useCallback, useEffect, useState } from 'react'
import { ChevronDown, Download, FileText, Loader2, Mail, Save, Trash2 } from 'lucide-react'
import {
  deleteLead,
  getResumeUrl,
  listLeads,
  onDataChange,
  updateLeadNotes,
  updateLeadStatus,
  type Lead,
  type LeadStatus,
} from '../../lib/store'

const STATUSES: LeadStatus[] = [
  'New Dossier',
  'Reviewing Resume',
  'Consultation Scheduled',
  'Proposal Sent',
  'Retained',
  'Archived',
]
const FILTERS: Array<'All' | LeadStatus> = ['All', ...STATUSES]
const badge: Record<LeadStatus, string> = {
  'New Dossier': 'bg-blue-50 text-blue-700 border-blue-200',
  'Reviewing Resume': 'bg-amber-50 text-amber-800 border-amber-200',
  'Consultation Scheduled': 'bg-violet-50 text-violet-800 border-violet-200',
  'Proposal Sent': 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Retained: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Archived: 'bg-charcoal/5 text-charcoal/60 border-charcoal/15',
}

const ADD_COLUMNS_SQL =
  "ALTER TABLE public.leads ADD COLUMN IF NOT EXISTS status text DEFAULT 'New Dossier', ADD COLUMN IF NOT EXISTS notes text;"

const PIPELINE_MIGRATION_SQL = `ALTER TABLE public.leads DROP CONSTRAINT IF EXISTS leads_status_check;
UPDATE public.leads
SET status = CASE status
  WHEN 'New' THEN 'New Dossier'
  WHEN 'Contacted' THEN 'Reviewing Resume'
  WHEN 'Booked' THEN 'Consultation Scheduled'
  ELSE COALESCE(status, 'New Dossier')
END;
ALTER TABLE public.leads ALTER COLUMN status SET DEFAULT 'New Dossier';
ALTER TABLE public.leads ALTER COLUMN status SET NOT NULL;
ALTER TABLE public.leads ADD CONSTRAINT leads_status_check CHECK (
  status IN ('New Dossier', 'Reviewing Resume', 'Consultation Scheduled', 'Proposal Sent', 'Retained', 'Archived')
);
DROP POLICY IF EXISTS "public can submit leads" ON public.leads;
CREATE POLICY "public can submit leads" ON public.leads
  FOR INSERT TO anon, authenticated WITH CHECK (status = 'New Dossier');`

function draftReply(lead: Lead) {
  const firstName = lead.name.trim().split(/\s+/)[0] || 'there'
  const targetRole = lead.targetRole.trim() || 'your next executive role'
  const subject = `Confidential consultation regarding your ${targetRole}`
  const body = [
    `Dear ${firstName},`,
    '',
    `Thank you for reaching out about your target role as ${targetRole}.`,
    'I would welcome a confidential conversation about your experience and the mandate you are pursuing.',
    '',
    'Please share a convenient time for a brief discussion.',
    '',
    'Regards,',
    'David Eniola',
  ].join('\n')

  return `mailto:${lead.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export default function LeadsTab() {
  const [leads, setLeads] = useState<Lead[] | null>(null)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState<'All' | LeadStatus>('All')
  const [busyId, setBusyId] = useState<string | null>(null)
  const [expandedNotesId, setExpandedNotesId] = useState<string | null>(null)
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({})
  const [savedNotesId, setSavedNotesId] = useState<string | null>(null)

  const refresh = useCallback(() => {
    listLeads().then((items) => { setLeads(items); setError('') }).catch((loadError) => {
      setError(loadError instanceof Error ? loadError.message : 'Unable to load leads.')
    })
  }, [])

  useEffect(() => { refresh(); return onDataChange(refresh) }, [refresh])

  const run = async (id: string, fn: () => Promise<unknown>): Promise<boolean> => {
    setBusyId(id)
    setError('')
    try {
      await fn()
      refresh()
      return true
    } catch (actionError) {
      setError(actionError instanceof Error ? actionError.message : 'Action failed.')
      return false
    } finally {
      setBusyId(null)
    }
  }

  const download = (lead: Lead) => run(lead.id, async () => {
    const url = await getResumeUrl(lead)
    if (!url) throw new Error('No stored file for this lead. It may have been too large to keep in preview mode.')
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = lead.resumeName ?? 'resume'
    anchor.target = '_blank'
    anchor.rel = 'noopener'
    anchor.click()
  })

  const saveNotes = async (lead: Lead) => {
    const notes = noteDrafts[lead.id] ?? lead.notes
    if (await run(lead.id, () => updateLeadNotes(lead.id, notes))) setSavedNotesId(lead.id)
  }

  const toggleNotes = (lead: Lead) => {
    setExpandedNotesId((current) => current === lead.id ? null : lead.id)
    if (noteDrafts[lead.id] === undefined) {
      setNoteDrafts((current) => ({ ...current, [lead.id]: lead.notes }))
    }
  }

  const shown = (leads ?? []).filter((lead) => filter === 'All' || lead.status === filter)
  const count = (status: LeadStatus) => (leads ?? []).filter((lead) => lead.status === status).length

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-semibold">Leads &amp; Resumes</h2>
          <p className="mt-1 text-sm text-charcoal/65">
            {leads?.length ?? 0} total
            {STATUSES.map((status) => ` | ${count(status)} ${status}`).join('')}
          </p>
        </div>
        <div className="flex flex-wrap gap-1 rounded-2xl border border-hairline bg-white p-1" role="tablist" aria-label="Filter leads by pipeline stage">
          {FILTERS.map((stage) => (
            <button
              key={stage}
              type="button"
              role="tab"
              aria-selected={filter === stage}
              onClick={() => setFilter(stage)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                filter === stage ? 'bg-ink text-white' : 'text-charcoal hover:bg-alabaster'
              }`}
            >
              {stage}
            </button>
          ))}
        </div>
      </div>

      <details className="mt-5 rounded-xl border border-hairline bg-white">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-ink marker:hidden">
          <span>Database helper: pipeline status and strategist notes</span>
          <ChevronDown size={16} className="shrink-0 text-charcoal/55" />
        </summary>
        <div className="border-t border-hairline px-4 py-4">
          <p className="text-xs leading-relaxed text-charcoal/70">
            If the columns are missing, run this statement in the Supabase SQL editor. To upgrade the existing three-stage status constraint and public intake policy, run the migration below as well.
          </p>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-[#11151B] p-3 text-[11px] leading-relaxed text-emerald-200"><code>{ADD_COLUMNS_SQL}</code></pre>
          <p className="mt-4 text-xs font-semibold text-charcoal/70">Upgrade existing pipeline stages and intake policy</p>
          <pre className="mt-2 overflow-x-auto rounded-lg bg-[#11151B] p-3 text-[11px] leading-relaxed text-emerald-200"><code>{PIPELINE_MIGRATION_SQL}</code></pre>
        </div>
      </details>

      {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <div className="mt-5 overflow-x-auto rounded-xl border border-hairline bg-white">
        <table className="w-full min-w-[1120px] text-left text-sm">
          <thead className="border-b border-hairline bg-alabaster text-[11px] uppercase tracking-wider text-charcoal/60">
            <tr>
              {['Lead', 'Current to target role', 'Package', 'Submitted', 'Pipeline stage', 'Notes', 'Resume', ''].map((heading) => (
                <th key={heading} className="px-4 py-3 font-semibold">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {leads === null && <tr><td colSpan={8} className="px-4 py-10 text-center text-charcoal/55">Loading leads</td></tr>}
            {leads !== null && shown.length === 0 && (
              <tr><td colSpan={8} className="px-4 py-12 text-center text-charcoal/55">No leads in this stage. New consultation submissions will appear here.</td></tr>
            )}
            {shown.map((lead) => (
              <Fragment key={lead.id}>
                <tr className="align-top">
                  <td className="px-4 py-4">
                    <p className="font-semibold">{lead.name}</p>
                    <a href={`mailto:${lead.email}`} className="text-charcoal/70 underline">{lead.email}</a>
                    {lead.linkedin && <a href={lead.linkedin} target="_blank" rel="noopener noreferrer" className="block text-xs text-charcoal/60 underline">LinkedIn</a>}
                    <a
                      href={draftReply(lead)}
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-2.5 py-1.5 text-[11px] font-semibold text-ink transition hover:border-emerald-700/40 hover:text-emerald-800"
                    >
                      <Mail size={12} /> Draft Executive Reply
                    </a>
                  </td>
                  <td className="px-4 py-4">{lead.currentRole}<span className="mx-1 text-charcoal/40">to</span>{lead.targetRole}</td>
                  <td className="max-w-[220px] px-4 py-4 text-xs leading-relaxed">{lead.selectedPackage}</td>
                  <td className="whitespace-nowrap px-4 py-4 text-charcoal/75">
                    {new Date(lead.createdAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                  </td>
                  <td className="px-4 py-4">
                    <select
                      aria-label={`Pipeline stage for ${lead.name}`}
                      value={lead.status}
                      disabled={busyId === lead.id}
                      onChange={(event) => {
                        const nextStatus = STATUSES.find((status) => status === event.currentTarget.value)
                        if (nextStatus) void run(lead.id, () => updateLeadStatus(lead.id, nextStatus))
                      }}
                      className={`rounded-full border px-3 py-1.5 text-xs font-semibold outline-none disabled:opacity-60 ${badge[lead.status]}`}
                    >
                      {STATUSES.map((status) => <option key={status}>{status}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-4">
                    <button
                      type="button"
                      aria-expanded={expandedNotesId === lead.id}
                      onClick={() => toggleNotes(lead)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1.5 text-xs font-semibold text-charcoal transition hover:border-ink"
                    >
                      <FileText size={13} /> Strategist Notes
                      <ChevronDown size={13} className={`transition-transform ${expandedNotesId === lead.id ? 'rotate-180' : ''}`} />
                    </button>
                  </td>
                  <td className="px-4 py-4">
                    {lead.resumeName ? (
                      <button
                        type="button"
                        onClick={() => void download(lead)}
                        disabled={busyId === lead.id}
                        className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-3 py-1.5 text-xs font-semibold hover:border-ink disabled:opacity-60"
                      >
                        {busyId === lead.id ? <Loader2 size={13} className="animate-spin" /> : <Download size={13} />}
                        View / download
                      </button>
                    ) : <span className="text-xs text-charcoal/45">Not uploaded</span>}
                    {lead.resumeName && <p className="mt-1 max-w-[160px] truncate text-[11px] text-charcoal/50">{lead.resumeName}</p>}
                  </td>
                  <td className="px-4 py-4">
                    <button
                      type="button"
                      aria-label={`Delete ${lead.name}`}
                      onClick={() => {
                        if (confirm(`Delete the lead from ${lead.name}? This cannot be undone.`)) {
                          void run(lead.id, () => deleteLead(lead))
                        }
                      }}
                      className="rounded-full p-2 text-charcoal/50 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
                {expandedNotesId === lead.id && (
                  <tr key={`${lead.id}-notes`}>
                    <td colSpan={8} className="border-t border-hairline bg-alabaster/60 px-4 py-5">
                      <div className="mx-auto max-w-3xl">
                        <label htmlFor={`strategist-notes-${lead.id}`} className="text-sm font-semibold text-ink">
                          Strategist Notes
                        </label>
                        <p className="mt-1 text-xs leading-relaxed text-charcoal/60">
                          Internal advisory notes for this lead. These are stored on the private leads record.
                        </p>
                        <textarea
                          id={`strategist-notes-${lead.id}`}
                          rows={4}
                          value={noteDrafts[lead.id] ?? lead.notes}
                          onChange={(event) => {
                            setNoteDrafts((current) => ({ ...current, [lead.id]: event.target.value }))
                            setSavedNotesId((current) => current === lead.id ? null : current)
                          }}
                          placeholder="Record context, priorities, and agreed follow-up."
                          className="mt-3 w-full resize-y rounded-xl border border-hairline bg-white px-4 py-3 text-sm leading-relaxed outline-none transition focus:border-ink"
                        />
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                          <span className="text-xs text-charcoal/50">
                            {savedNotesId === lead.id ? 'Notes saved.' : 'Save changes to keep these notes with the lead.'}
                          </span>
                          <button
                            type="button"
                            onClick={() => void saveNotes(lead)}
                            disabled={busyId === lead.id || (noteDrafts[lead.id] ?? lead.notes) === lead.notes}
                            className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {busyId === lead.id ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                            Save notes
                          </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
