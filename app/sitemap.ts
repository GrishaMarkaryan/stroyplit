import type { MetadataRoute } from 'next'
import { products } from './_data/products'
import { articleUrl, getArticles } from './_lib/articles'
import { productUrl } from './_lib/catalog'
import { absoluteUrl } from './_lib/seo'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/katalog/',
    ...products.map(productUrl),
    '/dostavka/',
    '/o-kompanii/',
    '/kontakty/',
    '/stati/',
    ...getArticles().map(articleUrl),
  ]
  return paths.map((path) => ({ url: absoluteUrl(path) }))
}
