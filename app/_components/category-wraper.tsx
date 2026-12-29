import Image from "next/image"
import Link from "next/link";
import { RiWhatsappFill } from "react-icons/ri";
import { whatsappHref } from "@/app/_data/company";
import type { Category, Product } from "@/app/_data/products"
import { priceLabel, productUrl } from "@/app/_lib/catalog"
import Breadcrumbs from "./breadcrumbs"

export default function CategoryWraper({ category, products }: {
    category: Category;
    products: Product[];
}) {
    return (
        <div className="pb-[50px] md:pb-[100px]">
            <Breadcrumbs items={[
                { name: 'Каталог', href: '/katalog/' },
                { name: category.name, href: `/${category.slug}/` },
            ]} />
            <h1 className="flex justify-center items-center text-white text-xl font-medium p-4 m-7 bg-cyan-700 rounded-xl w-fit"> {category.h1} </h1>
            <div className="flex justify-left flex-wrap gap-7 md:gap-16 mx-4 md:mx-24">
                {products.map((item) =>
                    <div key={item.slug} className="flex flex-col rounded-3xl md:w-64 bg-stone-200 md:bg-slate-200 hover:scale-105 duration-200">
                        <Link href={productUrl(item)} className="flex md:flex-col">
                            <div className="">
                                <Image src={item.variants[0].photo} alt={item.name} className="md:bg-stone-200 rounded-3xl" />
                            </div>
                            <div className="px-2 md:p-3">
                                <h2 className="flex md:font-medium text-lg md:text-xl my-2"> {item.name} </h2>
                                <div className="flex"> {item.size} мм </div>
                                <div className="flex flex-col md:flex-row md:items-center md:gap-3 mt-2">
                                    <div className="font-medium"> Цена: </div>
                                    <div className="text-blue-700"> {priceLabel(item)}</div>
                                </div>
                            </div>
                        </Link>
                        <a href={whatsappHref} target="blank" className="flex justify-center gap-5 border-2  rounded-3xl md:mt-3 py-2  bg-green-500 text-white">
                            <div className="text-xl font-medium"> Заказать </div>
                            <RiWhatsappFill size={35} color="white" />
                        </a>
                    </div>
                )}
            </div>
        </div>
    )
}
