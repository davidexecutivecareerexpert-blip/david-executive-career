import { useCallback, useEffect, useRef, useState } from 'react'
import { getSupabase } from './store'

export type SiteBuilderPageId = 'home' | 'services' | 'transformations' | 'insights' | 'about'
export type SiteBuilderTarget =
  | 'consultation'
  | '/'
  | '/book'
  | '/services'
  | '/transformations'
  | '/insights'
  | '/about'
  | `/focus/${string}`

export type FocusPageLayoutPreset = 'executive-brief' | 'deliverables-grid' | 'split-dossier'

export interface SiteBuilderSectionConfig {
  visible: boolean
  order: number
  label?: string
  eyebrow?: string
  heading?: string
  subheading?: string
  body?: string
  ctaText?: string
  ctaTarget?: SiteBuilderTarget
  ctaIntent?: string
  showInteractive?: boolean
  markup?: string
  styleOverride?: string
  focusLayout?: FocusPageLayoutPreset
  focusDeliverables?: string[]
}
export interface CustomSectionPayload {
  sectionId: string
  heading?: string
  body?: string
  ctaText?: string
  markup?: string
}

export interface BuilderSectionItem extends Pick<SiteBuilderSectionConfig, 'visible' | 'heading' | 'ctaText'> {
  id: string
  label: string
}




export interface SiteBuilderPageConfig {
  sections: Record<string, SiteBuilderSectionConfig>
  featuredHubs?: string[]
}

export interface SiteBuilderConfig {
  pages: Record<SiteBuilderPageId, SiteBuilderPageConfig>
}

export interface SiteBuilderSectionDefinition {
  id: string
  label: string
  copyEditable?: boolean
  interactiveLabel?: string
  defaults?: Partial<SiteBuilderSectionConfig>
}

const section = (
  id: string,
  label: string,
  options: Omit<SiteBuilderSectionDefinition, 'id' | 'label'> = {},
): SiteBuilderSectionDefinition => ({ id, label, ...options })

