// Статьи лежат в content/stati/*.md. Имя файла = адрес страницы: /stati/imya-fajla/
// В начале файла между строками --- стоят поля «имя: значение».
import fs from 'node:fs'
import path from 'node:path'
import { marked } from 'marked'
import { products, type Product } from '@/app/_data/products'

const dir = path.join(process.cwd(), 'content/stati')

export interface Article {
  slug: string
  title: string // заголовок на странице
  seoTitle: string // заголовок для поиска
  description: string
  category: string
  products: Product[] // товары под статьёй
  cover: string // адрес фото
  coverAlt: string
  published: string // 2026-12-30
  updated: string
  draft: boolean // черновик виден только в npm run dev
  html: string
}

function readArticle(file: string): Article {
  const text = fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n')
  const [, head, body] = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? []
  if (!head) throw new Error(`content/stati/${file}: в начале нет блока полей между строками ---`)

  const fields = new Map(head.split('\n').filter((line) => line.trim()).map((line) => {
    const colon = line.indexOf(':')
    return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()]
  }))
  const field = (name: string) => {
    const value = fields.get(name)
    if (!value) throw new Error(`content/stati/${file}: не заполнено поле ${name}`)
    return value
  }

  const cover = `/img/${field('cover')}-800.webp`
  if (!fs.existsSync(path.join(process.cwd(), 'public', cover))) throw new Error(`content/stati/${file}: нет фото ${cover}`)

  return {
    slug: file.replace(/\.md$/, ''),
    title: field('title'),
    seoTitle: field('seoTitle'),
    description: field('description'),
    category: field('category'),
    products: field('products').split(',').map((slug) => {
      const product = products.find((p) => p.slug === slug.trim())
      if (!product) throw new Error(`content/stati/${file}: нет товара ${slug.trim()}`)
      return product
    }),
    cover,
    coverAlt: field('coverAlt'),
    published: field('published'),
    updated: fields.get('updated') || field('published'),
    draft: fields.get('draft') === 'true',
    // Широкая таблица на телефоне прокручивается внутри своей рамки
    html: marked.parse(body, { async: false })
      .replaceAll('<table>', '<div class="table-scroll" tabindex="0"><table>')
      .replaceAll('</table>', '</table></div>'),
  }
}

export const getArticles = () =>
  fs.readdirSync(dir)
    .filter((file) => file.endsWith('.md'))
    .map(readArticle)
    .filter((article) => !article.draft || process.env.NODE_ENV === 'development')
    .sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title, 'ru'))

export const articleUrl = (a: Article) => `/stati/${a.slug}/`

// Статьи, в которых упомянут товар
export const getProductArticles = (p: Product) => getArticles().filter((a) => a.products.includes(p))

// Сначала статьи о тех же товарах, потом остальные
export const getRelatedArticles = (article: Article) => {
  const common = (a: Article) => a.products.filter((p) => article.products.includes(p)).length
  return getArticles().filter((a) => a.slug !== article.slug).sort((a, b) => common(b) - common(a)).slice(0, 3)
}

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
