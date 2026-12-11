import type { Metadata } from 'next'
import type { SeoMeta } from './croon.types'

/**
 * Turns what Croon computes from an SEO field into Next.js metadata: the
 * title exactly as Croon writes it (with the site's suffix), the
 * description, the sharing card's Open Graph and Twitter tags, and a
 * canonical set by hand.
 */
export function seoMetadata(seo: SeoMeta): Metadata {
  const values = (key: string) =>
    seo.tags.filter((tag) => (tag.property ?? tag.name) === key).map((tag) => tag.content)
  const value = (key: string) => values(key)[0]
  const image = seo.image

  return {
    title: seo.title ? { absolute: seo.title } : undefined,
    description: seo.description,
    robots: seo.noIndex ? { index: false, follow: false } : undefined,
    alternates: seo.canonical ? { canonical: seo.canonical } : undefined,
    openGraph: {
      type: 'article',
      title: value('og:title'),
      description: value('og:description'),
      siteName: value('og:site_name'),
      locale: value('og:locale'),
      alternateLocale: values('og:locale:alternate'),
      images: image
        ? [{ url: image.url, width: image.width ?? undefined, height: image.height ?? undefined }]
        : undefined,
    },
    twitter: {
      card: seo.twitterCard,
      site: value('twitter:site'),
    },
  }
}
