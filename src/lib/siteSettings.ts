import { useEffect, useState } from 'react'
import type { AutoPublishConfig } from './autoArticleEngine'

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

export function getSiteSettings(): SiteSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_SETTINGS
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_SETTINGS
  }
}

export function saveSiteSettings(next: SiteSettings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  window.dispatchEvent(new Event('dec-settings-updated'))
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>(() => getSiteSettings())

  useEffect(() => {
    const sync = () => setSettings(getSiteSettings())
    window.addEventListener('dec-settings-updated', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('dec-settings-updated', sync)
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
