import { useEffect, useState } from 'react'
import { Layers, Eye, EyeOff, ArrowUp, ArrowDown, RotateCcw, Save, Sliders, ChevronDown, ChevronUp, Code2, Check, Sparkles, Wand2 } from 'lucide-react'
import {
  SITE_BUILDER_PAGES,
  DEFAULT_SITE_BUILDER_CONFIG,
  loadSiteBuilderConfig,
  saveSiteBuilderConfig,
  type SiteBuilderConfig,
  type SiteBuilderPageId,
  type SiteBuilderSectionConfig,
} from '../../lib/siteBuilder'

const inputStyle = 'w-full rounded-xl border border-hairline bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-ink'

export default function SiteBuilderTab() {
  const [config, setConfig] = useState<SiteBuilderConfig>(DEFAULT_SITE_BUILDER_CONFIG)
  const [activePage, setActivePage] = useState<SiteBuilderPageId>('home')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
  const [markupInput, setMarkupInput] = useState<Record<string, string>>({})
  const [markupAppliedStatus, setMarkupAppliedStatus] = useState<Record<string, boolean>>({})

  // Design Prompt Studio State
  const [promptTargetPage, setPromptTargetPage] = useState<SiteBuilderPageId>('home')
  const [promptTargetSection, setPromptTargetSection] = useState<string>('')
  const [designPromptText, setDesignPromptText] = useState('')
  const [promptStatus, setPromptStatus] = useState('')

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

  // Sync section selector when page changes
  useEffect(() => {
    const sections = SITE_BUILDER_PAGES[promptTargetPage].sections
    if (sections.length > 0 && (!promptTargetSection || !sections.some((s) => s.id === promptTargetSection))) {
      setPromptTargetSection(sections[0].id)
    }
  }, [promptTargetPage])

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

  const handleReset = async () => {
    if (!confirm('Reset all section layouts and custom code to default? Custom edits will be cleared.')) return
    setConfig(DEFAULT_SITE_BUILDER_CONFIG)
    setMarkupInput({})
    setSaving(true)
    try {
      await saveSiteBuilderConfig(DEFAULT_SITE_BUILDER_CONFIG)
      setMessage('Reset to default configuration successfully.')
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Unable to reset configuration.')
    } finally {
      setSaving(false)
    }
  }

  const pageConfig = config.pages[activePage]
  const definitions = SITE_BUILDER_PAGES[activePage].sections
  const sortedDefinitions = [...definitions].sort((a, b) => {
    const orderA = pageConfig.sections[a.id]?.order ?? 0
    const orderB = pageConfig.sections[b.id]?.order ?? 0
    return orderA - orderB
  })

  const updateSection = (sectionId: string, updates: Partial<SiteBuilderSectionConfig>, targetPage: SiteBuilderPageId = activePage) => {
    setConfig((prev) => {
      const page = prev.pages[targetPage]
      const current = page.sections[sectionId] || { visible: true, order: 0 }
      return {
        ...prev,
        pages: { ...prev.pages, [targetPage]: { ...page, sections: { ...page.sections, [sectionId]: { ...current, ...updates } } } },
      }
    })
  }

  const handleApplyDesignPrompt = () => {
    setPromptStatus('')
    const trimmedPrompt = designPromptText.trim()
    if (!trimmedPrompt) {
      setPromptStatus('Please enter a design prompt before applying.')
      setTimeout(() => setPromptStatus(''), 3000)
      return
    }

    if (!promptTargetSection) {
      setPromptStatus('Please select a target section.')
      setTimeout(() => setPromptStatus(''), 3000)
      return
    }

    // Convert design prompt text into safe section updates or custom markup
    const targetDef = SITE_BUILDER_PAGES[promptTargetPage].sections.find((s) => s.id === promptTargetSection)
    const sectionLabel = targetDef ? targetDef.label : promptTargetSection

    // Safe fallback handling: embed prompt as custom executive layout markup if valid HTML isn't provided
    let generatedMarkup = ''
    if (trimmedPrompt.startsWith('<') && trimmedPrompt.endsWith('>')) {
      generatedMarkup = trimmedPrompt
    } else {
      generatedMarkup = `<div className="rounded-2xl border border-hairline bg-white p-6 shadow-sm"><div className="text-xs font-semibold uppercase tracking-widest text-charcoal/55">${sectionLabel} Custom Prompt Layout</div><h3 className="mt-2 font-serif text-xl font-semibold text-ink">${trimmedPrompt.slice(0, 80)}${trimmedPrompt.length > 80 ? '...' : ''}</h3><p className="mt-2 text-sm text-charcoal/75">${trimmedPrompt}</p></div>`
    }

    const key = `${promptTargetPage}:${promptTargetSection}`
    setMarkupInput((prev) => ({ ...prev, [key]: generatedMarkup }))
    updateSection(promptTargetSection, { markup: generatedMarkup }, promptTargetPage)

    setPromptStatus(`Design prompt applied to ${SITE_BUILDER_PAGES[promptTargetPage].label} > ${sectionLabel}. Click Publish to save.`)
    setTimeout(() => setPromptStatus(''), 4000)
  }

  const handleApplyMarkup = (sectionId: string) => {
    const key = `${activePage}:${sectionId}`
    const rawMarkup = markupInput[key] ?? ''
    const cleaned = rawMarkup.trim()
    updateSection(sectionId, { markup: cleaned })
    setMarkupAppliedStatus((prev) => ({ ...prev, [sectionId]: true }))
    setTimeout(() => {
      setMarkupAppliedStatus((prev) => ({ ...prev, [sectionId]: false }))
    }, 2500)
  }

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1
    if (targetIndex < 0 || targetIndex >= sortedDefinitions.length) return
    const newSorted = [...sortedDefinitions]
    const temp = newSorted[index]
    newSorted[index] = newSorted[targetIndex]
    newSorted[targetIndex] = temp

    setConfig((prev) => {
      const page = prev.pages[activePage]
      const updatedSections = { ...page.sections }
      newSorted.forEach((def, newIndex) => {
        const current = updatedSections[def.id] || { visible: true, order: newIndex }
        updatedSections[def.id] = { ...current, order: newIndex }
      })
      return { ...prev, pages: { ...prev.pages, [activePage]: { ...page, sections: updatedSections } } }
    })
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
          <p className="mt-1 text-sm text-charcoal/70">Configure section visibility, sequence, headlines, design prompts, and custom HTML/CSS markup across public pages.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" onClick={handleReset} className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-4 py-2.5 text-xs font-medium text-charcoal hover:border-ink">
            <RotateCcw size={14} /> Reset Defaults
          </button>
          <button type="button" disabled={saving} onClick={() => void handleSave()} className="btn-primary inline-flex items-center gap-2 text-xs">
            <Save size={14} /><span>{saving ? 'Publishing...' : 'Publish Site Builder Changes'}</span>
          </button>
        </div>
      </div>

      {message && <div role="status" className="rounded-xl border border-hairline bg-white p-4 text-sm font-medium text-ink shadow-sm">{message}</div>}

      {/* AI Design Prompt Studio Box */}
      <div className="rounded-2xl border border-hairline bg-white p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-charcoal/55">
          <Sparkles size={14} className="text-emerald-verify" /> Executive AI Design Prompt Studio
        </div>
        <h3 className="font-serif text-xl font-semibold text-ink">Apply Design Prompt to Page Section</h3>
        <p className="text-xs text-charcoal/70">
          Specify layout instructions or custom markup for any target page section. Safe fallbacks are automatically generated if text is provided without raw HTML tags.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
              Target Page
            </label>
            <select
              value={promptTargetPage}
              onChange={(e) => setPromptTargetPage(e.target.value as SiteBuilderPageId)}
              className={`mt-1.5 ${inputStyle}`}
            >
              {(Object.keys(SITE_BUILDER_PAGES) as SiteBuilderPageId[]).map((pKey) => (
                <option key={pKey} value={pKey}>
                  {SITE_BUILDER_PAGES[pKey].label} Page
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">
              Target Section
            </label>
            <select
              value={promptTargetSection}
              onChange={(e) => setPromptTargetSection(e.target.value)}
              className={`mt-1.5 ${inputStyle}`}
            >
              {SITE_BUILDER_PAGES[promptTargetPage].sections.map((sec) => (
                <option key={sec.id} value={sec.id}>
                  {sec.label} ({sec.id})
                </option>
              ))}
            </select>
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
            placeholder="e.g., Create a high-contrast executive badge layout highlighting boardroom readiness and strategic negotiation advisory..."
            className={`mt-1.5 ${inputStyle}`}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={handleApplyDesignPrompt}
            className="btn-primary inline-flex items-center gap-2 text-xs"
          >
            <Wand2 size={14} /> Apply Design Prompt
          </button>
          {promptStatus && (
            <p role="status" className="text-xs font-medium text-emerald-verify">
              {promptStatus}
            </p>
          )}
        </div>
      </div>

      {/* Page Selector Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-hairline pb-4">
        {(Object.keys(SITE_BUILDER_PAGES) as SiteBuilderPageId[]).map((pageKey) => (
          <button key={pageKey} type="button" onClick={() => { setActivePage(pageKey); setExpandedSection(null) }}
            className={`rounded-full px-5 py-2 text-sm font-medium transition ${activePage === pageKey ? 'bg-ink text-white shadow-sm' : 'border border-hairline bg-white text-charcoal/75 hover:border-ink hover:text-ink'}`}>
            {SITE_BUILDER_PAGES[pageKey].label}
          </button>
        ))}
      </div>

      {/* Sections List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl font-semibold text-ink">{SITE_BUILDER_PAGES[activePage].label} Page Sections ({sortedDefinitions.length})</h3>
          <p className="text-xs text-charcoal/60">Use arrows to reorder, eye icon to toggle visibility, or edit to customize copy and custom code.</p>
        </div>

        {sortedDefinitions.map((def, index) => {
          const sectionData = pageConfig.sections[def.id] || { visible: true, order: index }
          const isVisible = sectionData.visible !== false
          const isExpanded = expandedSection === def.id
          const markupKey = `${activePage}:${def.id}`
          const isApplied = markupAppliedStatus[def.id]

          return (
            <div key={def.id} className={`rounded-2xl border bg-white p-5 transition shadow-sm ${isVisible ? 'border-hairline' : 'border-dashed border-hairline/60 bg-alabaster/40 opacity-75'}`}>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex flex-col gap-0.5">
                    <button type="button" aria-label="Move section up" disabled={index === 0} onClick={() => moveSection(index, 'up')} className="rounded p-1 text-charcoal/50 hover:bg-alabaster hover:text-ink disabled:opacity-30"><ArrowUp size={13} /></button>
                    <button type="button" aria-label="Move section down" disabled={index === sortedDefinitions.length - 1} onClick={() => moveSection(index, 'down')} className="rounded p-1 text-charcoal/50 hover:bg-alabaster hover:text-ink disabled:opacity-30"><ArrowDown size={13} /></button>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-base font-semibold text-ink">{def.label}</span>
                      <span className="rounded-md border border-hairline bg-alabaster px-2 py-0.5 text-[10px] font-medium text-charcoal/60">ID: {def.id}</span>
                      {sectionData.markup?.trim() && (
                        <span className="rounded-md bg-emerald-verify/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-verify">Custom Layout Active</span>
                      )}
                    </div>
                    {sectionData.heading && <p className="mt-0.5 text-xs text-charcoal/70 line-clamp-1">{sectionData.heading}</p>}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => updateSection(def.id, { visible: !isVisible })}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${isVisible ? 'border-emerald-verify/40 bg-emerald-verify/10 text-emerald-verify' : 'border-hairline bg-alabaster text-charcoal/60'}`}>
                    {isVisible ? <Eye size={13} /> : <EyeOff size={13} />}<span>{isVisible ? 'Visible' : 'Hidden'}</span>
                  </button>
                  <button type="button" onClick={() => setExpandedSection(isExpanded ? null : def.id)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-white px-3.5 py-1.5 text-xs font-medium text-charcoal hover:border-ink">
                    <Sliders size={13} /><span>{isExpanded ? 'Close Editor' : 'Edit Section'}</span>{isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="mt-6 border-t border-hairline pt-6 space-y-6">
                  {def.copyEditable && (
                    <div className="space-y-4 rounded-xl border border-hairline bg-alabaster/30 p-4">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal/70">Standard Copy &amp; CTAs</h4>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">Eyebrow Tag</label>
                          <input type="text" value={sectionData.eyebrow ?? ''} onChange={(e) => updateSection(def.id, { eyebrow: e.target.value })} placeholder="Optional eyebrow text" className={`mt-1.5 ${inputStyle}`} />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">CTA Button Text</label>
                          <input type="text" value={sectionData.ctaText ?? ''} onChange={(e) => updateSection(def.id, { ctaText: e.target.value })} placeholder="Button label" className={`mt-1.5 ${inputStyle}`} />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">Main Heading</label>
                        <input type="text" value={sectionData.heading ?? ''} onChange={(e) => updateSection(def.id, { heading: e.target.value })} placeholder="Section heading" className={`mt-1.5 ${inputStyle}`} />
                      </div>
                      {sectionData.subheading !== undefined && (
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">Subheading</label>
                          <input type="text" value={sectionData.subheading ?? ''} onChange={(e) => updateSection(def.id, { subheading: e.target.value })} placeholder="Section subheading" className={`mt-1.5 ${inputStyle}`} />
                        </div>
                      )}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">Body Copy</label>
                        <textarea rows={3} value={sectionData.body ?? ''} onChange={(e) => updateSection(def.id, { body: e.target.value })} placeholder="Descriptive body copy" className={`mt-1.5 ${inputStyle}`} />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">CTA Action Target</label>
                          <select value={sectionData.ctaTarget ?? 'consultation'} onChange={(e) => updateSection(def.id, { ctaTarget: e.target.value as any })} className={`mt-1.5 ${inputStyle}`}>
                            <option value="consultation">Consultation Modal</option>
                            <option value="/book">Booking Page (/book)</option>
                            <option value="/services">Services Page (/services)</option>
                            <option value="/transformations">Transformations Page (/transformations)</option>
                            <option value="/insights">Insights Page (/insights)</option>
                            <option value="/about">About Page (/about)</option>
                            <option value="/">Home Page (/)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal/65">CTA Intent / Context</label>
                          <input type="text" value={sectionData.ctaIntent ?? ''} onChange={(e) => updateSection(def.id, { ctaIntent: e.target.value })} placeholder="Intent for intake consultation" className={`mt-1.5 ${inputStyle}`} />
                        </div>
                      </div>
                      {def.interactiveLabel && (
                        <div className="flex items-center gap-3 pt-2">
                          <input type="checkbox" id={`interactive-${def.id}`} checked={sectionData.showInteractive !== false} onChange={(e) => updateSection(def.id, { showInteractive: e.target.checked })} className="h-4 w-4 rounded border-hairline text-ink focus:ring-ink" />
                          <label htmlFor={`interactive-${def.id}`} className="text-xs font-medium text-ink">{def.interactiveLabel}</label>
                        </div>
                      )}
                    </div>
                  )}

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
                        onClick={() => handleApplyMarkup(def.id)}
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
                      <span className="text-[11px] text-charcoal/50">Remember to click "Publish Site Builder Changes" at the top to save permanently.</span>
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
