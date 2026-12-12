import { Fragment, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useBooking, type ConsultationSource } from '../BookingContext'
import {
  SITE_BUILDER_PAGES,
  type SiteBuilderConfig,
  type SiteBuilderPageId,
  type SiteBuilderSectionConfig,
} from '../lib/siteBuilder'

export interface SiteBuilderBlock {
  id: string
  content: ReactNode
  ctaInline?: boolean
}

const CONSULTATION_SOURCES: Record<SiteBuilderPageId, ConsultationSource> = {
  home: 'home',
  services: 'services',
  transformations: 'transformations',
  insights: 'insights',
  about: 'about',
}

export function getOrderedSiteBuilderBlocks(
  page: SiteBuilderPageId,
  config: SiteBuilderConfig,
  blocks: SiteBuilderBlock[],
): SiteBuilderBlock[] {
  return blocks
    .map((block, index) => ({
      block,
      index,
      section: config.pages[page].sections[block.id],
    }))
    .filter(({ section }) => section?.visible !== false)
    .sort((left, right) => (left.section?.order ?? left.index) - (right.section?.order ?? right.index) || left.index - right.index)
    .map(({ block }) => block)
}

export function SiteBuilderCTA({
  page,
  section,
  className = 'container-x py-5',
}: {
  page: SiteBuilderPageId
  section: SiteBuilderSectionConfig
  className?: string
}) {
  const navigate = useNavigate()
  const { openConsultationRouter } = useBooking()
  const label = section.ctaText?.trim()
  if (!label) return null

  const handleClick = () => {
    const focus = section.ctaIntent?.trim() || section.heading?.trim() || SITE_BUILDER_PAGES[page].label
    const context = section.body?.trim() || section.subheading?.trim() || `Continue with ${focus.toLowerCase()}.`
    const target = section.ctaTarget ?? 'consultation'
    if (target === 'consultation') {
      openConsultationRouter({ source: CONSULTATION_SOURCES[page], focus, context })
      return
    }
    if (target === '/book') {
      const query = new URLSearchParams({ focus, context })
      navigate(`/book?${query.toString()}`)
      return
    }
    navigate(target)
  }

  return (
    <div className={className}>
      <button type="button" onClick={handleClick} className="btn-primary inline-flex items-center gap-2">
        {label} <ArrowRight size={15} />
      </button>
    </div>
  )
}

function sanitizeAndCleanMarkup(markup: string): string {
  try {
    if (!markup || typeof markup !== 'string') return ''
    const trimmed = markup.trim()
    if (!trimmed) return ''

    // Convert JSX className attribute to standard HTML class
    let sanitized = trimmed.replace(/\bclassName=/g, 'class=')

    // Disallow dangerous or breaking script tags
    sanitized = sanitized.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')

    return sanitized
  } catch {
    return ''
  }
}

export function SafeCustomSectionSnippet({ markup }: { markup?: string }) {
  if (!markup) return null
  const cleaned = sanitizeAndCleanMarkup(markup)
  if (!cleaned) return null

  return (
    <div className="container-x py-6">
      <div
        className="rounded-2xl border border-hairline bg-white p-6 shadow-sm prose max-w-none text-ink overflow-hidden"
        dangerouslySetInnerHTML={{ __html: cleaned }}
      />
    </div>
  )
}

function parseStyleOverride(styleStr?: string): { className?: string; style?: React.CSSProperties } {
  if (!styleStr || typeof styleStr !== 'string') return {}
  const trimmed = styleStr.trim()
  if (!trimmed) return {}

  // If it looks like CSS declarations (contains : and ;)
  if (trimmed.includes(':') && (trimmed.includes(';') || trimmed.includes('{'))) {
    try {
      const clean = trimmed.replace(/^\{|\}$/g, '')
      const declarations = clean.split(';')
      const styleObj: Record<string, string> = {}
      for (const decl of declarations) {
        const colonIdx = decl.indexOf(':')
        if (colonIdx > 0) {
          const prop = decl.slice(0, colonIdx).trim().replace(/-([a-z])/g, (_, g) => g.toUpperCase())
          const val = decl.slice(colonIdx + 1).trim()
          if (prop && val) styleObj[prop] = val
        }
      }
      return { style: styleObj as React.CSSProperties }
    } catch {
      return { className: trimmed }
    }
  }

  return { className: trimmed }
}

export function SiteBuilderPageBlocks({
  page,
  config,
  blocks,
}: {
  page: SiteBuilderPageId
  config: SiteBuilderConfig
  blocks: SiteBuilderBlock[]
}) {
  return (
    <>
      {getOrderedSiteBuilderBlocks(page, config, blocks).map((block) => {
        const section = config?.pages?.[page]?.sections?.[block.id]
        if (!section || section.visible === false) return null
        const styleProps = parseStyleOverride(section.styleOverride)

        const hasCustomTextOverride = !block.ctaInline && block.id !== "case-highlights" && Boolean(
          section.eyebrow || section.heading || section.subheading || section.body
        );

        return (
          <Fragment key={block.id}>
            <div {...(section.styleOverride ? styleProps : {})}>
              {hasCustomTextOverride && (
                <div className="container-x pt-10 pb-2">
                  {section.eyebrow && (
                    <div className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                      {section.eyebrow}
                    </div>
                  )}
                  {section.heading && (
                    <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                      {section.heading}
                    </h2>
                  )}
                  {section.subheading && (
                    <p className="mt-2 text-lg font-medium text-charcoal/85">
                      {section.subheading}
                    </p>
                  )}
                  {section.body && (
                    <p className="mt-3 max-w-3xl text-base leading-relaxed text-charcoal/75">
                      {section.body}
                    </p>
                  )}
                </div>
              )}
              {block.content}
              {section?.markup && <SafeCustomSectionSnippet markup={section.markup} />}
              {!block.ctaInline && (
                <SiteBuilderCTA page={page} section={section} />
              )}
            </div>
          </Fragment>
        )
      })}
            {Object.entries(config?.pages?.[page]?.sections || {})
          .filter(([secId]) => !blocks.some((b) => b.id === secId))
          .sort(([, a], [, b]) => (a?.order ?? 999) - (b?.order ?? 999))
          .map(([secId, secCfg]) => {
            if (!secCfg || secCfg.visible === false) return null;
            const styleProps = parseStyleOverride(secCfg.styleOverride);
            return (
              <Fragment key={secId}>
                <div {...(secCfg.styleOverride ? styleProps : {})}>
                  {(secCfg.eyebrow || secCfg.heading || secCfg.subheading || secCfg.body) && (
                    <div className="container-x pt-10 pb-2">
                      {secCfg.eyebrow && <div className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">{secCfg.eyebrow}</div>}
                      {secCfg.heading && <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-ink md:text-4xl">{secCfg.heading}</h2>}
                      {secCfg.subheading && <p className="mt-2 text-lg font-medium text-charcoal/85">{secCfg.subheading}</p>}
                      {secCfg.body && <p className="mt-3 max-w-3xl text-base leading-relaxed text-charcoal/75">{secCfg.body}</p>}
                    </div>
                  )}
                  {secCfg.markup && <SafeCustomSectionSnippet markup={secCfg.markup} />}
                  <SiteBuilderCTA page={page} section={secCfg} />
                </div>
              </Fragment>
            );
          })}
      </>
  )
}
