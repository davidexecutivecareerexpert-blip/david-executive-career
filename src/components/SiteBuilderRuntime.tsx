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
        return (
          <Fragment key={block.id}>
            {block.content}
            {section?.markup && <SafeCustomSectionSnippet markup={section.markup} />}
            {!block.ctaInline && section && (
              <SiteBuilderCTA page={page} section={section} />
            )}
          </Fragment>
        )
      })}
    </>
  )
}
