import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import {
  DEFAULT_FAQS, DEFAULT_METRICS, DEFAULT_TESTIMONIALS,
  type Faq, type MetricItem, type Testimonial,
} from '../data/defaults'

/**
 * Data layer.
 *  - If VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set, data lives in Supabase (see supabase/schema.sql).
 *  - Otherwise everything is stored in this browser's localStorage (preview mode only:
 *    visitors' submissions are NOT visible to you from another device).
 */

const LEAD_STATUSES = [
  'New Dossier',
  'Reviewing Resume',
  'Consultation Scheduled',
  'Proposal Sent',
  'Retained',
  'Archived',
] as const

export type LeadStatus = (typeof LEAD_STATUSES)[number]

function normalizeLeadStatus(status: string | null | undefined): LeadStatus {
  if (status === 'New') return 'New Dossier'
  if (status === 'Contacted') return 'Reviewing Resume'
  if (status === 'Booked') return 'Consultation Scheduled'
  return LEAD_STATUSES.find((candidate) => candidate === status) ?? 'New Dossier'
}

function leadSchemaError(error: { code?: string }) {
  return ['PGRST204', '42703', '23514'].includes(error.code ?? '')
}

const LEAD_SCHEMA_HINT = 'The leads table needs the pipeline schema update. Expand the Database helper above and apply its SQL, then try again.'

export type Lead = {
  id: string
  name: string
  email: string
  currentRole: string
  targetRole: string
  linkedin: string
  selectedPackage: string
  status: LeadStatus
  notes: string
  createdAt: string
  resumeName?: string
  resumeData?: string // data URL (local mode)
  resumePath?: string // storage path (Supabase mode)
  seniority: string
  targetRegion: string
  transitionTimeline: string
  executiveMandate: string
}
export type NewLead = Omit<Lead, 'id' | 'status' | 'notes' | 'createdAt' | 'resumeName' | 'resumeData' | 'resumePath'>

const encodeExecutiveContext = (input: NewLead) =>
  [
    input.selectedPackage,
    `Seniority: ${input.seniority}`,
    `Region: ${input.targetRegion}`,
    `Timeline: ${input.transitionTimeline}`,
    `Mandate: ${input.executiveMandate}`,
  ].join(' | ')

export type ContentMap = { testimonials: Testimonial[]; faqs: Faq[]; metrics: MetricItem[] }
export type ContentKey = keyof ContentMap
export const CONTENT_DEFAULTS: ContentMap = {
  testimonials: DEFAULT_TESTIMONIALS,
  faqs: DEFAULT_FAQS,
  metrics: DEFAULT_METRICS,
}

const URL = import.meta.env.VITE_SUPABASE_URL as string | undefined
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
export const supabaseEnabled = Boolean(URL && KEY)
export const isSupabaseConfigured = supabaseEnabled
export const supabase = isSupabaseConfigured
  ? createClient(URL!, KEY!)
  : null

let clientPromise: Promise<SupabaseClient> | null = null
export function getSupabase(): Promise<SupabaseClient> | null {
  if (!supabaseEnabled) return null
  clientPromise ??= Promise.resolve(supabase!)
  return clientPromise
}

const CHANGE_EVENT = 'dec:data-changed'
const emitChange = () => window.dispatchEvent(new Event(CHANGE_EVENT))
export const onDataChange = (fn: () => void) => {
  window.addEventListener(CHANGE_EVENT, fn)
  window.addEventListener('storage', fn)
  return () => { window.removeEventListener(CHANGE_EVENT, fn); window.removeEventListener('storage', fn) }
}

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch { return fallback }
}
function writeLocal(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)) }
  catch { throw new Error('Browser storage is full. Remove some items or use a smaller resume file.') }
}

// ---------- Site content (testimonials, FAQs, metrics) ----------
const ckey = (k: ContentKey) => `dec_content_${k}`

export function readLocalContent<K extends ContentKey>(key: K): ContentMap[K] {
  return readLocal(ckey(key), CONTENT_DEFAULTS[key])
}

export async function loadContent<K extends ContentKey>(key: K): Promise<ContentMap[K]> {
  const sb = getSupabase()
  if (!sb) return readLocalContent(key)
  try {
    const { data, error } = await (await sb).from('site_content').select('value').eq('key', key).maybeSingle()
    if (error) throw error
    return (data?.value as ContentMap[K]) ?? CONTENT_DEFAULTS[key]
  } catch { return CONTENT_DEFAULTS[key] }
}

export async function saveContent<K extends ContentKey>(key: K, value: ContentMap[K]): Promise<void> {
  const sb = getSupabase()
  if (!sb) { writeLocal(ckey(key), value); emitChange(); return }
  const { error } = await (await sb).from('site_content').upsert({ key, value, updated_at: new Date().toISOString() })
  if (error) throw new Error(error.message)
  emitChange()
}

export async function resetContent(key: ContentKey): Promise<void> {
  const sb = getSupabase()
  if (!sb) { localStorage.removeItem(ckey(key)); emitChange(); return }
  const { error } = await (await sb).from('site_content').delete().eq('key', key)
  if (error) throw new Error(error.message)
  emitChange()
}

// ---------- Leads ----------
const LEADS_KEY = 'dec_leads'
const MAX_LOCAL_FILE = 1_500_000 // ~1.5MB: localStorage is small (~5MB total)

const fileToDataUrl = (f: File) =>
  new Promise<string>((res, rej) => {
    const r = new FileReader()
    r.onload = () => res(r.result as string)
    r.onerror = () => rej(r.error)
    r.readAsDataURL(f)
  })

