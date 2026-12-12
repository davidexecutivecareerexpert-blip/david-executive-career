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
      {getOrderedSiteBuilderBlocks(page, config, blocks).map((block) => (
        <Fragment key={block.id}>
          {block.content}
          {!block.ctaInline && (
            <SiteBuilderCTA page={page} section={config.pages[page].sections[block.id]} />
          )}
        </Fragment>
      ))}
    </>
  )
}
