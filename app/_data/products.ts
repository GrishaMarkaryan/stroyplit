// Единый каталог. Цены, адреса страниц, заголовки, карта сайта и разметка для поиска берутся отсюда.
// Чтобы изменить цену, достаточно поменять число в поле price.
import { StaticImageData } from 'next/image'

import plitki from '@/app/_images/_bruschatka/plitki.webp'
import bordyury from '@/app/_images/_bordyur/2bordyura.webp'
import bloki from '@/app/_images/_bloki/bloki.webp'
import cementMeshki from '@/app/_images/_cement/meshki.webp'

import kirpichikSeraya from '@/app/_images/_bruschatka/bruschatka_seraya.webp'
import kirpichikKrasnaya from '@/app/_images/_bruschatka/bruschatka_krasnaya.webp'
import kirpichikKorichnevaya from '@/app/_images/_bruschatka/bruschatka_korichnevaya.webp'
import kvadratSeraya from '@/app/_images/_trotuarPlitka/trotuarPlitkaKvadrat.webp'
import kvadratKrasnaya from '@/app/_images/_trotuarPlitka/trotuarPlitka_krasnaya.webp'
import kvadratKorichnevaya from '@/app/_images/_trotuarPlitka/trotuarPlitka_korichnevaya.webp'
import bordyurTrotuarnySery from '@/app/_images/_bordyur/bordyurTrotuarny.webp'
import bordyurTrotuarnyKrasny from '@/app/_images/_bordyur/bordyurTrotuarny_krasny.webp'
import bordyurTrotuarnyKorichnevy from '@/app/_images/_bordyur/bordyurTrotuarny_korichnevy.webp'
import bordyurDorozhny from '@/app/_images/_bordyur/bordyurDorozhny.webp'
import blokPolnotely from '@/app/_images/_bloki/blokPeskoCementnyPolnoltely.webp'
import blokPustotely from '@/app/_images/_bloki/blokPeskoCementnyPustotely.webp'
import blokPeregorodochny from '@/app/_images/_bloki/blokPeregorodochny.webp'
import cementMeshok from '@/app/_images/_cement/cementMeshok.webp'

export type Color = 'серый' | 'красный' | 'коричневый'

export interface Variant {
  color?: Color
  price: number // рублей за unit
  photo: StaticImageData
}

export interface Product {
  category: string
  slug: string
  name: string
  h1: string
  unit: 'м²' | 'шт' | 'мешок'
  size?: string // длина × ширина × высота, мм
  pallet?: number // сколько unit на поддоне
  piecesPerM2?: number
  weightKg?: number // вес одной штуки
  variants: Variant[] // первый показывается по умолчанию
}

export interface Category {
  slug: string
  name: string
  h1: string
  title: string // без цены: цена «от» добавляется автоматически
  description: string
  photo: StaticImageData
}

export const categories: Category[] = [
  {
    slug: 'plitka',
    name: 'Тротуарная плитка',
    h1: 'Тротуарная плитка и брусчатка в Сергиевом Посаде',
    title: 'Тротуарная плитка и брусчатка в Сергиевом Посаде',
    description: 'Тротуарная плитка «Кирпичик» и «Квадрат» от производителя: серая, красная, коричневая.',
    photo: plitki,
  },
  {
    slug: 'bordyur',
    name: 'Бордюры',
    h1: 'Бордюры тротуарные и дорожные',
    title: 'Бордюр тротуарный и дорожный в Сергиевом Посаде',
    description: 'Тротуарные и дорожные бордюры от производителя в Сергиевом Посаде.',
    photo: bordyury,
  },
  {
    slug: 'bloki',
    name: 'Блоки',
    h1: 'Пескоцементные (пескобетонные) блоки от производителя',
    title: 'Пескоцементные (пескобетонные) блоки в Сергиевом Посаде',
    description: 'Строительные пескоцементные блоки от производителя в Сергиевом Посаде: полнотелые, пустотелые, перегородочные.',
    photo: bloki,
  },
  {
    slug: 'cement',
    name: 'Цемент',
    h1: 'Цемент М500, мешок 50 кг',
    title: 'Цемент М500 50 кг в Сергиевом Посаде',
    description: 'Портландцемент М500 в мешках по 50 кг в Сергиевом Посаде.',
    photo: cementMeshki,
  },
]

