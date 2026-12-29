'use client'

import { useState } from "react"
import Image from "next/image"
import { RiWhatsappFill } from "react-icons/ri"
import { FaPhoneAlt } from "react-icons/fa"
import type { Product } from "@/app/_data/products"
import Colors from "./colors"
import { mainPhone, phoneHref, whatsappHref } from "@/app/_data/company"

export default function ProductClient({ product }: { product: Product }) {
  const [variant, setVariant] = useState(product.variants[0])
  const { name, unit, size, pallet, piecesPerM2, weightKg, variants } = product

  return (
    <div className="flex justify-left flex-wrap gap-16 mx-4 xl:mx-24">
      <div className="flex flex-col md:items-center md:flex-row mx-5 xl:mx-28 md:p-3 md:w-full relative">
        <div className="w-fit">
          <Image
            src={variant.photo}
            alt={variant.color ? `${name}, цвет ${variant.color}` : name}
            className="border-2 rounded-3xl bg-stone-200"
            height={350}
            width={350}
          />
        </div>

        <div className="flex flex-col justify-between md:ml-12 gap-3 md:gap-5 py-3 md:py-12">
          {size && (
            <div className="flex flex-col gap-3 text-xl">
              <div> {size} мм</div>
              <div className="flex flex-col md:flex-row gap-2">
                <div> <span className="font-semibold">1 поддон - </span>{pallet} {unit},</div>
                {piecesPerM2 && <div> <span className="font-semibold">1 кв.м -</span> {piecesPerM2} шт,</div>}
                <div> <span className="font-semibold">1 шт - </span>{weightKg?.toLocaleString('ru-RU')} кг </div>
              </div>
            </div>
          )}

          {variant.color && (
            <div>
              <div className="flex items-center gap-5 text-xl">
                <div className="font-medium">Цвет:</div>
                <div className="border-2 rounded-3xl w-fit pb-1 px-3 bg-white">
                  {variant.color}
                </div>
              </div>
              <Colors variants={variants} selected={variant} onSelect={setVariant} />
            </div>
          )}

          <div className="flex items-center gap-3 mt-2 text-xl">
            <div className="font-medium">ЦЕНА:</div>
            <div className="text-blue-700">{variant.price} ₽/{unit}</div>
          </div>
          <div className="text-xl text-green-700">В наличии</div>

          <a
            href={whatsappHref}
            target="_blank"
            className="flex justify-center items-center gap-5 border-2 rounded-3xl mt-3 px-4 py-3 md:py-5 bg-green-500 text-white"
          >
            <div className="text-xl">Заказать</div>
            <RiWhatsappFill size={35} color="white" />
          </a>

          <a
            href={phoneHref(mainPhone)}
            className="flex justify-center items-center gap-5 border-2 border-slate-700 rounded-3xl px-4 py-3 md:py-5 bg-white text-slate-900"
          >
            <div className="text-xl">Позвонить</div>
            <FaPhoneAlt size={24} className="my-[5.5px]" aria-hidden />
          </a>
        </div>
      </div>
    </div>
  )
}
