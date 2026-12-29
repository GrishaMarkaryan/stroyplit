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

// Реальные фото со склада
import dorozhnyPallets from '@/app/_images/_photoSlider/1.webp'
import dorozhnySklad from '@/app/_images/_photoSlider/2.webp'
import trotuarnyKorichnevyPallets from '@/app/_images/_photoSlider/3.webp'
import kirpichikKrasnayaPallets from '@/app/_images/_photoSlider/4.webp'
import trotuarnySeryPallets from '@/app/_images/_photoSlider/5.webp'
import kvadratSerayaPallet from '@/app/_images/_photoSlider/6.webp'
import kvadratKrasnayaPallet from '@/app/_images/_photoSlider/7.webp'

export type Color = 'серый' | 'красный' | 'коричневый'

export interface Variant {
  color?: Color
  price: number // рублей за unit
  photo: StaticImageData
}

export interface Product {
  category: string
  slug: string // адрес страницы: /kirpichik/
  name: string
  h1: string
  unit: 'м²' | 'шт' | 'мешок'
  size?: string // длина × ширина × высота, мм
  pallet?: number // сколько unit на поддоне
  piecesPerM2?: number
  weightKg?: number // вес одной штуки
  grade?: string // марка
  variants: Variant[] // первый показывается по умолчанию
  description: string
  extraPhotos?: { photo: StaticImageData; alt: string }[]
  related: string[] // slug товаров для блока «С этим берут»
}

export interface Category {
  slug: string
  name: string
  description: string // строка под заголовком в каталоге
  photo: StaticImageData
}

export const categories: Category[] = [
  {
    slug: 'plitka',
    name: 'Тротуарная плитка',
    description: 'Тротуарная плитка и брусчатка от производителя в Сергиевом Посаде: серая, красная, коричневая.',
    photo: plitki,
  },
  {
    slug: 'bordyur',
    name: 'Бордюры',
    description: 'Тротуарные и дорожные бордюры от производителя в Сергиевом Посаде.',
    photo: bordyury,
  },
  {
    slug: 'bloki',
    name: 'Блоки',
    description: 'Пескоцементные (пескобетонные) блоки от производителя в Сергиевом Посаде: полнотелые, пустотелые, перегородочные.',
    photo: bloki,
  },
  {
    slug: 'cement',
    name: 'Цемент',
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
    description: 'Классическая брусчатка толщиной 60 мм. Подходит для дорожек, дворов и площадок. Небольшой формат позволяет складывать разные рисунки: «ёлочку», «вразбежку», «плетёнку».',
    extraPhotos: [
      { photo: kirpichikKrasnayaPallets, alt: 'Красная тротуарная плитка «Кирпичик» на поддонах' },
    ],
    related: ['bordyur-trotuarnyj', 'cement'],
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
    description: 'Плитка 300×300 мм с продольными канавками, толщина 50 мм. Подходит для пешеходных дорожек, площадок и отмостки.',
    extraPhotos: [
      { photo: kvadratSerayaPallet, alt: 'Серая тротуарная плитка «Квадрат» на поддоне' },
      { photo: kvadratKrasnayaPallet, alt: 'Красная тротуарная плитка «Квадрат» на поддоне' },
    ],
    related: ['bordyur-trotuarnyj', 'cement'],
  },
  {
    category: 'bordyur',
    slug: 'bordyur-trotuarnyj',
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
    description: 'Отделяет дорожку или площадку от газона и удерживает край плитки. Длина 1 м: сколько метров края, столько и бордюров.',
    extraPhotos: [
      { photo: trotuarnySeryPallets, alt: 'Серые тротуарные бордюры на поддонах' },
      { photo: trotuarnyKorichnevyPallets, alt: 'Коричневые тротуарные бордюры на поддонах' },
    ],
    related: ['kirpichik', 'kvadrat', 'cement'],
  },
  {
    category: 'bordyur',
    slug: 'bordyur-dorozhnyj',
    grade: 'БР 100.30.15',
    name: 'Дорожный бордюр БР 100.30.15',
    h1: 'Бордюр дорожный БР 100.30.15',
    unit: 'шт',
    size: '1000×300×150',
    pallet: 21,
    weightKg: 96,
    variants: [{ color: 'серый', price: 500, photo: bordyurDorozhny }],
    description: 'Бордюр марки БР 100.30.15 для края проезжей части, проездов и парковок. Длина 1 м: сколько метров края, столько и бордюров.',
    extraPhotos: [
      { photo: dorozhnyPallets, alt: 'Дорожные бордюры на поддонах' },
      { photo: dorozhnySklad, alt: 'Дорожные бордюры на складе' },
    ],
    related: ['bordyur-trotuarnyj', 'kirpichik', 'cement'],
  },
  {
    category: 'bloki',
    slug: 'blok-polnotelyj',
    name: 'Блок пескоцементный полнотелый',
    h1: 'Блок пескоцементный стеновой полнотелый',
    unit: 'шт',
    size: '390×190×188',
    pallet: 90,
    weightKg: 27,
    variants: [{ color: 'серый', price: 120, photo: blokPolnotely }],
    description: 'Стеновой блок без пустот. Обычно его берут для стен с большой нагрузкой, цоколей и столбов.',
    related: ['blok-pustotelyj', 'blok-peregorodochnyj', 'cement'],
  },
  {
    category: 'bloki',
    slug: 'blok-pustotelyj',
    name: 'Блок пескоцементный пустотелый',
    h1: 'Блок пескоцементный стеновой пустотелый',
    unit: 'шт',
    size: '390×190×188',
    pallet: 90,
    weightKg: 19,
    variants: [{ color: 'серый', price: 110, photo: blokPustotely }],
    description: 'Стеновой блок с двумя пустотами: легче полнотелого на 8 кг. Обычно его берут для стен домов, гаражей и хозяйственных построек.',
    related: ['blok-polnotelyj', 'blok-peregorodochnyj', 'cement'],
  },
  {
    category: 'bloki',
    slug: 'blok-peregorodochnyj',
    name: 'Блок пескоцементный перегородочный',
    h1: 'Блок пескоцементный перегородочный',
    unit: 'шт',
    size: '390×188×90',
    pallet: 222,
    weightKg: 10,
    variants: [{ color: 'серый', price: 50, photo: blokPeregorodochny }],
    description: 'Тонкий блок для внутренних перегородок. Весит 10 кг, поэтому с ним легко работать одному.',
    related: ['blok-pustotelyj', 'blok-polnotelyj', 'cement'],
  },
  {
    category: 'cement',
    slug: 'cement',
    name: 'Цемент М500, 50 кг',
    h1: 'Цемент М500, мешок 50 кг',
    unit: 'мешок',
    weightKg: 50,
    grade: 'М500',
    variants: [{ price: 550, photo: cementMeshok }],
    description: 'Портландцемент М500 в мешках по 50 кг. Применяется для приготовления бетонов и сухих строительных смесей.',
    extraPhotos: [
      { photo: cementMeshki, alt: 'Мешки портландцемента М500, сложенные стопкой' },
    ],
    related: ['kirpichik', 'blok-polnotelyj', 'blok-pustotelyj'],
  },
]