// Сняты с сайта, данные сохранены на случай возврата:
// плитка «Волна» 245×131×80, серая, 800 ₽/м² (фото bruschatka_volna_*.webp);
// блок керамзитный пустотелый 390×190×188, без цены (фото blokKeramzitny.webp).
export const products: Product[] = [
  {
    category: 'plitka',
    slug: 'kirpichik',
    name: 'Тротуарная плитка «Кирпичик»',
    h1: 'Тротуарная плитка «Кирпичик» (брусчатка)',
    unit: 'м²',
    size: '200×100×60',
    pallet: 12,
    piecesPerM2: 50,
    weightKg: 2.5,
    variants: [
      { color: 'серый', price: 850, photo: kirpichikSeraya },
      { color: 'красный', price: 1150, photo: kirpichikKrasnaya },
      { color: 'коричневый', price: 1150, photo: kirpichikKorichnevaya },
    ],
  },
  {
    category: 'plitka',
    slug: 'kvadrat',
    name: 'Тротуарная плитка «Квадрат»',
    h1: 'Тротуарная плитка «Квадрат»',
    unit: 'м²',
    size: '300×300×50',
    pallet: 12,
    piecesPerM2: 11,
    weightKg: 10,
    variants: [
      { color: 'серый', price: 800, photo: kvadratSeraya },
      { color: 'красный', price: 1100, photo: kvadratKrasnaya },
      { color: 'коричневый', price: 1100, photo: kvadratKorichnevaya },
    ],
  },
  {
    category: 'bordyur',
    slug: 'trotuarnyj',
    name: 'Тротуарный бордюр',
    h1: 'Бордюр тротуарный',
    unit: 'шт',
    size: '1000×200×80',
    pallet: 42,
    weightKg: 30,
    variants: [
      { color: 'серый', price: 260, photo: bordyurTrotuarnySery },
      { color: 'красный', price: 280, photo: bordyurTrotuarnyKrasny },
      { color: 'коричневый', price: 280, photo: bordyurTrotuarnyKorichnevy },
    ],
  },
  {
    category: 'bordyur',
    slug: 'dorozhnyj',
    name: 'Дорожный бордюр БР 100.30.15',
    h1: 'Бордюр дорожный БР 100.30.15',
    unit: 'шт',
    size: '1000×300×150',
    pallet: 21,
    weightKg: 96,
    variants: [{ color: 'серый', price: 500, photo: bordyurDorozhny }],
  },
  {
    category: 'bloki',
    slug: 'polnotelyj',
    name: 'Блок пескоцементный полнотелый',
    h1: 'Блок пескоцементный стеновой полнотелый',
    unit: 'шт',
    size: '390×190×188',
    pallet: 90,
    weightKg: 27,
    variants: [{ color: 'серый', price: 120, photo: blokPolnotely }],
  },
  {
    category: 'bloki',
    slug: 'pustotelyj',
    name: 'Блок пескоцементный пустотелый',
    h1: 'Блок пескоцементный стеновой пустотелый',
    unit: 'шт',
    size: '390×190×188',
    pallet: 90,
    weightKg: 19,
    variants: [{ color: 'серый', price: 110, photo: blokPustotely }],
  },
  {
    category: 'bloki',
    slug: 'peregorodochnyj',
    name: 'Блок пескоцементный перегородочный',
    h1: 'Блок пескоцементный перегородочный',
    unit: 'шт',
    size: '390×188×90',
    pallet: 222,
    weightKg: 10,
    variants: [{ color: 'серый', price: 50, photo: blokPeregorodochny }],
  },
  {
    // Единственный товар категории: его карточка открывается сразу по адресу /cement/
    category: 'cement',
    slug: '',
    name: 'Цемент М500, 50 кг',
    h1: 'Цемент М500, мешок 50 кг',
    unit: 'мешок',
    variants: [{ price: 550, photo: cementMeshok }],
  },
]
