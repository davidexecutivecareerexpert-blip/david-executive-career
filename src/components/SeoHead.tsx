import { useEffect } from 'react'

type SeoHeadProps = {
  title: string
  description: string
  path: string
}

const setMeta = (selector: string, attribute: 'name' | 'property', value: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${selector}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, selector)
    document.head.appendChild(element)
  }
  element.setAttribute('content', value)
}

export default function SeoHead({ title, description, path }: SeoHeadProps) {
  useEffect(() => {
    const url = `${window.location.origin}${path}`
    const image = `${window.location.origin}/logo.png`
    document.title = title
    setMeta('description', 'name', description)
    setMeta('og:title', 'property', title)
    setMeta('og:description', 'property', description)
    setMeta('og:image', 'property', image)
    setMeta('og:url', 'property', url)
    setMeta('og:type', 'property', 'website')

    let schema = document.head.querySelector<HTMLScriptElement>('script[data-seo-schema="professional-service"]')
    if (!schema) {
      schema = document.createElement('script')
      schema.type = 'application/ld+json'
      schema.dataset.seoSchema = 'professional-service'
      document.head.appendChild(schema)
    }
    schema.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'David Executive Career',
      description:
        'Executive resume architecture, career positioning, and confidential advisory services for senior leaders.',
      url: window.location.origin,
      image,
      areaServed: 'Global',
      serviceType: 'Executive Career Advisory',
    })
  }, [description, path, title])

  return null
}
