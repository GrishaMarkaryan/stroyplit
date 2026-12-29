import { categories, products, type Product } from '@/app/_data/products'

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug)

export const getProducts = (category: string) => products.filter((p) => p.category === category)

export const productUrl = (p: Product) => (p.slug ? `/${p.category}/${p.slug}/` : `/${p.category}/`)

export const minPrice = (p: Product) => Math.min(...p.variants.map((v) => v.price))

export const maxPrice = (p: Product) => Math.max(...p.variants.map((v) => v.price))

// «от 850 ₽/м²», а если цена у всех цветов одна, то «500 ₽/шт»
export const priceLabel = (p: Product) =>
  `${minPrice(p) < maxPrice(p) ? 'от ' : ''}${minPrice(p)} ₽/${p.unit}`

export const categoryPriceLabel = (slug: string) => {
  const cheapest = getProducts(slug).sort((a, b) => minPrice(a) - minPrice(b))[0]
  return `от ${minPrice(cheapest)} ₽/${cheapest.unit}`
}

export const productTitle = (p: Product) => (p.size ? `${p.h1} ${p.size} мм` : p.h1)
