import { useEffect } from 'react'

type Props = { title: string; description: string; path?: string }
export default function SEO({ title, description, path = '' }: Props) {
  useEffect(() => {
    document.title = `${title} | Knovia Tech`
    const setMeta = (name: string, content: string) => {
      let element = document.querySelector(`meta[name="${name}"]`)
      if (!element) { element = document.createElement('meta'); element.setAttribute('name', name); document.head.appendChild(element) }
      element.setAttribute('content', content)
    }
    setMeta('description', description)
    const site = import.meta.env.VITE_SITE_URL || 'https://www.knoviatech.com'
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical) }
    canonical.href = `${site}${path || window.location.pathname}`
  }, [title, description, path])
  return null
}
