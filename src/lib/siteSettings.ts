import { useEffect, useState } from 'react'
import type { AutoPublishConfig } from './autoArticleEngine'
import { getSupabase } from './store'

export interface SiteSettings {
  availabilityStatus: 'accepting' | 'waitlist'
  availabilityText: string
  contactEmail: string
  whatsappNumber: string
  linkedinUrl: string
  operatingBase: string
  heroHeadline: string
  heroSubheadline: string
  adminPasscode: string
  autoPublishConfig: AutoPublishConfig
}

const STORAGE_KEY = 'dec_site_settings_v1'
const SETTINGS_EVENT = 'dec-settings-updated'
const REMOTE_KEY = 'site_settings' // row key in the Supabase `site_content` table
const REMOTE_REFRESH_MS = 30_000

export const DEFAULT_AUTO_PUBLISH_CONFIG: AutoPublishConfig = {
  enabled: false,
  intervalDays: 3,
  focusCategory: 'All',
  lastAutoPublishedAt: '',
}

export const DEFAULT_SETTINGS: SiteSettings = {
  availabilityStatus: 'accepting',
  availabilityText: 'Accepting New Executive Clients',
  contactEmail: 'advisory@davidexecutivecareer.com',
  whatsappNumber: '',
  linkedinUrl: 'https://linkedin.com',
  operatingBase: 'Global Remote Advisory',
  heroHeadline: 'Executive Resumes Built for Senior Leadership & Board Appointments.',
  heroSubheadline:
    'We transform career histories for Directors, VPs, and C-Suite leaders into high-impact, ATS-proof executive narratives that land interviews at top global firms.',
  adminPasscode: 'david-admin-preview',
  autoPublishConfig: DEFAULT_AUTO_PUBLISH_CONFIG,
}

/**
 * Fields that may be synced to Supabase. `site_content` is PUBLICLY READABLE (anon select), so nothing secret
 * may ever be listed here. `adminPasscode` and `autoPublishConfig` deliberately stay in this browser only.
 */
export const PUBLIC_SETTING_KEYS = [
  'availabilityStatus',
  'availabilityText',
  'contactEmail',
  'whatsappNumber',
  'linkedinUrl',
  'operatingBase',
  'heroHeadline',
  'heroSubheadline',
] as const
type PublicSettingKey = (typeof PUBLIC_SETTING_KEYS)[number]
export type PublicSettings = Pick<SiteSettings, PublicSettingKey>

export function pickPublicSettings(settings: SiteSettings): PublicSettings {
  const out = {} as Record<string, unknown>
  for (const key of PUBLIC_SETTING_KEYS) out[key] = settings[key]
  return out as unknown as PublicSettings
}

/** Validates data read from Supabase: unknown keys and wrongly-typed values are dropped. */
export function sanitizeRemoteSettings(value: unknown): Partial<PublicSettings> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
  const raw = value as Record<string, unknown>
  const out: Partial<PublicSettings> = {}
  for (const key of PUBLIC_SETTING_KEYS) {
    const v = raw[key]
    if (key === 'availabilityStatus') {
      if (v === 'accepting' || v === 'waitlist') out.availabilityStatus = v
    } else if (typeof v === 'string') {
      out[key] = v
    }
  }
  return out
}

function readLocalSettings(): SiteSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_SETTINGS
  }
}

function writeLocalSettings(next: SiteSettings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  window.dispatchEvent(new Event(SETTINGS_EVENT))
}

/** Local cache first (instant, works offline / without Supabase). */
export function getSiteSettings(): SiteSettings {
  return readLocalSettings()
}

/** Saves locally right away, then mirrors the public fields to Supabase when configured and signed in as admin. */
export function saveSiteSettings(next: SiteSettings) {
  const previous = readLocalSettings()
  writeLocalSettings(next)
  const changed = JSON.stringify(pickPublicSettings(previous)) !== JSON.stringify(pickPublicSettings(next))
  if (changed) void pushPublicSettings(next)
}

async function pushPublicSettings(settings: SiteSettings): Promise<void> {
  const supabase = getSupabase()
  if (!supabase) return
  try {
    const client = await supabase
    // Only a signed-in admin can write site_content (RLS); skip quietly for visitors.
    const { data: auth } = await client.auth.getSession()
    if (!auth.session) return
    const { error } = await client.from('site_content').upsert(
      { key: REMOTE_KEY, value: pickPublicSettings(settings), updated_at: new Date().toISOString() },
      { onConflict: 'key' },
    )
    if (error) console.warn('Site settings were saved locally but could not be synced:', error.message)
  } catch (err) {
    console.warn('Site settings were saved locally but could not be synced:', err)
  }
}

let lastRemoteSync = 0

/** Pulls the public settings from Supabase (when configured) into the local cache. Throttled; safe to call often. */
export async function syncSiteSettingsFromRemote(force = false): Promise<void> {
  const supabase = getSupabase()
  if (!supabase || typeof window === 'undefined') return
  const now = Date.now()
  if (!force && now - lastRemoteSync < REMOTE_REFRESH_MS) return
  lastRemoteSync = now
  try {
    const client = await supabase
    const { data, error } = await client.from('site_content').select('value').eq('key', REMOTE_KEY).maybeSingle()
    if (error || !data) return
    const remote = sanitizeRemoteSettings(data.value)
    const local = readLocalSettings()
    const merged: SiteSettings = { ...local, ...remote }
    if (JSON.stringify(merged) !== JSON.stringify(local)) writeLocalSettings(merged) // local write only: no push-back loop
  } catch {
    // offline or table unavailable: keep using the local cache
  }
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>(() => getSiteSettings())

  useEffect(() => {
    const sync = () => setSettings(getSiteSettings())
    window.addEventListener(SETTINGS_EVENT, sync)
    window.addEventListener('storage', sync)
    void syncSiteSettingsFromRemote()
    return () => {
      window.removeEventListener(SETTINGS_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const updateSettings = (partial: Partial<SiteSettings>) => {
    const merged = { ...getSiteSettings(), ...partial }
    saveSiteSettings(merged)
    setSettings(merged)
  }

  return { settings, updateSettings }
}
