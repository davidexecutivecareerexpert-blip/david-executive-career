import { useEffect, useState } from 'react'
import { Layers, Eye, EyeOff, ArrowUp, ArrowDown, RotateCcw, Save, Sliders, ChevronDown, ChevronUp, Code2, Check, Sparkles, Undo2, Trash2, Wand2 } from 'lucide-react'
import {
  SITE_BUILDER_PAGES,
  DEFAULT_SITE_BUILDER_CONFIG,
  loadSiteBuilderConfig,
  getEffectiveDefaultSiteBuilderConfig,
  saveAsDefaultSiteBuilderConfig,
  saveSiteBuilderConfig,
  type SiteBuilderConfig,
  type SiteBuilderPageId,
  type SiteBuilderSectionConfig,
  type SiteBuilderTarget,
} from '../../lib/siteBuilder'

type SiteBuilderSectionDefinition = (typeof SITE_BUILDER_PAGES)[SiteBuilderPageId]["sections"][number]

const inputStyle = 'w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-ink'

const VALID_TARGETS: string[] = ['consultation', '/', '/book', '/services', '/transformations', '/insights', '/about']
function isAllowedTarget(val: string): val is SiteBuilderTarget {
  return VALID_TARGETS.includes(val) || /^\/focus\/[a-z0-9-]+$/i.test(val)
}

