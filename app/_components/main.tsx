import Image from "next/image";
import Link from "next/link";
import Production from "./production";
import mainBgImage from '@/app/_images/_photoSlider/main.webp'

import { TbTruckDelivery } from "react-icons/tb";
import { GrStatusGood } from "react-icons/gr";
import { GiTakeMyMoney } from "react-icons/gi";
import Slider from "./slider";

export default function Main() {
    return (
        <div>
            <div className="relative w-full h-[500px] md:h-[600px] flex items-center">
                {/* 266px: чтобы телефон с чётким экраном брал фото 800 px, а не исходное */}
                <Image
                    src={mainBgImage}
                    alt="Подъездная дорога к дому, вымощенная серой тротуарной плиткой"
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(max-width: 767px) 266px, 100vw"
                    className="object-cover"
                />
                <div className="relative w-full px-[10%] py-5 md:py-8 bg-gray-600 bg-opacity-50 text-white">
                    <h1 className="text-[28px] md:text-[45px] lg:text-[50px] leading-tight uppercase"> Тротуарная плитка, бордюры и блоки от производителя в г.&nbsp;Сергиев Посад </h1>
                    <p className="mt-3 text-lg md:text-2xl"> Работаем с 2005 года. Весь товар в наличии на складе. </p>
                    <Link href="/katalog/" className="inline-block mt-5 rounded-3xl bg-slate-900 hover:bg-slate-700 px-8 py-3 md:py-4 text-xl font-medium transition-colors"> Каталог и цены </Link>
                </div>
            </div>

            <Production />

            <div className="flex flex-col md:flex-row justify-center gap-3 md:gap-10 text-xl md:text-2xl md:p-10 mb-10">
                <div className="flex flex-col justify-center items-center">
                    <TbTruckDelivery size={70} />
                    <div className="p-10"> Быстрая доставка </div>
                </div>
                <div className="flex flex-col justify-center items-center">
                    <GrStatusGood size={70} />
                    <div className="p-10"> Качественные материалы </div>
                </div>
                <div className="flex flex-col justify-center items-center">
                    <GiTakeMyMoney size={70} />
                    <div className="p-10"> Выгодные цены </div>
                </div>
            </div>

            <section className="mt-[70px] mb-[80px] md:mb-[120px] py-2 overflow-hidden">
                <h2 className="mb-6 text-center text-2xl md:text-3xl font-medium"> ГАЛЕРЕЯ </h2>
                <Slider />
            </section>
        </div>
    )
}
