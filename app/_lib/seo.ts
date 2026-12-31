import type { Metadata } from 'next'
import type { StaticImageData } from 'next/image'
import { company } from '@/app/_data/company'
import mainPhoto from '@/app/_images/_photoSlider/main.webp'
import { getCategory, maxPrice, minPrice, priceLabel, productTitle, productUrl } from './catalog'
import type { Product } from '@/app/_data/products'
import { articleUrl, type Article } from './articles'

export const absoluteUrl = (path: string) => new URL(path, company.site).href

// Заголовок, описание, основной адрес и карточка ссылки для мессенджеров
export function seo({ title, description, path, photo = mainPhoto }: {
  title: string
  description: string
  path: string
  photo?: Pick<StaticImageData, 'src'> & Partial<StaticImageData>
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: company.shortName,
      locale: 'ru_RU',
      type: 'website',
      images: [{ url: photo.src, width: photo.width, height: photo.height, alt: title }],
    },
  }
}

export const contactLine = `Тел. ${company.phones[0]}`

const sku = (p: Product) =>
  [
    p.pallet && `На поддоне ${p.pallet} ${p.unit}`,
    p.size && p.weightKg && `вес 1 шт ${p.weightKg.toLocaleString('ru-RU')} кг`,
  ].filter(Boolean).join(', ')

function productDescription(p: Product) {
  const colors = p.variants.length > 1 ? `Цвета: ${p.variants.map((v) => v.color).join(', ')}.` : ''
  return [`${productTitle(p)}, цена ${priceLabel(p)}.`, colors, sku(p) && `${sku(p)}.`].filter(Boolean).join(' ')
}

export const productSeo = (p: Product) =>
  seo({
    title: p.size
      ? `${productTitle(p)}: цена ${priceLabel(p)} — ${company.shortName}`
      : `${productTitle(p)} в Сергиевом Посаде: цена ${priceLabel(p)} — ${company.shortName}`,
    description: `${productDescription(p)} ${company.shortName}, Сергиев Посад. ${contactLine}`,
    path: productUrl(p),
    photo: p.variants[0].photo,
  })

// ===== Микроразметка schema.org =====

const organizationId = `${company.site}/#organization`

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': organizationId,
  name: company.name,
  url: `${company.site}/`,
  image: absoluteUrl(mainPhoto.src),
  telephone: company.phones,
  openingHours: company.openingHours,
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'RU',
    addressRegion: 'Московская область',
    addressLocality: company.settlement,
    streetAddress: company.street,
  },
  geo: { '@type': 'GeoCoordinates', latitude: company.geo.lat, longitude: company.geo.lon },
}

export function productLd(p: Product) {
  const common = {
    priceCurrency: 'RUB',
    availability: 'https://schema.org/InStock',
    url: absoluteUrl(productUrl(p)),
    seller: { '@id': organizationId },
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: productTitle(p),
    description: productDescription(p),
    image: [...p.variants, ...(p.extraPhotos ?? [])].map(({ photo }) => absoluteUrl(photo.src)),
    category: getCategory(p.category)!.name,
    offers:
      minPrice(p) < maxPrice(p)
        ? { '@type': 'AggregateOffer', lowPrice: minPrice(p), highPrice: maxPrice(p), offerCount: p.variants.length, ...common }
        : { '@type': 'Offer', price: minPrice(p), ...common },
  }
}

export const articleLd = (a: Article) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: a.title,
  description: a.description,
  image: absoluteUrl(a.cover),
  datePublished: a.published,
  dateModified: a.updated,
  mainEntityOfPage: absoluteUrl(articleUrl(a)),
  author: { '@id': organizationId },
  publisher: { '@id': organizationId },
})