export default function SiteBuilderTab() {
  const [config, setConfig] = useState<SiteBuilderConfig>(DEFAULT_SITE_BUILDER_CONFIG)
  const [activePage, setActivePage] = useState<SiteBuilderPageId>('home')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
  const [markupInput, setMarkupInput] = useState<Record<string, string>>({})
  const [newBulletDrafts, setNewBulletDrafts] = useState<Record<string, string>>({})
  const [markupAppliedStatus, setMarkupAppliedStatus] = useState<Record<string, boolean>>({})

  // Design Prompt Studio State
  const [designPromptText, setDesignPromptText] = useState('')
  const [promptStatus, setPromptStatus] = useState<{ message: string; isError?: boolean } | null>(null)

  useEffect(() => {
    loadSiteBuilderConfig()
      .then((loaded) => {
        setConfig(loaded)
        setLoading(false)
        const initialMarkup: Record<string, string> = {}
        for (const pId of Object.keys(loaded.pages) as SiteBuilderPageId[]) {
          const page = loaded.pages[pId]
          for (const sId of Object.keys(page.sections)) {
            const sec = page.sections[sId]
            if (sec.markup) {
              initialMarkup[`${pId}:${sId}`] = sec.markup
            }
          }
        }
        setMarkupInput(initialMarkup)
      })
      .catch(() => setLoading(false))
  }, [])


  const handleSave = async () => {
    setSaving(true)
    setMessage('')
    try {
      await saveSiteBuilderConfig(config)
      setMessage('Site builder configuration published successfully.')
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Unable to publish configuration.')
    } finally {
      setSaving(false)
    }
  }

  const handleSaveAsDefault = async () => {
    setSaving(true)
    setMessage('')
    try {
      await saveAsDefaultSiteBuilderConfig(config)
      setMessage('Current Site Builder layout saved as the new default baseline.')
      setTimeout(() => setMessage(''), 3500)
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Unable to save custom default.')
    } finally {
      setSaving(false)
    }
  }

  const handleReset = async () => {
    if (!confirm('Reset section layouts to your saved default baseline?')) return
    setSaving(true)
    try {
      const baseline = await getEffectiveDefaultSiteBuilderConfig()
      setConfig(baseline)
      setMarkupInput({})
      await saveSiteBuilderConfig(baseline)
      setMessage('Restored default site builder baseline.')
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Unable to reset configuration.')
    } finally {
      setSaving(false)
    }
  }

  const pageConfig = config.pages[activePage]
  const definitions = SITE_BUILDER_PAGES[activePage].sections
  const staticIds = new Set(definitions.map((d) => d.id))
  const dynamicDefinitions: SiteBuilderSectionDefinition[] = Object.entries(pageConfig.sections || {})
    .filter(([id]) => !staticIds.has(id))
    .map(([id, cfg]) => ({
      id,
      label:
        (cfg as SiteBuilderSectionConfig & { label?: string }).label ||
        cfg.heading ||
        id.replace(/^custom-/, "").replace(/-[a-z0-9]+$/i, "").replace(/-/g, " ") ||
        "Custom Section",
      copyEditable: true,
    }))
  const mergedDefinitions = [...definitions, ...dynamicDefinitions]
  const sortedDefinitions = mergedDefinitions.sort((a, b) => {
    const orderA = pageConfig.sections[a.id]?.order ?? 0
    const orderB = pageConfig.sections[b.id]?.order ?? 0
    return orderA - orderB
  })

  const [sectionHistory, setSectionHistory] = useState<Partial<Record<SiteBuilderPageId, Record<string, SiteBuilderSectionConfig>[]>>>({})

  const pushUndoSnapshot = (targetPage: SiteBuilderPageId = activePage) => {
    const snap = JSON.parse(JSON.stringify(config.pages[targetPage]?.sections || {}))
    setSectionHistory((prev) => ({
      ...prev,
      [targetPage]: [...(prev[targetPage] || []).slice(-9), snap],
    }))
  }

  const handleUndoLastChange = () => {
    const stack = sectionHistory[activePage] || []
    if (stack.length === 0) return
    const previousSections = stack[stack.length - 1]
    setSectionHistory((prev) => ({
      ...prev,
      [activePage]: stack.slice(0, -1),
    }))
    setConfig((prev) => ({
      ...prev,
      pages: {
        ...prev.pages,
        [activePage]: {
          ...prev.pages[activePage],
          sections: previousSections,
        },
      },
    }))
    setPromptStatus({ message: 'Reverted last section change on ' + SITE_BUILDER_PAGES[activePage].label + '.', isError: false })
  }

  const handleDeleteCustomSection = (sectionId: string) => {
    if (staticIds.has(sectionId)) return
    pushUndoSnapshot(activePage)
    const nextSections = { ...config.pages[activePage].sections }
    delete nextSections[sectionId]
    setConfig((prev) => ({
      ...prev,
      pages: {
        ...prev.pages,
        [activePage]: {
          ...prev.pages[activePage],
          sections: nextSections,
        },
      },
    }))
    if (expandedSection === sectionId) setExpandedSection(null)
    setPromptStatus({ message: 'Removed custom section "' + sectionId + '".', isError: false })
  }

  const handlePolishSection = async (sectionId: string, label: string) => {
    pushUndoSnapshot(activePage)
    const current = config.pages[activePage].sections[sectionId] || { visible: true, order: 0 }
    const cleanText = (val?: string) =>
      (val || '')
        .replace(/\s+/g, ' ')
        .replace(/\b(very|really|just|basically|actually)\b/gi, '')
        .replace(/\s{2,}/g, ' ')
        .trim()

    const rawHeading = cleanText(current.heading) || label
    const polishedHeading = rawHeading.replace(/[.!]+$/, '').trim()
    const rawSub = cleanText(current.subheading)
    const polishedSub = rawSub ? rawSub.charAt(0).toUpperCase() + rawSub.slice(1) : undefined
    const rawBody = cleanText(current.body)
    const polishedBody = rawBody
      ? rawBody.charAt(0).toUpperCase() + rawBody.slice(1) + (/[.!?]$/.test(rawBody) ? '' : '.')
      : undefined
    const polishedEyebrow =
      cleanText(current.eyebrow) || (staticIds.has(sectionId) ? current.eyebrow : 'Executive Highlight')
    const polishedStyle =
      current.styleOverride?.trim() || 'rounded-2xl border border-hairline/80 bg-white/95 shadow-sm'

    const nextConfig = updateSection(sectionId, {
      eyebrow: polishedEyebrow,
      heading: polishedHeading,
      ...(polishedSub !== undefined ? { subheading: polishedSub } : {}),
      ...(polishedBody !== undefined ? { body: polishedBody } : {}),
      styleOverride: polishedStyle,
    })

    setSaving(true)
    try {
      await saveSiteBuilderConfig(nextConfig)
      setPromptStatus({ message: 'Polished and saved "' + label + '".', isError: false })
    } catch (err) {
      setPromptStatus({
        message: err instanceof Error ? 'Polished locally, but failed to save: ' + err.message : 'Polished locally.',
        isError: true,
      })
    } finally {
      setSaving(false)
    }
  }

  const updateSection = (
    sectionId: string,
    updates: Partial<SiteBuilderSectionConfig>,
    targetPage: SiteBuilderPageId = activePage,
  ): SiteBuilderConfig => {
    const page = config.pages[targetPage]
    const current = page.sections[sectionId] || { visible: true, order: 0 }
    const nextConfig: SiteBuilderConfig = {
      ...config,
      pages: {
        ...config.pages,
        [targetPage]: {
          ...page,
          sections: {
            ...page.sections,
            [sectionId]: { ...current, ...updates },
          },
        },
      },
    }
    setConfig(nextConfig)
    return nextConfig
  }

  const handleCreateFocusPageForSection = async (secId: string, secLabel: string) => {
    const pageSections = config.pages[activePage]?.sections || {}
    const existing = pageSections[secId] || { visible: true, order: 0 }
    const baseSlug = (secLabel || existing.heading || secId)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'executive-brief'
    const suffix = secId.replace(/^custom-/, '').slice(-4) || Date.now().toString(36).slice(-4)
    const focusTarget = `/focus/${baseSlug}-${suffix}` as SiteBuilderTarget

    pushUndoSnapshot(activePage)
    const nextSection: SiteBuilderSectionConfig = {
      ...existing,
      label: existing.label || secLabel,
      heading: existing.heading || secLabel,
      ctaText: existing.ctaText || `Explore ${secLabel}`,
      ctaTarget: focusTarget,
      visible: existing.visible ?? true,
    }

    const nextConfig: SiteBuilderConfig = {
      ...config,
      pages: {
        ...config.pages,
        [activePage]: {
          ...config.pages[activePage],
          sections: {
            ...pageSections,
            [secId]: nextSection,
          },
        },
      },
    }

    setConfig(nextConfig)
    setSaving(true)
    try {
      await saveSiteBuilderConfig(nextConfig)
      setPromptStatus({
        message: `Linked [${SITE_BUILDER_PAGES[activePage].label} > ${secLabel}] CTA to focus page ${focusTarget}.`,
        isError: false,
      })
    } catch (err) {
      setPromptStatus({
        message: err instanceof Error ? err.message : 'Unable to create focus page link.',
        isError: true,
      })
    } finally {
      setSaving(false)
    }
  }

  const handleSelectSectionForRetouch = (pageId: SiteBuilderPageId, secId: string, secLabel: string) => {
    setActivePage(pageId)
    setExpandedSection(secId)
    const pageTitle = SITE_BUILDER_PAGES[pageId].label
    setDesignPromptText(`Retouch ${pageTitle} > ${secLabel} (${secId}): `)
    setPromptStatus({
      message: `Targeted ${pageTitle} > ${secLabel} (${secId}). Describe what to fix or refine and click Apply Prompt.`,
      isError: false,
    })
  }

  const handleApplyDesignPrompt = async () => {
    const promptTextForFocus = String(prompt || "").trim()
    const normalizedFocusPrompt = promptTextForFocus.toLowerCase()
    const wantsCreateFocusPage =
      /\b(create|build|generate|make|add|link(?:\s+to)?)\s+(a\s+|the\s+)?focus\s*page\b/.test(
        normalizedFocusPrompt
      ) || /\bassign\s+(a\s+)?\/focus\/\S*\s*(cta|target|link)?\b/.test(normalizedFocusPrompt)

    if (wantsCreateFocusPage) {
      const pageSections = config.pages[activePage]?.sections || {}
      const pageDefs: Array<{ id: string; label?: string }> = Array.isArray(SITE_BUILDER_PAGES[activePage]?.sections) ? SITE_BUILDER_PAGES[activePage].sections : []

      const matchedByPromptId = Object.keys(pageSections).find((id) =>
        normalizedFocusPrompt.includes(id.toLowerCase())
      )
      const matchedByPromptLabel =
        pageDefs.find((d) => {
          const lbl = String(d?.label || "").toLowerCase()
          const heading = String(pageSections[d?.id]?.heading || "").toLowerCase()
          return (lbl && normalizedFocusPrompt.includes(lbl)) || (heading && normalizedFocusPrompt.includes(heading))
        })?.id ||
        Object.keys(pageSections).find((id) => {
          const lbl = String(pageSections[id]?.label || "").toLowerCase()
          const heading = String(pageSections[id]?.heading || "").toLowerCase()
          return (lbl && normalizedFocusPrompt.includes(lbl)) || (heading && normalizedFocusPrompt.includes(heading))
        })

      const fallbackId =
        matchedByPromptId ||
        matchedByPromptLabel ||
        pageDefs[0]?.id ||
        Object.keys(pageSections)[0]

      if (!fallbackId) {
        setPromptStatus({
          message: `No section found on ${SITE_BUILDER_PAGES[activePage].label} to link to a focus page.`,
          isError: true,
        })
        return
      }

      const existing = pageSections[fallbackId] || { visible: true, order: 0 }
      const defMatch = pageDefs.find((d) => d?.id === fallbackId)
      const secLabel = existing.label || defMatch?.label || fallbackId
      const baseSlug =
        String(existing.heading || secLabel || fallbackId)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || "executive-brief"
      const suffix =
        String(fallbackId)
          .replace(/^custom-/, "")
          .slice(-4) || Date.now().toString(36).slice(-4)
      const focusTarget = `/focus/${baseSlug}-${suffix}` as SiteBuilderTarget
      const nextCtaText =
        String(existing.ctaText || "").trim() || `Explore ${secLabel}`

      pushUndoSnapshot(activePage)
      const nextSection: SiteBuilderSectionConfig = {
        ...existing,
        label: existing.label || secLabel,
        heading: existing.heading || secLabel,
        ctaText: nextCtaText,
        ctaTarget: focusTarget,
        visible: existing.visible ?? true,
      }

      const nextConfig: SiteBuilderConfig = {
        ...config,
        pages: {
          ...config.pages,
          [activePage]: {
            ...config.pages[activePage],
            sections: {
              ...pageSections,
              [fallbackId]: nextSection,
            },
          },
        },
      }

      setConfig(nextConfig)
      setSaving(true)
      try {
        await saveSiteBuilderConfig(nextConfig)
        setPromptStatus({
          message: `Linked [${SITE_BUILDER_PAGES[activePage].label} > ${secLabel} (${fallbackId})] CTA "${nextCtaText}" to focus page ${focusTarget}.`,
          isError: false,
        })
      } catch (err) {
        setPromptStatus({
          message: err instanceof Error ? err.message : "Unable to create focus page link.",
          isError: true,
        })
      } finally {
        setSaving(false)
      }
      return
    }


    const normalizedPrompt = String(prompt || '').trim().toLowerCase()
    const wantsUnlinkFocusPage =
      /\b(unlink|remove|detach|clear)\s+(the\s+)?focus\s*page\b/.test(normalizedPrompt) ||
      /\breset\s+(the\s+)?cta\s+(target\s+)?to\s+consultation\b/.test(normalizedPrompt) ||
      /\bset\s+(the\s+)?cta\s+(target\s+)?to\s+consultation\b/.test(normalizedPrompt)

    if (wantsUnlinkFocusPage) {
      const pageSections = config.pages[activePage]?.sections || {}
      const explicitTargetId = Object.keys(pageSections).find((id) =>
        String(pageSections[id]?.ctaTarget || "").startsWith("/focus/")
      )

      if (!explicitTargetId) {
        setPromptStatus({
          message: `No focus-page-linked section found on ${SITE_BUILDER_PAGES[activePage].label} to unlink.`,
          isError: true,
        })
        return
      }

      const targetSection = pageSections[explicitTargetId]
      const targetLabel = targetSection?.label || explicitTargetId
      pushUndoSnapshot(activePage)

      const nextConfig: SiteBuilderConfig = {
        ...config,
        pages: {
          ...config.pages,
          [activePage]: {
            ...config.pages[activePage],
            sections: {
              ...pageSections,
              [explicitTargetId]: {
                ...targetSection,
                ctaTarget: "consultation",
              },
            },
          },
        },
      }

      setConfig(nextConfig)
      setSaving(true)
      try {
        await saveSiteBuilderConfig(nextConfig)
        setPromptStatus({
          message: `Reverted [${SITE_BUILDER_PAGES[activePage].label} > ${targetLabel} (${explicitTargetId})] CTA target to consultation.`,
          isError: false,
        })
      } catch (err) {
        setPromptStatus({
          message: err instanceof Error ? err.message : "Unable to update CTA target.",
          isError: true,
        })
      } finally {
        setSaving(false)
      }
      return
    }


    setPromptStatus(null)
    const trimmed = designPromptText.trim()
    if (!trimmed) {
      setPromptStatus({
        message: 'Could not apply prompt: Please enter a prompt directive before submitting.',
        isError: true,
      })
      return
    }

    const lowerPrompt = trimmed.toLowerCase()
    let resolvedPage: SiteBuilderPageId = activePage

    const explicitTargetMatch = trimmed.match(/^(?:retouch|edit|fix|rectify|update|refine)s+([a-z]+)s*>s*([^(:\n]+)(?:\s*\(([^)]+)\))?\s*:\s*([\s\S]+)$/i)

    for (const pKey of Object.keys(SITE_BUILDER_PAGES) as SiteBuilderPageId[]) {
      const pageName = SITE_BUILDER_PAGES[pKey].label.toLowerCase()
      const matchedExplicitPage = explicitTargetMatch && explicitTargetMatch[1].toLowerCase() === pKey
      if (matchedExplicitPage || new RegExp(`\b${pKey.toLowerCase()}\b`).test(lowerPrompt) || new RegExp(`\b${pageName}\b`).test(lowerPrompt)) {
        resolvedPage = pKey
        break
      }
    }

    pushUndoSnapshot(resolvedPage)
    const existingSections = config.pages[resolvedPage]?.sections || {}
    const pageDefs = SITE_BUILDER_PAGES[resolvedPage].sections

    // Check if the prompt targets an existing section to retouch/rectify rather than creating a new one
    let matchedExistingId: string | null = null
    let matchedExistingLabel: string | null = null

    if (explicitTargetMatch) {
      const hintId = (explicitTargetMatch[3] || '').trim()
      const hintLabel = (explicitTargetMatch[2] || '').trim().toLowerCase()
      if (hintId && existingSections[hintId]) {
        matchedExistingId = hintId
      } else {
        for (const [secId, secCfg] of Object.entries(existingSections)) {
          const lbl = (secCfg?.label || pageDefs.find((d) => d.id === secId)?.label || secId).toLowerCase()
          if (hintLabel && (lbl.includes(hintLabel) || hintLabel.includes(lbl) || secId.toLowerCase().includes(hintLabel))) {
            matchedExistingId = secId
            break
          }
        }
      }
    }

    const isRetouchIntent = /\b(retouch|rectify|fix|correct|adjust|tweak|change|update|modify|replace)\b/i.test(trimmed) &&
      !/\b(add a (new )?section|create (a )?(new )?section|new section)\b/i.test(trimmed)

    if (!matchedExistingId && isRetouchIntent) {
      for (const [secId, secCfg] of Object.entries(existingSections)) {
        const lbl = (secCfg?.label || pageDefs.find((d) => d.id === secId)?.label || secId).toLowerCase()
        if (lbl.length > 2 && lowerPrompt.includes(lbl)) {
          matchedExistingId = secId
          break
        }
      }
    }

    const maxOrder = Object.values(existingSections).reduce(
      (max, sec) => Math.max(max, typeof sec?.order === 'number' ? sec.order : 0),
      -1,
    )

    const prefixMatch = trimmed.match(/^(?:name|section)\s*:\s*([^\n|]+?)(?:\s+-\s+|\s*\n|$)/i)
    const cleanWords = trimmed
      .replace(/[^a-zA-Z0-9\s-]/g, ' ')
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 4)
    const fallbackName =
      cleanWords.length > 0
        ? cleanWords.map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ')
        : 'Custom Section'
    const inferredName = prefixMatch ? prefixMatch[1].trim() || fallbackName : fallbackName
    const slugBase = inferredName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'section'

    const isEditingExisting = Boolean(matchedExistingId)
    const resolvedSection = matchedExistingId || `custom-${slugBase}-${Date.now().toString(36)}`
    const existingCfg = existingSections[resolvedSection]
    matchedExistingLabel =
      existingCfg?.label ||
      pageDefs.find((d) => d.id === resolvedSection)?.label ||
      resolvedSection

    const sectionLabel = isEditingExisting ? matchedExistingLabel : inferredName
    const pageLabel = SITE_BUILDER_PAGES[resolvedPage].label
    const focusSlug = isEditingExisting
      ? (existingCfg?.ctaTarget?.startsWith('/focus/')
          ? existingCfg.ctaTarget.replace(/^\/focus\//, '')
          : `${slugBase}-${resolvedSection.slice(-4)}`)
      : `${slugBase}-${Date.now().toString(36).slice(-4)}`
    const linkedFocusPath = `/focus/${focusSlug}` as SiteBuilderTarget

    const currentSection = existingSections[resolvedSection] || {
      visible: true,
      order: maxOrder + 1,
    }

    const updates: Partial<SiteBuilderSectionConfig> = {}
    const changeLogs: string[] = []

    const normalizeFocusLayoutPreset = (raw: string): 'executive-brief' | 'deliverables-grid' | 'split-dossier' | null => {
      const cleaned = raw.trim().toLowerCase().replace(/[_\s]+/g, '-')
      if (cleaned.includes('split') || cleaned.includes('dossier')) return 'split-dossier'
      if (cleaned.includes('deliverables') || cleaned.includes('grid') || cleaned.includes('cards') || cleaned.includes('2-col') || cleaned.includes('two-col')) return 'deliverables-grid'
      if (cleaned.includes('executive') || cleaned.includes('brief') || cleaned.includes('list') || cleaned.includes('vertical')) return 'executive-brief'
      return null
    }

    const parseDeliverablesList = (raw: string): string[] =>
      raw
        .split(/\r?\n|\s*\|\s*|\s*;\s*/)
        .map((item) => item.replace(/^(?:[-*•]+|\d+[.)])\s*/, '').trim())
        .filter(Boolean)


    const workingPrompt = explicitTargetMatch ? explicitTargetMatch[4].trim() : trimmed

    // 1. JSON structure
    let parsedJson = false
    if (workingPrompt.startsWith('{') && workingPrompt.endsWith('}')) {
      try {
        const parsed = JSON.parse(workingPrompt)
        if (typeof parsed === 'object' && parsed !== null) {
          parsedJson = true
          if (typeof parsed.heading === 'string') {
            updates.heading = parsed.heading.trim()
            changeLogs.push(`Heading updated to "${updates.heading}"`)
          }
          if (typeof parsed.subheading === 'string') {
            updates.subheading = parsed.subheading.trim()
            changeLogs.push(`Subheading updated to "${updates.subheading}"`)
          }
          if (typeof parsed.eyebrow === 'string') {
            updates.eyebrow = parsed.eyebrow.trim()
            changeLogs.push(`Eyebrow updated to "${updates.eyebrow}"`)
          }
          if (typeof parsed.body === 'string') {
            updates.body = parsed.body.trim()
            changeLogs.push('Body copy updated')
          }
          if (typeof parsed.ctaText === 'string') {
            updates.ctaText = parsed.ctaText.trim()
            changeLogs.push(`CTA label updated to "${updates.ctaText}"`)
          }
          if (typeof parsed.ctaTarget === 'string' && isAllowedTarget(parsed.ctaTarget)) {
            updates.ctaTarget = parsed.ctaTarget
            changeLogs.push(`CTA target link set to "${updates.ctaTarget}"`)
          }
          if (typeof parsed.visible === 'boolean') {
            updates.visible = parsed.visible
            changeLogs.push(`Visibility set to ${updates.visible ? 'Visible' : 'Hidden'}`)
          }
          if (typeof parsed.styleOverride === 'string') {
            updates.styleOverride = parsed.styleOverride.trim()
            changeLogs.push('Custom style overrides applied')
          }
          if (typeof parsed.markup === 'string') {
            updates.markup = parsed.markup.trim()
            changeLogs.push('Custom HTML markup applied')
          }
          if (typeof parsed.focusLayout === 'string') {
            const preset = normalizeFocusLayoutPreset(parsed.focusLayout)
            if (preset) {
              updates.focusLayout = preset
              changeLogs.push(`Focus layout set to "${preset}"`)
            }
          }
          if (Array.isArray(parsed.focusDeliverables)) {
            const items = parsed.focusDeliverables.map((x: unknown) => String(x || '').trim()).filter(Boolean)
            updates.focusDeliverables = items
            changeLogs.push(`Focus deliverables set (${items.length} item${items.length === 1 ? '' : 's'})`)
          } else if (typeof parsed.focusDeliverables === 'string') {
            const items = parseDeliverablesList(parsed.focusDeliverables)
            updates.focusDeliverables = items
            changeLogs.push(`Focus deliverables set (${items.length} item${items.length === 1 ? '' : 's'})`)
          }
        }
      } catch {
        // Fall back to directive/natural language parsing
      }
    }

    // 2. Key-value directives
    if (!parsedJson && changeLogs.length === 0) {
      for (const rawLine of workingPrompt.split('\n')) {
        const line = rawLine.trim()
        if (!line) continue
        const headingMatch = line.match(/^(?:heading|title|headline)\s*:\s*(.+)$/i)
        if (headingMatch) {
          updates.heading = headingMatch[1].trim()
          changeLogs.push(`Heading set to "${updates.heading}"`)
          continue
        }
        const subheadingMatch = line.match(/^(?:subheading|subtitle|subheadline)\s*:\s*(.+)$/i)
        if (subheadingMatch) {
          updates.subheading = subheadingMatch[1].trim()
          changeLogs.push(`Subheading set to "${updates.subheading}"`)
          continue
        }
        const eyebrowMatch = line.match(/^(?:eyebrow|tag|badge)\s*:\s*(.+)$/i)
        if (eyebrowMatch) {
          updates.eyebrow = eyebrowMatch[1].trim()
          changeLogs.push(`Eyebrow set to "${updates.eyebrow}"`)
          continue
        }
        const bodyMatch = line.match(/^(?:body|copy|description|content)\s*:\s*(.+)$/i)
        if (bodyMatch) {
          updates.body = bodyMatch[1].trim()
          changeLogs.push('Body copy updated')
          continue
        }
        const ctaMatch = line.match(/^(?:cta(?:\s*text)?|button(?:\s*text)?)\s*:\s*(.+)$/i)
        if (ctaMatch) {
          updates.ctaText = ctaMatch[1].trim()
          changeLogs.push(`CTA label set to "${updates.ctaText}"`)
          continue
        }
        const targetMatch = line.match(/^(?:cta\s*target|cta\s*link|target|link)\s*:\s*(.+)$/i)
        if (targetMatch) {
          const rawTarget = targetMatch[1].trim()
          if (isAllowedTarget(rawTarget)) {
            updates.ctaTarget = rawTarget
            changeLogs.push(`CTA link set to "${updates.ctaTarget}"`)
          }
          continue
        }
        const styleMatch = line.match(/^(?:style|theme|accent|class|styleoverride)\s*:\s*(.+)$/i)
        if (styleMatch) {
          updates.styleOverride = styleMatch[1].trim()
          changeLogs.push('Style override updated')
          continue
        }
        const focusLayoutMatch = line.match(/^(?:focus\s*layout|focus\s*template|page\s*layout|layout)\s*:\s*(.+)$/i)
        if (focusLayoutMatch) {
          const preset = normalizeFocusLayoutPreset(focusLayoutMatch[1])
          if (preset) {
            updates.focusLayout = preset
            changeLogs.push(`Focus layout set to "${preset}"`)
          }
          continue
        }
        const deliverablesMatch = line.match(/^(?:focus\s*(?:bullets?|deliverables?|items?)|deliverables?|bullets?)\s*:\s*(.+)$/i)
        if (deliverablesMatch) {
          const items = parseDeliverablesList(deliverablesMatch[1])
          updates.focusDeliverables = items
          changeLogs.push(`Focus deliverables set (${items.length} item${items.length === 1 ? '' : 's'})`)
        }
      }
    }

    // 3. Natural language styling & copy extraction
    if (!parsedJson && changeLogs.length === 0) {
      const lowerWork = workingPrompt.toLowerCase()
      const wrapperClasses: string[] = []
      const styleNotes: string[] = []

      if (/\b(hide|hidden|conceal)\b/.test(lowerWork)) {
        updates.visible = false
        changeLogs.push('Visibility changed to Hidden')
      } else if (/\b(show|visible|reveal|display)\b/.test(lowerWork)) {
        updates.visible = true
        changeLogs.push('Visibility changed to Visible')
      }

      if (/\b(dark|navy|obsidian|night|ink|charcoal|midnight)\b/.test(lowerWork)) {
        wrapperClasses.push('bg-ink text-white')
        styleNotes.push('dark executive surface')
      } else if (/\b(alabaster|ivory|cream|warm|sand|stone)\b/.test(lowerWork)) {
        wrapperClasses.push('bg-alabaster/80 text-ink')
        styleNotes.push('warm alabaster surface')
      } else if (/\b(emerald|forest|green)\b/.test(lowerWork)) {
        wrapperClasses.push('bg-emerald-950 text-white')
        styleNotes.push('deep emerald executive surface')
      } else if (/\b(white|light|clean|bright)\b/.test(lowerWork)) {
        wrapperClasses.push('bg-white text-ink')
        styleNotes.push('crisp white surface')
      }

      if (/\b(gold|amber|brass|bronze)\b/.test(lowerWork)) {
        wrapperClasses.push('rounded-3xl border-2 border-amber-600/45 shadow-md')
        styleNotes.push('gold boardroom border')
      } else if (/\b(border|outlined|frame|card|box)\b/.test(lowerWork)) {
        wrapperClasses.push('rounded-3xl border border-hairline shadow-sm')
        styleNotes.push('framed card border')
      }

      if (wrapperClasses.length > 0) {
        updates.styleOverride = wrapperClasses.join(' ')
        changeLogs.push(`Styled (${styleNotes.join(', ')})`)
      }

      const headingNLP = workingPrompt.match(/(?:change|set|update|make|retouch|fix)\s+(?:the\s+)?(?:heading|headline|title)\s+(?:to|as)\s+["']?([^"'\n.]+)["']?/i)
      if (headingNLP) {
        updates.heading = headingNLP[1].trim()
        changeLogs.push(`Heading updated to "${updates.heading}"`)
      }

      const bodyNLP = workingPrompt.match(/(?:change|set|update|make|retouch|fix)\s+(?:the\s+)?(?:body|copy|description|text)\s+(?:to|as)\s+["']?([^"'\n]+)["']?/i)
      if (bodyNLP) {
        updates.body = bodyNLP[1].trim()
        changeLogs.push('Body copy updated')
      }

      const ctaNLP = workingPrompt.match(/(?:change|set|update|make|retouch|fix)\s+(?:the\s+)?(?:cta|button)\s+(?:text\s+|label\s+)?(?:to|as)\s+["']?([^"'\n.]+)["']?/i)
      if (ctaNLP) {
        updates.ctaText = ctaNLP[1].trim()
        changeLogs.push(`CTA label updated to "${updates.ctaText}"`)
      }

      const focusLayoutNLP = workingPrompt.match(/(?:switch|change|set|update|use|make)\s+(?:the\s+)?(?:focus(?:\s+page)?\s+)?(?:layout|template|preset)(?:\s+(?:to|as|into))?\s+["']?([a-z0-9\s_-]+)["']?/i)
      if (focusLayoutNLP) {
        const preset = normalizeFocusLayoutPreset(focusLayoutNLP[1])
        if (preset) {
          updates.focusLayout = preset
          changeLogs.push(`Focus layout set to "${preset}"`)
        }
      }

      const focusBulletsNLP = workingPrompt.match(/(?:add|set|update|replace|with)\s+(?:focus(?:\s+page)?\s+)?(?:bullets?|deliverables?|points?)\s*(?::|to|as)?\s+([\s\S]+?)(?=\n\s*(?:heading|title|subheading|eyebrow|body|cta|button|layout|template|style)\s*:|$)/i)
      if (focusBulletsNLP && !/^(?:a|the|this|my)\s+(?:focus\s+page|section)\b/i.test(focusBulletsNLP[1].trim())) {
        const rawList = focusBulletsNLP[1].trim()
        const splitItems = rawList.includes('\n') || rawList.includes('|') || rawList.includes(';')
          ? parseDeliverablesList(rawList)
          : rawList.split(/,\s+(?=[A-Z0-9])/g).map((s) => s.trim()).filter(Boolean)
        if (splitItems.length > 0) {
          const existing = Array.isArray(currentSection.focusDeliverables) ? currentSection.focusDeliverables : []
          const shouldAppend = /^add\b/i.test(focusBulletsNLP[0].trim()) && existing.length > 0
          const merged = shouldAppend ? [...existing, ...splitItems] : splitItems
          updates.focusDeliverables = merged
          changeLogs.push(`Focus deliverables ${shouldAppend ? 'appended' : 'set'} (${merged.length} item${merged.length === 1 ? '' : 's'})`)
        }
      }
    }

    // 4. Free-form creation or full retouch when creating a new section or no specific field matched
    if (changeLogs.length === 0 || (!isEditingExisting && !updates.heading && !updates.markup)) {
      const quotedMatches = Array.from(workingPrompt.matchAll(/["']([^"'\n]{2,120})["']/g)).map((m) => m[1].trim())
      const words = workingPrompt.replace(/["']/g, '').split(/\s+/).filter(Boolean)
      const derivedTitle =
        quotedMatches[0] ||
        (words.length > 0 ? words.slice(0, Math.min(7, words.length)).join(' ') : `${sectionLabel} Brief`)

      if (!updates.heading) {
        updates.heading = isEditingExisting
          ? derivedTitle.charAt(0).toUpperCase() + derivedTitle.slice(1)
          : derivedTitle.charAt(0).toUpperCase() + derivedTitle.slice(1)
      }
      if (!updates.eyebrow && !currentSection.eyebrow) {
        updates.eyebrow = isEditingExisting ? `${pageLabel} Focus` : 'Executive Mandate Focus'
      }
      if (!updates.subheading && !currentSection.subheading) {
        updates.subheading = `Dedicated positioning and action brief for ${sectionLabel.toLowerCase()}.`
      }
      if (!updates.body) {
        updates.body =
          quotedMatches[1] ||
          workingPrompt ||
          `Strategic executive guidance and tailored next steps for ${sectionLabel}.`.replace(/\.\.+$/, '.')
      }
      if (!updates.ctaText && !currentSection.ctaText) {
        updates.ctaText = `Explore ${sectionLabel}`
      }
      if (!updates.ctaTarget) {
        updates.ctaTarget = currentSection.ctaTarget || linkedFocusPath
      }
      changeLogs.push(
        isEditingExisting
          ? `Retouched "${sectionLabel}" and linked CTA to ${updates.ctaTarget}`
          : `Created "${sectionLabel}" with focus page ${updates.ctaTarget}`,
      )
    } else if (!isEditingExisting) {
      if (!updates.heading) updates.heading = sectionLabel
      if (!updates.ctaText) updates.ctaText = `Explore ${sectionLabel}`
      if (!updates.ctaTarget) updates.ctaTarget = linkedFocusPath
    } else if (!updates.ctaTarget && currentSection.ctaTarget) {
      updates.ctaTarget = currentSection.ctaTarget
    }

    const updatedSection: SiteBuilderSectionConfig = {
      ...currentSection,
      ...updates,
      visible: updates.visible ?? currentSection.visible ?? true,
      order: typeof currentSection.order === 'number' ? currentSection.order : maxOrder + 1,
      label: sectionLabel,
    }

    const nextConfig: SiteBuilderConfig = {
      ...config,
      pages: {
        ...config.pages,
        [resolvedPage]: {
          ...config.pages[resolvedPage],
          sections: {
            ...config.pages[resolvedPage].sections,
            [resolvedSection]: updatedSection,
          },
        },
      },
    }

    setConfig(nextConfig)
    setSaving(true)
    try {
      await saveSiteBuilderConfig(nextConfig)
      const actionVerb = isEditingExisting ? 'Retouched' : 'Created'
      setPromptStatus({
        message: `${actionVerb} [${pageLabel} > ${sectionLabel} (${resolvedSection})] -> CTA: ${updatedSection.ctaText || 'None'} (${updatedSection.ctaTarget || 'consultation'}). ${changeLogs.join(' · ')}.`,
        isError: false,
      })
    } catch (err) {
      setPromptStatus({
        message: err instanceof Error ? `Failed to save prompt changes: ${err.message}` : 'Failed to save prompt changes.',
        isError: true,
      })
    } finally {
      setSaving(false)
    }
  }

  const handleApplyMarkup = async (sectionId: string) => {
    const key = `${activePage}:${sectionId}`
    const rawMarkup = markupInput[key] ?? ''
    const cleaned = rawMarkup.trim()
    const nextConfig = updateSection(sectionId, { markup: cleaned })
    setMarkupAppliedStatus((prev) => ({ ...prev, [sectionId]: true }))
    try {
      await saveSiteBuilderConfig(nextConfig)
    } catch {
      // Ignored here as user can also click global Publish
    }
    setTimeout(() => {
      setMarkupAppliedStatus((prev) => ({ ...prev, [sectionId]: false }))
    }, 2500)
  }

  const moveSection = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1
    if (targetIndex < 0 || targetIndex >= sortedDefinitions.length) return
    const newSorted = [...sortedDefinitions]
    const temp = newSorted[index]
    newSorted[index] = newSorted[targetIndex]
    newSorted[targetIndex] = temp

    const page = config.pages[activePage]
    const updatedSections = { ...page.sections }
    newSorted.forEach((def, newIndex) => {
      const current = updatedSections[def.id] || { visible: true, order: newIndex }
      updatedSections[def.id] = { ...current, order: newIndex }
    })
    const nextConfig: SiteBuilderConfig = {
      ...config,
      pages: {
        ...config.pages,
        [activePage]: {
          ...page,
          sections: updatedSections,
        },
      },
    }
    setConfig(nextConfig)
  }

  if (loading) return <div className="p-8 text-center text-sm text-charcoal/65">Loading site builder...</div>

  return (
    <div className="space-y-8">
      {/* Top Command Bar & Global Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-hairline bg-white p-6 shadow-sm">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-charcoal/55">
            <Layers size={14} /> Page Architecture &amp; Layout
          </div>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-ink">Executive Site Builder</h2>
          <p className="mt-1 text-sm text-charcoal/70">
            Configure section visibility, sequence, headlines, design prompts, and custom HTML/CSS markup across public pages.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSaveAsDefault()}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50/70 px-4 py-2.5 text-xs font-medium text-emerald-900 hover:bg-emerald-100"
          >
            <Sparkles size={14} /> Save as Default
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-4 py-2.5 text-xs font-medium text-charcoal hover:border-ink"
          >
            <RotateCcw size={14} /> Reset Defaults
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSave()}
            className="btn-primary inline-flex items-center gap-2 text-xs"
          >
            <Save size={14} />
            <span>{saving ? 'Publishing...' : 'Publish Site Builder Changes'}</span>
          </button>
        </div>
      </div>

      {message && (
        <div role="status" className="rounded-xl border border-hairline bg-white p-4 text-sm font-medium text-ink shadow-sm">
          {message}
        </div>
      )}

      {/* AI Design Prompt Studio Box */}
      <div className="rounded-2xl border border-hairline bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-charcoal/55">
          <Sparkles size={14} className="text-emerald-verify" /> Executive AI Design Prompt Studio
        </div>
        <h3 className="font-serif text-xl font-semibold text-ink">Design Prompt Builder</h3>
        <p className="text-xs text-charcoal/70">
          Type any words describing the section, styling, metrics, or layout you want to build. Target page and section are inferred automatically (defaulting to {SITE_BUILDER_PAGES[activePage].label}).
        </p>

        {/* Focus Layout & Deliverable Chips */}
        <div className="space-y-2 rounded-xl border border-hairline bg-alabaster/60 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/60">
              Quick Focus Page Chips (Click to insert directive)
            </span>
            {designPromptText.trim() && (
              <button
                type="button"
                onClick={() => setDesignPromptText('')}
                className="text-[11px] font-medium text-charcoal/65 underline hover:text-ink"
              >
                Clear prompt
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              {
                label: 'Layout: Executive Brief',
                prompt: 'focus layout: executive-brief',
              },
              {
                label: 'Layout: Deliverables Grid',
                prompt: 'focus layout: deliverables-grid',
              },
              {
                label: 'Layout: Split Dossier',
                prompt: 'focus layout: split-dossier',
              },
              {
                label: 'Bullets: Board & C-Suite Mandate',
                prompt:
                  'focus bullets: Boardroom positioning & governance narrative | Total compensation & equity benchmarking | First-90-day executive transition roadmap',
              },
              {
                label: 'Bullets: Turnaround & Growth Scope',
                prompt:
                  'focus bullets: P&L diagnostic & margin acceleration levers | Operating cadence & leadership alignment | Investor & stakeholder alignment brief',
              },
            ].map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() =>
                  setDesignPromptText((prev) =>
                    prev.trim() ? `${prev.trim()}\n${chip.prompt}` : chip.prompt
                  )
                }
                className="rounded-full border border-hairline bg-white px-3 py-1 text-xs font-medium text-ink transition hover:border-emerald-700 hover:bg-emerald-50/70"
              >
                + {chip.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
            Design Prompt / Layout Directive
          </label>
          <textarea
            rows={3}
            value={designPromptText}
            onChange={(e) => setDesignPromptText(e.target.value)}
            placeholder="e.g. Heading: Command Global Board Mandates&#10;CTA: Request Strategic Audit&#10;Style: dark theme"
            className={`mt-1.5 ${inputStyle}`}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleApplyDesignPrompt()}
            className="btn-primary inline-flex items-center gap-2 text-xs disabled:opacity-50"
          >
            <Wand2 size={14} /> {saving ? 'Applying...' : 'Apply Design Prompt'}
          </button>
          {promptStatus && (
            <p
              role="status"
              className={`text-xs font-medium ${promptStatus.isError ? 'text-red-600' : 'text-emerald-verify'}`}
            >
              {promptStatus.message}
            </p>
          )}
        </div>

        {/* Interactive Copilot Live Layout & Deliverables Preview */}
        {(() => {
          const rawPrompt = designPromptText.trim()
          if (!rawPrompt) return null
          const layoutMatch = rawPrompt.match(/(?:focus\s*(?:page\s*)?(?:layout|template|preset)|layout)\s*(?::|to|as|into)?\s*([a-z0-9\s_-]+)/i)
          const rawLayout = (layoutMatch?.[1] || '').toLowerCase()
          const previewLayout = rawLayout.includes('split') || rawLayout.includes('dossier')
            ? 'split-dossier'
            : rawLayout.includes('grid') || rawLayout.includes('card') || rawLayout.includes('deliverables')
            ? 'deliverables-grid'
            : 'executive-brief'
          const bulletsMatch = rawPrompt.match(/(?:focus\s*(?:page\s*)?(?:bullets?|deliverables?|items?)|deliverables?|bullets?)\s*(?::|to|as)?\s*([\s\S]+?)(?=\n\s*(?:heading|title|subheading|eyebrow|body|cta|button|layout|template|style)\s*:|$)/i)
          const previewBullets = bulletsMatch
            ? bulletsMatch[1]
                .split(/\r?\n|\s*\|\s*|\s*;\s*/)
                .map((s) => s.replace(/^(?:[-*•]+|\d+[.)])\s*/, '').trim())
                .filter(Boolean)
            : []

          if (!layoutMatch && previewBullets.length === 0) return null

          return (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/35 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-900">
                  Live Copilot Preview · Layout: <code className="rounded bg-white px-1.5 py-0.5 text-ink">{previewLayout}</code>
                </span>
                <span className="text-[11px] text-charcoal/65">
                  {previewBullets.length} parsed bullet{previewBullets.length === 1 ? '' : 's'}
                </span>
              </div>
              {previewBullets.length > 0 && (
                <div className={previewLayout === 'deliverables-grid' ? 'grid gap-2 sm:grid-cols-2' : 'space-y-1.5'}>
                  {previewBullets.map((b, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 rounded-lg border border-hairline bg-white px-3 py-2 text-xs text-ink"
                    >
                      <span className="font-semibold text-emerald-800">0{i + 1}.</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })()}
      </div>

      {/* Page Selector Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-hairline pb-4">
        {(Object.keys(SITE_BUILDER_PAGES) as SiteBuilderPageId[]).map((pageKey) => (
          <button
            key={pageKey}
            type="button"
            onClick={() => {
              setActivePage(pageKey)
              setExpandedSection(null)
            }}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${
              activePage === pageKey
                ? 'bg-ink text-white shadow-sm'
                : 'border border-hairline bg-white text-charcoal/75 hover:border-ink hover:text-ink'
            }`}
          >
            {SITE_BUILDER_PAGES[pageKey].label}
          </button>
        ))}
      </div>

      {/* Sections List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl font-semibold text-ink">
            {SITE_BUILDER_PAGES[activePage].label} Page Sections ({sortedDefinitions.length})
          </h3>
          <div className="flex items-center gap-3">
            <p className="text-xs text-charcoal/60">
              Use arrows to reorder, eye icon to toggle visibility, or edit to customize copy and custom code.
            </p>
            {(sectionHistory[activePage]?.length || 0) > 0 && (
              <button
                type="button"
                onClick={handleUndoLastChange}
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-3 py-1.5 text-xs font-medium text-ink hover:border-ink"
              >
                <Undo2 size={13} /> Undo
              </button>
            )}
          </div>
        </div>

        {sortedDefinitions.map((def, index) => {
          const sectionData = pageConfig.sections[def.id] || { visible: true, order: index }
          const isVisible = sectionData.visible !== false
          const isExpanded = expandedSection === def.id
          const markupKey = `${activePage}:${def.id}`
          const isApplied = markupAppliedStatus[def.id]

          return (
            <div
              key={def.id}
              className={`rounded-2xl border bg-white p-5 transition shadow-sm ${
                isVisible ? 'border-hairline' : 'border-dashed border-hairline/60 bg-alabaster/40 opacity-75'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex flex-col gap-0.5">
                    <button
                      type="button"
                      aria-label="Move section up"
                      disabled={index === 0}
                      onClick={() => void moveSection(index, 'up')}
                      className="rounded p-1 text-charcoal/50 hover:bg-alabaster hover:text-ink disabled:opacity-30"
                    >
                      <ArrowUp size={13} />
                    </button>
                    <button
                      type="button"
                      aria-label="Move section down"
                      disabled={index === sortedDefinitions.length - 1}
                      onClick={() => void moveSection(index, 'down')}
                      className="rounded p-1 text-charcoal/50 hover:bg-alabaster hover:text-ink disabled:opacity-30"
                    >
                      <ArrowDown size={13} />
                    </button>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-base font-semibold text-ink">{def.label}</span>
                      <span className="rounded-md border border-hairline bg-alabaster px-2 py-0.5 text-[10px] font-medium text-charcoal/60">
                        ID: {def.id}
                      </span>
                      {sectionData.styleOverride && (
                        <span className="rounded-md bg-amber-600/10 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                          Styled
                        </span>
                      )}
                      {sectionData.markup?.trim() && (
                        <span className="rounded-md bg-emerald-verify/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-verify">
                          Custom HTML Active
                        </span>
                      )}
                    </div>
                    {sectionData.heading && (
                      <p className="mt-0.5 text-xs text-charcoal/70 line-clamp-1">{sectionData.heading}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateSection(def.id, { visible: !isVisible })}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                      isVisible
                        ? 'border-emerald-verify/40 bg-emerald-verify/10 text-emerald-verify'
                        : 'border-hairline bg-alabaster text-charcoal/60'
                    }`}
                  >
                    {isVisible ? <Eye size={13} /> : <EyeOff size={13} />}
                    <span>{isVisible ? 'Visible' : 'Hidden'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectSectionForRetouch(activePage, def.id, def.label)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-alabaster px-3 py-1.5 text-xs font-medium text-ink hover:border-ink"
                  >
                    <Sparkles size={13} /> Retouch
                  </button>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => void handleCreateFocusPageForSection(def.id, def.label)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-3 py-1.5 text-xs font-medium text-ink hover:border-ink"
                  >
                    <span>Create Focus Page</span>
                  </button>
                  {!sectionData?.ctaTarget?.startsWith('/focus/') && (
                    <button
                      type="button"
                      onClick={() => {
                        const slugPart = (sectionData.label || def.label || def.id)
                          .toLowerCase()
                          .replace(/[^a-z0-9]+/g, '-')
                          .replace(/^-|-$/g, '') || 'executive-brief'
                        updateSection(def.id, { ctaTarget: `/focus/${slugPart}` as any })
                      }}
                      className="inline-flex items-center gap-1 rounded-full border border-hairline bg-white px-3 py-1 text-[11px] font-medium text-charcoal/80 hover:border-ink hover:text-ink"
                    >
                      Link /focus/{(sectionData.label || def.label || def.id).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'executive-brief'}
                    </button>
                  )}
                  {sectionData?.ctaTarget?.startsWith('/focus/') && (
                    <a
                      href={sectionData?.ctaTarget}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-900 hover:bg-emerald-100"
                    >
                      Preview Focus Page
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => handlePolishSection(def.id, def.label)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-3.5 py-1.5 text-xs font-medium text-ink hover:border-ink"
                  >
                    <Sparkles size={13} className="text-emerald-verify" />
                    <span>Polish</span>
                  </button>
                  {!staticIds.has(def.id) && (
                    <button
                      type="button"
                      onClick={() => handleDeleteCustomSection(def.id)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50/60 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100"
                    >
                      <Trash2 size={13} />
                      <span>Delete</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setExpandedSection(isExpanded ? null : def.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-3.5 py-1.5 text-xs font-medium text-charcoal hover:border-ink"
                  >
                    <Sliders size={13} />
                    <span>{isExpanded ? 'Close Editor' : 'Edit Section'}</span>
                    {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="mt-6 border-t border-hairline pt-6 space-y-6">
                  {def.copyEditable && (
                    <div className="space-y-4 rounded-xl border border-hairline bg-alabaster/30 p-4">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal/70">
                        Standard Copy &amp; CTAs
                      </h4>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
                            Eyebrow Tag
                          </label>
                          <input
                            type="text"
                            value={sectionData.eyebrow ?? ''}
                            onChange={(e) => updateSection(def.id, { eyebrow: e.target.value })}
                            placeholder="Optional eyebrow text"
                            className={`mt-1.5 ${inputStyle}`}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
                            CTA Button Text
                          </label>
                          <input
                            type="text"
                            value={sectionData.ctaText ?? ''}
                            onChange={(e) => updateSection(def.id, { ctaText: e.target.value })}
                            placeholder="Button label"
                            className={`mt-1.5 ${inputStyle}`}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
                          Main Heading
                        </label>
                        <input
                          type="text"
                          value={sectionData.heading ?? ''}
                          onChange={(e) => updateSection(def.id, { heading: e.target.value })}
                          placeholder="Section heading"
                          className={`mt-1.5 ${inputStyle}`}
                        />
                      </div>
                      {sectionData.subheading !== undefined && (
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
                            Subheading
                          </label>
                          <input
                            type="text"
                            value={sectionData.subheading ?? ''}
                            onChange={(e) => updateSection(def.id, { subheading: e.target.value })}
                            placeholder="Section subheading"
                            className={`mt-1.5 ${inputStyle}`}
                          />
                        </div>
                      )}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
                          Body Copy
                        </label>
                        <textarea
                          rows={3}
                          value={sectionData.body ?? ''}
                          onChange={(e) => updateSection(def.id, { body: e.target.value })}
                          placeholder="Descriptive body copy"
                          className={`mt-1.5 ${inputStyle}`}
                        />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
                            CTA Action Target
                          </label>
                          <select
                            value={sectionData.ctaTarget ?? 'consultation'}
                            onChange={(e) => updateSection(def.id, { ctaTarget: e.target.value as any })}
                            className={`mt-1.5 ${inputStyle}`}
                          >
                            <option value="consultation">Consultation Modal</option>
                            <option value="/book">Booking Page (/book)</option>
                            <option value="/services">Services Page (/services)</option>
                            <option value="/transformations">Transformations Page (/transformations)</option>
                            <option value="/insights">Insights Page (/insights)</option>
                            <option value="/about">About Page (/about)</option>
                            <option value="/">Home Page (/)</option>
                            {sectionData.ctaTarget?.startsWith('/focus/') && (
                              <option value={sectionData.ctaTarget}>Focus Page ({sectionData.ctaTarget})</option>
                            )}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
                            CTA Intent / Context
                          </label>
                          <input
                            type="text"
                            value={sectionData.ctaIntent ?? ''}
                            onChange={(e) => updateSection(def.id, { ctaIntent: e.target.value })}
                            placeholder="Intent for intake consultation"
                            className={`mt-1.5 ${inputStyle}`}
                          />
                        </div>
                      </div>
                      {sectionData.ctaTarget?.startsWith('/focus/') && (
                        <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-900">
                              Focus Page Template & Deliverables ({sectionData.ctaTarget})
                            </span>
                          </div>
                          <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
                                Focus Page Layout Preset
                              </label>
                              <select
                                value={sectionData.focusLayout ?? 'executive-brief'}
                                onChange={(e) =>
                                  updateSection(def.id, {
                                    focusLayout: e.target.value as 'executive-brief' | 'deliverables-grid' | 'split-dossier',
                                  })
                                }
                                className={`mt-1.5 ${inputStyle}`}
                              >
                                <option value="executive-brief">Executive Brief (Vertical List)</option>
                                <option value="deliverables-grid">Deliverables Grid (2-Column Cards)</option>
                                <option value="split-dossier">Split Dossier (Hero + Side Deliverables)</option>
                              </select>
                            </div>
                            {/* Focus Bullet Order & Reset Controls */}
                            <div className="space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
                                  Focus Page Bullet Points (1 per line)
                                </label>
                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateSection(def.id, {
                                        focusDeliverables: [
                                          'Board-ready executive narrative',
                                          'Compensation & equity benchmarking',
                                          '90-day leadership onboarding roadmap',
                                        ],
                                      })
                                    }
                                    className="rounded border border-hairline bg-white px-2 py-0.5 text-[11px] font-medium text-charcoal/80 hover:border-ink hover:text-ink"
                                  >
                                    Reset Defaults
                                  </button>
                                  <button
                                    type="button"
                                    disabled={(sectionData.focusDeliverables ?? []).length === 0}
                                    onClick={() => updateSection(def.id, { focusDeliverables: [] })}
                                    className="rounded border border-hairline bg-white px-2 py-0.5 text-[11px] font-medium text-charcoal/70 hover:border-red-300 hover:text-red-700 disabled:opacity-40"
                                  >
                                    Clear
                                  </button>
                                </div>
                              </div>
                              <textarea
                                rows={3}
                                value={(sectionData.focusDeliverables ?? []).join('\n')}
                                onChange={(e) =>
                                  updateSection(def.id, {
                                    focusDeliverables: e.target.value
                                      .split(/\r?\n/)
                                      .map((line) => line.replace(/^[-*•]\s*/, '')),
                                  })
                                }
                                placeholder={"Board-ready executive narrative\nCompensation & equity benchmarking\n90-day leadership onboarding roadmap"}
                                className={`${inputStyle}`}
                              />
                              {(() => {
                                const draftValue = newBulletDrafts[def.id] ?? ''
                                const cleanedDraft = draftValue.replace(/^[-*•]\s*/, '').trim()
                                const commitBullet = () => {
                                  if (!cleanedDraft) return
                                  const existing = (sectionData.focusDeliverables ?? []).filter(
                                    (b) => b.trim().length > 0,
                                  )
                                  const isDuplicate = existing.some(
                                    (b) => b.trim().toLowerCase() === cleanedDraft.toLowerCase(),
                                  )
                                  if (isDuplicate) {
                                    setNewBulletDrafts((prev) => ({
                                      ...prev,
                                      [def.id]: '',
                                    }))
                                    return
                                  }
                                  updateSection(def.id, {
                                    focusDeliverables: [...existing, cleanedDraft],
                                  })
                                  setNewBulletDrafts((prev) => ({
                                    ...prev,
                                    [def.id]: '',
                                  }))
                                }
                                return (
                                  <div className="flex items-center gap-2 pt-0.5">
                                    <input
                                      type="text"
                                      value={draftValue}
                                      onChange={(e) =>
                                        setNewBulletDrafts((prev) => ({
                                          ...prev,
                                          [def.id]: e.target.value,
                                        }))
                                      }
                                      onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                          e.preventDefault()
                                          commitBullet()
                                        }
                                      }}
                                      placeholder="Add new deliverable bullet..."
                                      aria-label="New deliverable bullet"
                                      className="min-w-0 flex-1 rounded border border-hairline bg-white px-2.5 py-1 text-xs text-ink focus:border-ink focus:outline-none"
                                    />
                                    <button
                                      type="button"
                                      disabled={!cleanedDraft}
                                      onClick={commitBullet}
                                      className="shrink-0 rounded border border-hairline bg-white px-2.5 py-1 text-[11px] font-medium text-ink hover:border-ink hover:bg-alabaster disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                      Add Bullet
                                    </button>
                                  </div>
                                )
                              })()}
                              {(sectionData.focusDeliverables ?? []).filter((b) => b.trim().length > 0).length > 0 && (
                                <div className="space-y-1 pt-1">
                                  {(sectionData.focusDeliverables ?? [])
                                    .map((raw, rawIndex) => ({ raw, rawIndex }))
                                    .filter(({ raw }) => raw.trim().length > 0)
                                    .map(({ raw, rawIndex }, displayIdx, arr) => (
                                      <div
                                        key={rawIndex}
                                        className="flex items-center justify-between gap-2 rounded border border-hairline/80 bg-white px-2.5 py-1 text-xs text-ink"
                                      >
                                        <div className="flex min-w-0 flex-1 items-center gap-1.5">
                                          <strong className="shrink-0 text-charcoal/60">{displayIdx + 1}.</strong>
                                          <input
                                            type="text"
                                            value={raw}
                                            onChange={(e) => {
                                              const next = [...(sectionData.focusDeliverables ?? [])]
                                              next[rawIndex] = e.target.value.replace(/^[-*•]\s*/, '')
                                              updateSection(def.id, { focusDeliverables: next })
                                            }}
                                            aria-label={`Edit deliverable bullet ${displayIdx + 1}`}
                                            className="min-w-0 flex-1 rounded border border-transparent bg-transparent px-1 py-0.5 text-xs text-ink focus:border-hairline focus:bg-alabaster/60 focus:outline-none"
                                          />
                                        </div>
                                        <div className="flex shrink-0 items-center gap-1">
                                          <button
                                            type="button"
                                            disabled={displayIdx === 0}
                                            onClick={() => {
                                              const next = [...(sectionData.focusDeliverables ?? [])]
                                              const prevIdx = arr[displayIdx - 1].rawIndex
                                              ;[next[prevIdx], next[rawIndex]] = [next[rawIndex], next[prevIdx]]
                                              updateSection(def.id, { focusDeliverables: next })
                                            }}
                                            title="Move bullet up"
                                            className="rounded border border-hairline px-1.5 py-0.5 text-[11px] text-charcoal/75 hover:bg-alabaster disabled:opacity-35"
                                          >
                                            ↑
                                          </button>
                                          <button
                                            type="button"
                                            disabled={displayIdx === arr.length - 1}
                                            onClick={() => {
                                              const next = [...(sectionData.focusDeliverables ?? [])]
                                              const nextIdx = arr[displayIdx + 1].rawIndex
                                              ;[next[rawIndex], next[nextIdx]] = [next[nextIdx], next[rawIndex]]
                                              updateSection(def.id, { focusDeliverables: next })
                                            }}
                                            title="Move bullet down"
                                            className="rounded border border-hairline px-1.5 py-0.5 text-[11px] text-charcoal/75 hover:bg-alabaster disabled:opacity-35"
                                          >
                                            ↓
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              const next = (sectionData.focusDeliverables ?? []).filter((_, i) => i !== rawIndex)
                                              updateSection(def.id, { focusDeliverables: next })
                                            }}
                                            title="Delete bullet"
                                            aria-label={`Delete deliverable bullet ${displayIdx + 1}`}
                                            className="rounded border border-hairline px-1.5 py-0.5 text-[11px] text-charcoal/75 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                                          >
                                            ×
                                          </button>
                                        </div>
                                      </div>
                                    ))}
                                </div>
                              )}
                            </div>
                          </div>
                          {/* Live Focus Preview */}
                          <div className="rounded-lg border border-hairline bg-white p-3.5 space-y-2">
                            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-charcoal/60">
                              <span>Live Focus Preview ({sectionData.focusLayout ?? 'executive-brief'})</span>
                              <a href={sectionData.ctaTarget} target="_blank" rel="noreferrer" className="text-emerald-800 hover:underline">
                                Open Full Route ↗
                              </a>
                            </div>
                            <p className="font-serif text-sm font-semibold text-ink">
                              {sectionData.heading || sectionData.label || def.label}
                            </p>
                            <div className={(sectionData.focusLayout ?? 'executive-brief') === 'deliverables-grid' ? 'grid gap-2 sm:grid-cols-2' : 'space-y-1.5'}>
                              {(sectionData.focusDeliverables ?? []).filter(Boolean).length > 0 ? (
                                (sectionData.focusDeliverables ?? []).filter(Boolean).map((bullet, idx) => (
                                  <div key={idx} className="rounded border border-hairline/80 bg-alabaster/50 px-2.5 py-1.5 text-xs text-charcoal/85">
                                    • {bullet}
                                  </div>
                                ))
                              ) : (
                                <p className="text-xs italic text-charcoal/55">
                                  No custom bullets added yet—default 3-step mandate pillars will render.
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                      {def.interactiveLabel && (
                        <div className="flex items-center gap-3 pt-2">
                          <input
                            type="checkbox"
                            id={`interactive-${def.id}`}
                            checked={sectionData.showInteractive !== false}
                            onChange={(e) => updateSection(def.id, { showInteractive: e.target.checked })}
                            className="h-4 w-4 rounded border-hairline text-ink focus:ring-ink"
                          />
                          <label htmlFor={`interactive-${def.id}`} className="text-xs font-medium text-ink">
                            {def.interactiveLabel}
                          </label>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Section Style Override */}
                  <div className="space-y-3 rounded-xl border border-hairline bg-alabaster/30 p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal/70">
                      Layout Style Overrides
                    </h4>
                    <p className="text-xs text-charcoal/65">
                      Tailwind classes (e.g. "bg-ink text-white rounded-3xl p-8") or inline CSS rules. Applied directly to the section container.
                    </p>
                    <input
                      type="text"
                      value={sectionData.styleOverride ?? ''}
                      onChange={(e) => updateSection(def.id, { styleOverride: e.target.value })}
                      placeholder="e.g. bg-alabaster/50 border border-hairline rounded-2xl p-6"
                      className={inputStyle}
                    />
                  </div>

                  {/* AI Custom Code / HTML Section Box */}
                  <div className="space-y-3 rounded-xl border border-hairline bg-alabaster/50 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-charcoal/70">
                      <Code2 size={14} className="text-emerald-verify" /> AI Custom Code / HTML Section Box
                    </div>
                    <p className="text-xs text-charcoal/65">
                      Paste custom HTML or CSS markup generated by your AI assistant or workflow. Leave empty for default rendering.
                    </p>
                    <textarea
                      rows={5}
                      value={markupInput[markupKey] ?? sectionData.markup ?? ''}
                      onChange={(e) => setMarkupInput({ ...markupInput, [markupKey]: e.target.value })}
                      placeholder="<div class='p-6 bg-white rounded-xl border border-hairline'><h3 class='font-serif text-xl font-semibold'>Custom Section</h3><p class='text-sm text-charcoal/75 mt-2'>Custom HTML/CSS content...</p></div>"
                      className="w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 font-mono text-xs text-ink outline-none focus:border-ink"
                    />
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => void handleApplyMarkup(def.id)}
                        className="btn-primary inline-flex items-center gap-2 !px-4 !py-2 text-xs"
                      >
                        {isApplied ? <Check size={14} /> : null}
                        <span>{isApplied ? 'Markup Applied!' : 'Apply Custom Code / HTML'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMarkupInput({ ...markupInput, [markupKey]: '' })
                          updateSection(def.id, { markup: '' })
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-3.5 py-2 text-xs font-medium text-charcoal hover:border-ink"
                      >
                        Clear Custom Code
                      </button>
                      <span className="text-[11px] text-charcoal/50">
                        Remember to click "Publish Site Builder Changes" at the top to save permanently.
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