export const SITE_BUILDER_PAGES: Record<SiteBuilderPageId, { label: string; sections: SiteBuilderSectionDefinition[] }> = {
  home: {
    label: 'Home',
    sections: [
      section('hero', 'Executive hero', {
        copyEditable: true,
        interactiveLabel: 'Show the 3-card executive resume deck',
        defaults: {
          eyebrow: 'Global Executive Resume & Career Architect',
          heading: 'Executive Resumes Engineered to Command Boardroom Offers.',
          body: 'We transform career histories for Directors, VPs, and C-Suite leaders into high-impact, ATS-proof executive narratives that land interviews at top global firms.',
          ctaText: 'Book a 1-on-1 Resume Audit',
          ctaTarget: 'consultation',
          ctaIntent: 'Resume audit',
          showInteractive: true,
        },
      }),
      section('ticker', 'Search visibility ticker'),
      section('metrics', 'Professional reach and impact'),
      section('mandate-band', 'Executive mandate thesis'),
      section('acceleration-matrix', 'Executive mobility framework'),
      section('navigator', 'Home page navigator'),
      section('wins', 'Client outcomes'),
      section('faq', 'Frequently asked questions'),
      section('concierge', 'Private executive audit banner', {
        copyEditable: true,
        defaults: {
          eyebrow: 'Private executive audit',
          heading: 'Make the next leadership move with a clearer position.',
          body: 'Discuss your current market position, target mandate, and the evidence required to move with confidence.',
          ctaText: 'Start Your Executive Audit',
          ctaTarget: 'consultation',
          ctaIntent: 'Executive career audit',
        },
      }),
      section('case-highlights', 'Case highlights & evidence', {
        copyEditable: true,
        defaults: {
          eyebrow: 'Proven career transformation',
          heading: 'Documented executive impact across global markets.',
          body: 'Rigorous evidence engineered for board-level evaluation and executive search committees.',
          ctaText: 'Review Transformation Proof',
          ctaTarget: '/transformations',
          ctaIntent: 'View case studies',
        },
      }),
      section('confidentiality', 'Confidentiality assurance'),
    ],
  },
  services: {
    label: 'Services',
    sections: [
      section('intro', 'Services introduction', {
        copyEditable: true,
        defaults: {
          eyebrow: 'Advisory & Methodology',
          heading: 'Bespoke Career Architecture for Senior Leaders',
          body: 'Every engagement is custom-scoped by private consultation to match your leadership tier, target market, and compensation goals.',
          ctaIntent: 'Explore executive advisory services',
        },
      }),
      section('confidentiality', 'Confidentiality assurance'),
      section('career-capsule', 'Advisory tracks and packages'),
      section('deliverables', 'Executive deliverables'),
      section('challenges', 'Executive positioning challenges'),
      section('orbit-dial', 'Executive positioning system'),
      section('wins', 'Client outcomes'),
      section('faq', 'Frequently asked questions'),
    ],
  },
  transformations: {
    label: 'Transformations',
    sections: [
      section('intro', 'Transformations introduction', {
        copyEditable: true,
        defaults: {
          eyebrow: 'Confidential executive transformations',
          heading: 'Executive Resume Transformations & Before/After Lab',
          body: 'Inspect how generic operational job descriptions are re-engineered into board-ready, ATS-verified leadership narratives.',
        },
      }),
      section('before-after', 'Before and after comparison'),
      section('resume-diff', 'Executive narrative transformation slider'),
      section('confidential-dossiers', 'Confidential executive dossiers'),
      section('readiness-diagnostic', 'Executive readiness diagnostic'),
      section('dossier-lead-magnet', 'Executive dossier resource'),
      section('closing-cta', 'Confidential positioning review', {
        copyEditable: true,
        defaults: {
          heading: 'Ready to Transform Your Executive Narrative?',
          body: 'Submit your current resume for a confidential 1-on-1 strategic audit with David.',
          ctaText: 'Request Confidential Audit',
          ctaTarget: 'consultation',
          ctaIntent: 'Confidential executive narrative review',
        },
      }),
    ],
  },
  insights: {
    label: 'Insights',
    sections: [
      section('intro', 'Insights introduction', {
        copyEditable: true,
        defaults: {
          eyebrow: 'Executive market intelligence',
          heading: 'Search intelligence for leaders who need to move before the market opens.',
          body: 'Market benchmarks, retained-search tactics, and decision-grade frameworks for senior leaders targeting board, C-suite, and cross-border mandates.',
        },
      }),
      section('market-benchmarks', 'Global market and compensation benchmarks', {
        interactiveLabel: 'Enable interactive hub benchmarks',
        defaults: { showInteractive: true },
      }),
      section('executive-diagnostic', 'Positioning diagnostic'),
      section('playbooks', 'Executive playbooks'),
      section('article-cta', 'Articles and consultation call to action', {
        copyEditable: true,
        defaults: {
          heading: 'Explore the full executive journal, or turn the strategy into your next mandate.',
          body: 'Long-form essays, editorial briefings, and published market analysis live in the Articles journal. For a confidential application of this intelligence to your own career, book a private executive audit.',
          ctaText: 'Book Private Executive Audit',
          ctaTarget: 'consultation',
          ctaIntent: 'Executive market intelligence',
        },
      }),
    ],
  },
  about: {
    label: 'About',
    sections: [
      section('hero', 'Founder introduction', {
        copyEditable: true,
        defaults: {
          eyebrow: 'About David Executive Career',
          heading: 'Founder and Principal Executive Career Strategist.',
          subheading: 'Where Professional Potential Meets Opportunity.',
          body: 'David Executive Career helps accomplished professionals communicate their commercial value, reach the right leadership opportunities, and move confidently into their next chapter.',
          ctaText: 'Schedule a Private Consultation',
          ctaTarget: 'consultation',
          ctaIntent: 'Private executive consultation',
        },
      }),
      section('story', 'Our story', {
        copyEditable: true,
        defaults: {
          eyebrow: 'Our Story',
          heading: 'A direct path from proven capability to career-defining opportunity.',
          body: 'David Executive Career was founded by David Eniola, a career strategist and recruitment specialist with over four years of hands-on experience in executive recruitment, talent sourcing, and career advisory.',
        },
      }),
      section('pillars', 'Three-pillar approach'),
      section('global-footprint', 'Global advisory footprint', {
        copyEditable: true,
        defaults: {
          heading: 'Executive counsel across the hubs that shape global mandates.',
          body: 'Select a hub to review its industry focus, typical mandate scope, and active timezone coverage.',
        },
      }),
      section('vision', 'Vision and commitment', {
        copyEditable: true,
        defaults: {
          eyebrow: 'Our Vision & Commitment',
          heading: 'A trusted standard for executive career strategy.',
          body: 'To stand as a globally trusted career strategy and talent advisory practice, defined by integrity, discretion, tailored execution, and measurable career outcomes.',
          ctaText: 'Book a Private Consultation',
          ctaTarget: 'consultation',
          ctaIntent: 'Private executive consultation',
        },
      }),
      section('confidentiality', 'Confidentiality assurance'),
      section('industries', 'Industries advised'),
    ],
  },
}