export async function addLead(input: NewLead, file: File | null): Promise<{ resumeStored: boolean }> {
  const id = crypto.randomUUID()
  const createdAt = new Date().toISOString()
  const sb = getSupabase()

  if (!sb) {
    const lead: Lead = { ...input, id, status: 'New Dossier', notes: '', createdAt }
    let resumeStored = true
    if (file) {
      lead.resumeName = file.name
      if (file.size <= MAX_LOCAL_FILE) lead.resumeData = await fileToDataUrl(file)
      else resumeStored = false
    }
    writeLocal(LEADS_KEY, [lead, ...readLocal<Lead[]>(LEADS_KEY, [])])
    emitChange()
    return { resumeStored }
  }

  const client = await sb
  let resumePath: string | undefined
  if (file) {
    const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
    resumePath = `${id}/${safe}`
    const up = await client.storage.from('resumes').upload(resumePath, file, { contentType: file.type || undefined })
    if (up.error) throw new Error(up.error.message)
  }
  const { error } = await client.from('leads').insert({
    id, name: input.name, email: input.email, current_title: input.currentRole, target_title: input.targetRole,
    linkedin: input.linkedin, selected_package: encodeExecutiveContext(input), status: 'New Dossier',
    resume_name: file?.name ?? null, resume_path: resumePath ?? null,
  })
  if (error) throw new Error(error.message)
  return { resumeStored: true }
}

export const submitLead = addLead

export async function listLeads(): Promise<Lead[]> {
  const sb = getSupabase()
  if (!sb) {
    return readLocal<Lead[]>(LEADS_KEY, []).map((lead) => ({
      ...lead,
      status: normalizeLeadStatus(lead.status),
      notes: lead.notes ?? '',
    }))
  }
  const { data, error } = await (await sb).from('leads').select('*').order('created_at', { ascending: false })
  if (error) throw new Error(error.message)
  return (data ?? []).map((r) => ({
    id: r.id, name: r.name, email: r.email, currentRole: r.current_title ?? '', targetRole: r.target_title ?? '',
    linkedin: r.linkedin ?? '', selectedPackage: r.selected_package ?? '', status: normalizeLeadStatus(r.status),
    notes: r.notes ?? '',
    createdAt: r.created_at, resumeName: r.resume_name ?? undefined, resumePath: r.resume_path ?? undefined,
    seniority: '', targetRegion: '', transitionTimeline: '', executiveMandate: '',
  }))
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<void> {
  const sb = getSupabase()
  if (!sb) {
    writeLocal(LEADS_KEY, readLocal<Lead[]>(LEADS_KEY, []).map((l) => (l.id === id ? { ...l, status } : l)))
    emitChange(); return
  }
  const { error } = await (await sb).from('leads').update({ status }).eq('id', id)
  if (error) throw new Error(leadSchemaError(error) ? LEAD_SCHEMA_HINT : error.message)
}

export async function updateLeadNotes(id: string, notes: string): Promise<void> {
  const sb = getSupabase()
  if (!sb) {
    writeLocal(LEADS_KEY, readLocal<Lead[]>(LEADS_KEY, []).map((lead) => (lead.id === id ? { ...lead, notes } : lead)))
    emitChange()
    return
  }
  const { error } = await (await sb).from('leads').update({ notes }).eq('id', id)
  if (error) throw new Error(leadSchemaError(error) ? LEAD_SCHEMA_HINT : error.message)
}

export async function deleteLead(lead: Lead): Promise<void> {
  const sb = getSupabase()
  if (!sb) {
    writeLocal(LEADS_KEY, readLocal<Lead[]>(LEADS_KEY, []).filter((l) => l.id !== lead.id))
    emitChange(); return
  }
  const client = await sb
  if (lead.resumePath) await client.storage.from('resumes').remove([lead.resumePath])
  const { error } = await client.from('leads').delete().eq('id', lead.id)
  if (error) throw new Error(error.message)
}

/** Returns a URL the admin can open/download the resume from, or null if none is stored. */
export async function getResumeUrl(lead: Lead): Promise<string | null> {
  if (lead.resumeData) return lead.resumeData
  if (!lead.resumePath) return null
  const sb = getSupabase()
  if (!sb) return null
  const { data, error } = await (await sb).storage.from('resumes').createSignedUrl(lead.resumePath, 300)
  if (error) throw new Error(error.message)
  return data.signedUrl
}

// ---------- Admin auth ----------
const PASSCODE = (import.meta.env.VITE_ADMIN_PASSCODE as string | undefined) || (import.meta.env.PROD ? '' : 'david-admin-preview')
const SESSION_KEY = 'dec_admin_session'

export const passcodeSession = {
  active: () => { try { return sessionStorage.getItem(SESSION_KEY) === '1' } catch { return false } },
  login: (code: string) => {
    if (!PASSCODE || code !== PASSCODE) return false
    try { sessionStorage.setItem(SESSION_KEY, '1') } catch { /* ignore */ }
    return true
  },
  logout: () => { try { sessionStorage.removeItem(SESSION_KEY) } catch { /* ignore */ } },
}

export async function supabaseSignIn(email: string, password: string) {
  const sb = getSupabase()
  if (!sb) throw new Error('Supabase is not configured.')
  const { error } = await (await sb).auth.signInWithPassword({ email, password })
  if (error) throw new Error(error.message)
}
export async function supabaseSignOut() { const sb = getSupabase(); if (sb) await (await sb).auth.signOut() }
export async function supabaseHasSession() {
  const sb = getSupabase()
  if (!sb) return false
  const { data } = await (await sb).auth.getSession()
  return Boolean(data.session)
}
