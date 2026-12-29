// Фото и подписи слайдера на главной и на странице «О компании». Порядок здесь = порядок на сайте
import { StaticImageData } from 'next/image'

import silosy from '@/app/_images/_photoSlider/bochkeq.webp'
import vagon from '@/app/_images/_photoSlider/поезд.webp'
import dorozhnyBordyur from '@/app/_images/_photoSlider/1.webp'
import sklad from '@/app/_images/_photoSlider/2.webp'
import korichnevyBordyur from '@/app/_images/_photoSlider/3.webp'
import krasnyKirpichik from '@/app/_images/_photoSlider/4.webp'
import seryBordyur from '@/app/_images/_photoSlider/5.webp'
import seryKvadrat from '@/app/_images/_photoSlider/6.webp'
import krasnyKvadrat from '@/app/_images/_photoSlider/7.webp'

export const photos: { photo: StaticImageData; title: string; text?: string }[] = [
  { photo: silosy, title: 'Цементные силосы' },
  { photo: vagon, title: 'Вагон для перевозки цемента' },
  { photo: dorozhnyBordyur, title: 'Дорожный бордюр БР 100.30.15', text: '1000×300×150 мм, на поддонах' },
  { photo: sklad, title: 'Склад готовой продукции', text: 'Бордюры и плитка на поддонах' },
  { photo: korichnevyBordyur, title: 'Коричневый тротуарный бордюр', text: '1000×200×80 мм, на поддонах' },
  { photo: krasnyKirpichik, title: 'Красная плитка «Кирпичик»', text: '200×100×60 мм, на поддонах' },
  { photo: seryBordyur, title: 'Серый тротуарный бордюр', text: '1000×200×80 мм, на поддонах' },
  { photo: seryKvadrat, title: 'Серая плитка «Квадрат»', text: '300×300×50 мм' },
  { photo: krasnyKvadrat, title: 'Красная плитка «Квадрат»', text: '300×300×50 мм' },
]
