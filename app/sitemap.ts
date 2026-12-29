import type { MetadataRoute } from 'next'
import { categories, products } from './_data/products'
import { productUrl } from './_lib/catalog'
import { absoluteUrl } from './_lib/seo'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/katalog/',
    ...categories.map((c) => `/${c.slug}/`),
    ...products.map(productUrl),
    '/o-kompanii/',
    '/kontakty/',
  ]
  return [...new Set(paths)].map((path) => ({ url: absoluteUrl(path) }))
}
