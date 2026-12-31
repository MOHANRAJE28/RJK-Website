import { useEffect } from 'react'
import { company } from '../../data/company.js'

const origin = 'https://www.rjkconstruction.in'

export default function SeoHead({ title, description, path, image, schema }) {
  useEffect(() => {
    document.title = title
    const upsertMeta = (selector, key, value) => {
      let element = document.head.querySelector(selector)
      if (!element) { element = document.createElement('meta'); element.setAttribute(key, selector.match(/property/) ? selector.match(/property="([^"]+)/)[1] : selector.match(/name="([^"]+)/)[1]); document.head.appendChild(element) }
      element.content = value
    }
    upsertMeta('meta[name="description"]', 'name', description)
    upsertMeta('meta[property="og:title"]', 'property', title)
    upsertMeta('meta[property="og:description"]', 'property', description)
    upsertMeta('meta[property="og:url"]', 'property', `${origin}${path}`)
    if (image) upsertMeta('meta[property="og:image"]', 'property', image.startsWith('http') ? image : `${origin}${image}`)
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical) }
    canonical.href = `${origin}${path}`
    let ld = document.head.querySelector('#v2-route-schema')
    if (!ld) { ld = document.createElement('script'); ld.id = 'v2-route-schema'; ld.type = 'application/ld+json'; document.head.appendChild(ld) }
    ld.textContent = JSON.stringify(schema || { '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', name: company.name, url: `${origin}/`, telephone: company.phoneLink, email: company.email, image: `${origin}/favicon.png`, address: { '@type': 'PostalAddress', streetAddress: 'SS COMPLEX, 1ST FLOOR, TIRUVANNAMALAI MAIN ROAD, INDIAN BANK UPSTAIRS', addressLocality: 'Gingee', addressRegion: 'Tamil Nadu', postalCode: '604202', addressCountry: 'IN' }, areaServed: company.areas.slice(1).map((name) => ({ '@type': 'AdministrativeArea', name })) })
  }, [title, description, path, image, schema])
  return null
}