export const SITE_BUILDER_HUBS = [
  { id: 'north-america', label: 'North America' },
  { id: 'uk-europe', label: 'UK & Europe' },
  { id: 'middle-east', label: 'Middle East' },
  { id: 'asia-pacific', label: 'Asia-Pacific' },
  { id: 'remote', label: 'Global Remote Advisory' },
] as const

const SITE_BUILDER_KEY = 'site_builder'
const SITE_BUILDER_CACHE_KEY = 'dec_site_builder_v1'
const SITE_BUILDER_EVENT = 'dec:site-builder-updated'
const STATIC_TARGETS: string[] = ['consultation', '/', '/book', '/services', '/transformations', '/insights', '/about']
function isValidSiteBuilderTarget(target: unknown): target is SiteBuilderTarget {
  return typeof target === 'string' && (STATIC_TARGETS.includes(target) || /^\/focus\/[a-z0-9-]+$/i.test(target))
}

const FOCUS_LAYOUT_PRESETS: FocusPageLayoutPreset[] = ['executive-brief', 'deliverables-grid', 'split-dossier']

function applyFocusFields(target: SiteBuilderSectionConfig, raw: Record<string, unknown>) {
  if (typeof raw.focusLayout === 'string' && FOCUS_LAYOUT_PRESETS.includes(raw.focusLayout as FocusPageLayoutPreset)) {
    target.focusLayout = raw.focusLayout as FocusPageLayoutPreset
  }
  if (Array.isArray(raw.focusDeliverables)) {
    target.focusDeliverables = raw.focusDeliverables
      .map((item) => (typeof item === 'string' ? item.trim() : ''))
      .filter((item) => item.length > 0)
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function getDefaultPage(pageId: SiteBuilderPageId): SiteBuilderPageConfig {
  const definition = SITE_BUILDER_PAGES[pageId]
  const sections = Object.fromEntries(definition.sections.map((item, index) => [
    item.id,
    { visible: true, order: index, ...item.defaults },
  ]))
  return {
    sections,
    ...(pageId === 'about' ? { featuredHubs: SITE_BUILDER_HUBS.map((hub) => hub.id) } : {}),
  }
}

export const DEFAULT_SITE_BUILDER_CONFIG: SiteBuilderConfig = {
  pages: {
    home: getDefaultPage('home'),
    services: getDefaultPage('services'),
    transformations: getDefaultPage('transformations'),
    insights: getDefaultPage('insights'),
    about: getDefaultPage('about'),
  },
}

export function mergeSiteBuilderConfig(value: unknown): SiteBuilderConfig {
  const savedPages = isRecord(value) && isRecord(value.pages) ? value.pages : {}
  const pages = {} as SiteBuilderConfig['pages']

  for (const pageId of Object.keys(SITE_BUILDER_PAGES) as SiteBuilderPageId[]) {
    const defaults = getDefaultPage(pageId)
    const savedPage = isRecord(savedPages[pageId]) ? savedPages[pageId] as Record<string, unknown> : {}
    const savedSections = isRecord(savedPage.sections) ? savedPage.sections : {}
    const sections: Record<string, SiteBuilderSectionConfig> = {}

    for (const definition of SITE_BUILDER_PAGES[pageId].sections) {
      const base = defaults.sections[definition.id]
      const saved = isRecord(savedSections[definition.id]) ? savedSections[definition.id] as Record<string, unknown> : {}
      const merged: SiteBuilderSectionConfig = {
        ...base,
        visible: typeof saved.visible === 'boolean' ? saved.visible : base.visible,
        order: typeof saved.order === 'number' && Number.isFinite(saved.order) ? saved.order : base.order,
      }

      for (const key of ['eyebrow', 'heading', 'subheading', 'body', 'ctaText', 'ctaIntent', 'markup', 'styleOverride'] as const) {
        if (typeof saved[key] === 'string') merged[key] = saved[key]
      }
      if (isValidSiteBuilderTarget(saved.ctaTarget)) {
        merged.ctaTarget = saved.ctaTarget as SiteBuilderTarget
      }
      if (typeof saved.showInteractive === 'boolean') merged.showInteractive = saved.showInteractive
      applyFocusFields(merged, saved)
      sections[definition.id] = merged
    }

    const knownIds = new Set(SITE_BUILDER_PAGES[pageId].sections.map((d) => d.id))
    let nextOrder = SITE_BUILDER_PAGES[pageId].sections.length
    for (const [secId, rawSec] of Object.entries(savedSections)) {
      if (knownIds.has(secId) || !isRecord(rawSec)) continue
      const customMerged: SiteBuilderSectionConfig = {
        visible: typeof rawSec.visible === 'boolean' ? rawSec.visible : true,
        order: typeof rawSec.order === 'number' && Number.isFinite(rawSec.order) ? rawSec.order : nextOrder++,
      }
      for (const key of ['eyebrow', 'heading', 'subheading', 'body', 'ctaText', 'ctaIntent', 'markup', 'styleOverride', 'label'] as const) {
        if (typeof rawSec[key] === 'string') customMerged[key] = rawSec[key]
      }
      if (isValidSiteBuilderTarget(rawSec.ctaTarget)) {
        customMerged.ctaTarget = rawSec.ctaTarget as SiteBuilderTarget
      }
      if (typeof rawSec.showInteractive === 'boolean') customMerged.showInteractive = rawSec.showInteractive
      applyFocusFields(customMerged, rawSec)
      sections[secId] = customMerged
    }

    const pageConfig: SiteBuilderPageConfig = { sections }
    if (pageId === 'about') {
      const savedHubs = Array.isArray(savedPage.featuredHubs) ? savedPage.featuredHubs : defaults.featuredHubs ?? []
      pageConfig.featuredHubs = savedHubs.filter((hub): hub is string =>
        typeof hub === 'string' && SITE_BUILDER_HUBS.some((knownHub) => knownHub.id === hub),
      )
      if (pageConfig.featuredHubs.length === 0) pageConfig.featuredHubs = defaults.featuredHubs
    }
    pages[pageId] = pageConfig
  }

  return { pages }
}

function readCachedConfig(): SiteBuilderConfig {
  try {
    const raw = localStorage.getItem(SITE_BUILDER_CACHE_KEY)
    return raw ? mergeSiteBuilderConfig(JSON.parse(raw)) : DEFAULT_SITE_BUILDER_CONFIG
  } catch {
    return DEFAULT_SITE_BUILDER_CONFIG
  }
}

export async function loadSiteBuilderConfig(): Promise<SiteBuilderConfig> {
  const cached = readCachedConfig()
  const supabase = getSupabase()
  if (!supabase) return cached

  try {
    const client = await supabase
    const { data, error } = await client.from('site_content').select('value').eq('key', SITE_BUILDER_KEY).maybeSingle()
    if (error) return cached
    if (data?.value === null || data?.value === undefined) return cached
    const merged = mergeSiteBuilderConfig(data.value)
    localStorage.setItem(SITE_BUILDER_CACHE_KEY, JSON.stringify(merged))
    return merged
  } catch {
    return cached
  }
}

export async function saveSiteBuilderConfig(config: SiteBuilderConfig): Promise<void> {
  const normalized = mergeSiteBuilderConfig(config)
  localStorage.setItem(SITE_BUILDER_CACHE_KEY, JSON.stringify(normalized))
  window.dispatchEvent(new Event(SITE_BUILDER_EVENT))

  const supabase = getSupabase()
  if (supabase) {
    const client = await supabase
    const { error } = await client.from('site_content').upsert(
      { key: SITE_BUILDER_KEY, value: normalized, updated_at: new Date().toISOString() },
      { onConflict: 'key' },
    )
    if (error) {
      console.warn(`Supabase sync warning (saved locally): ${error.message}`)
    }
  }
}

export function useSiteBuilderConfig() {
  const [config, setConfig] = useState<SiteBuilderConfig>(readCachedConfig)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadVersion, setReloadVersion] = useState(0)
  const changeVersion = useRef(0)
  const reload = useCallback(() => setReloadVersion((version) => version + 1), [])

  useEffect(() => {
    let active = true
    const versionAtStart = changeVersion.current
    const sync = () => {
      changeVersion.current += 1
      setConfig(readCachedConfig())
      setError('')
      setLoading(false)
    }
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const loaded = await loadSiteBuilderConfig()
        if (active && changeVersion.current === versionAtStart) setConfig(loaded)
      } catch (loadError) {
        if (active && changeVersion.current === versionAtStart) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load site-builder configuration.')
        }
      } finally {
        if (active && changeVersion.current === versionAtStart) setLoading(false)
      }
    }

    window.addEventListener(SITE_BUILDER_EVENT, sync)
    window.addEventListener('storage', sync)
    void load()
    return () => {
      active = false
      window.removeEventListener(SITE_BUILDER_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [reloadVersion])

  return { config, loading, error, reload }
}


const SITE_BUILDER_CUSTOM_DEFAULT_KEY = 'dec_site_builder_custom_default_v1'
const SITE_BUILDER_DEFAULT_DB_KEY = 'site_builder_default'

function readCustomDefaultConfig(): SiteBuilderConfig | null {
  try {
    const raw = localStorage.getItem(SITE_BUILDER_CUSTOM_DEFAULT_KEY)
    if (!raw) return null
    return mergeSiteBuilderConfig(JSON.parse(raw))
  } catch {
    return null
  }
}

export async function getEffectiveDefaultSiteBuilderConfig(): Promise<SiteBuilderConfig> {
  const localCustom = readCustomDefaultConfig()
  const supabase = getSupabase()
  if (supabase) {
    try {
      const client = await supabase
      const { data, error } = await client
        .from('site_content')
        .select('value')
        .eq('key', SITE_BUILDER_DEFAULT_DB_KEY)
        .maybeSingle()
      if (!error && data?.value !== null && data?.value !== undefined) {
        const merged = mergeSiteBuilderConfig(data.value)
        localStorage.setItem(SITE_BUILDER_CUSTOM_DEFAULT_KEY, JSON.stringify(merged))
        return merged
      }
    } catch {
      // Fall back to local custom default or built-in default
    }
  }
  return localCustom || DEFAULT_SITE_BUILDER_CONFIG
}

export async function saveAsDefaultSiteBuilderConfig(config: SiteBuilderConfig): Promise<void> {
  const normalized = mergeSiteBuilderConfig(config)
  localStorage.setItem(SITE_BUILDER_CUSTOM_DEFAULT_KEY, JSON.stringify(normalized))
  localStorage.setItem(SITE_BUILDER_CACHE_KEY, JSON.stringify(normalized))
  window.dispatchEvent(new Event(SITE_BUILDER_EVENT))

  const supabase = getSupabase()
  if (supabase) {
    const client = await supabase
    await client.from('site_content').upsert(
      [
        { key: SITE_BUILDER_DEFAULT_DB_KEY, value: normalized, updated_at: new Date().toISOString() },
        { key: SITE_BUILDER_KEY, value: normalized, updated_at: new Date().toISOString() },
      ],
      { onConflict: 'key' },
    )
  }
}

export function useSiteBuilderPage(pageId: SiteBuilderPageId) {
  const state = useSiteBuilderConfig()
  return { ...state, page: state.config.pages[pageId] }
}
