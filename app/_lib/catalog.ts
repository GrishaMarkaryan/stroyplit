import { categories, products, type Product } from '@/app/_data/products'

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug)

export const getProducts = (category: string) => products.filter((p) => p.category === category)

export const productUrl = (p: Product) => `/${p.slug}/`

export const minPrice = (p: Product) => Math.min(...p.variants.map((v) => v.price))

export const maxPrice = (p: Product) => Math.max(...p.variants.map((v) => v.price))

// «от 850 ₽/м²», а если цена у всех цветов одна, то «500 ₽/шт»
export const priceLabel = (p: Product) =>
  `${minPrice(p) < maxPrice(p) ? 'от ' : ''}${minPrice(p)} ₽/${p.unit}`

// Группа товаров в каталоге. Если в ней один товар (цемент), то сразу его карточка
export const categoryUrl = (slug: string) => {
  const [first, ...others] = getProducts(slug)
  return others.length ? `/katalog/#${slug}` : productUrl(first)
}

// «от 800 ₽/м²» для группы, «550 ₽/мешок», если товар в ней один
export const categoryPriceLabel = (slug: string) => {
  const items = getProducts(slug)
  const cheapest = items.reduce((a, b) => (minPrice(b) < minPrice(a) ? b : a))
  return items.length > 1 ? `от ${minPrice(cheapest)} ₽/${cheapest.unit}` : priceLabel(cheapest)
}

export const productTitle = (p: Product) => (p.size ? `${p.h1} ${p.size} мм` : p.h1)

export const getRelated = (p: Product) =>
  p.related.map((slug) => products.find((item) => item.slug === slug)!)

export const formatNumber = (n: number) => n.toLocaleString('ru-RU')

// Вес товара на полном поддоне. 0, если данных нет
export const palletWeightKg = (p: Product) =>
  (p.pallet ?? 0) * (p.piecesPerM2 ?? 1) * (p.weightKg ?? 0)

export const productSpecs = (p: Product): [string, string][] => {
  const rows: [string, string | undefined | 0][] = [
    ['Марка', p.grade],
    ['Размер', p.size && `${p.size} мм`],
    ['Вес', p.weightKg && `${formatNumber(p.weightKg)} кг ${p.unit === 'мешок' ? '' : 'за штуку'}`.trim()],
    ['В 1 м²', p.piecesPerM2 && `${p.piecesPerM2} шт`],
    ['На поддоне', p.pallet && `${p.pallet} ${p.unit}`],
    ['Цвета', p.variants.length > 1 && p.variants.map((v) => v.color).join(', ') || undefined],
  ]
  return rows.filter((row): row is [string, string] => Boolean(row[1]))
}
