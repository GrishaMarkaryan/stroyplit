'use client'

import { useState, type ReactNode } from "react"
import Image from "next/image"
import { FaPhoneAlt } from "react-icons/fa"
import type { Product } from "@/app/_data/products"
import { mainPhone, phoneHref } from "@/app/_data/company"
import Calculator from "./calculator"
import Colors from "./colors"
import OrderButton from "./order-button"

// children — характеристики, они стоят рядом с калькулятором
export default function ProductClient({ product, children }: { product: Product; children: ReactNode }) {
  const { name, unit, variants, extraPhotos = [] } = product
  const [variant, setVariant] = useState(variants[0])
  const [photoIndex, setPhotoIndex] = useState(0)

  const photos = [
    { photo: variant.photo, alt: variant.color ? `${name}, цвет ${variant.color}` : name },
    ...extraPhotos,
  ]
  const current = photos[photoIndex]

  return (
    <>
      <div className="grid md:grid-cols-2 gap-6 md:gap-10">
        <div className="flex flex-col gap-3">
          {/* 266px, а не ширина экрана: иначе телефон с чётким экраном скачает фото крупнее 800 px */}
          <Image
            src={current.photo}
            alt={current.alt}
            preload={photoIndex === 0 && variant === variants[0]}
            sizes="(max-width: 767px) 266px, 550px"
            className={`w-full aspect-[4/3] rounded-lg border border-slate-200 bg-white ${photoIndex ? 'object-cover' : 'object-contain'}`}
          />
          {photos.length > 1 && (
            <div className="flex gap-3">
              {photos.map(({ photo, alt }, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Показать фото: ${alt}`}
                  aria-pressed={i === photoIndex}
                  onClick={() => setPhotoIndex(i)}
                  className={`w-20 h-16 rounded-lg overflow-hidden border-2 bg-slate-100 ${i === photoIndex ? 'border-cyan-700' : 'border-slate-200 hover:border-slate-400'}`}
                >
                  <Image src={photo} alt="" sizes="80px" className={`w-full h-full ${i ? 'object-cover' : 'object-contain'}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <div>
            <div className="text-3xl md:text-4xl font-semibold text-blue-700">{variant.price} ₽/{unit}</div>
            <div className="mt-1 text-green-700">В наличии</div>
          </div>

          {variant.color && (
            <Colors
              variants={variants}
              unit={unit}
              selected={variant}
              onSelect={(v) => { setVariant(v); setPhotoIndex(0) }}
            />
          )}

          <div className="flex flex-col gap-3 md:max-w-sm">
            <OrderButton className="py-3 md:py-5" />
            <a
              href={phoneHref(mainPhone)}
              className="flex justify-center items-center gap-5 rounded-3xl border-2 border-slate-700 bg-white text-slate-900 px-4 py-3 md:py-5 text-xl font-medium"
            >
              Позвонить
              <FaPhoneAlt size={24} className="my-[5.5px]" aria-hidden />
            </a>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-10 mt-5 md:mt-9">
        {children}
        <Calculator product={product} price={variant.price} color={variants.length > 1 ? variant.color : undefined} />
      </div>
    </>
  )
}
