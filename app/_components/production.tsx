import { categories } from '@/app/_data/products'
import { categoryPriceLabel } from '@/app/_lib/catalog'
import Image from "next/image"
import CatalogGroups from "./catalog-groups"

export default function Production() {
    return (
        <div className="flex flex-col w-full mb-16 md:mb-20">
            <h2 className="flex justify-center p-4 mt-4 text-2xl xl:text-3xl font-medium"> Категории продукции </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl mx-auto px-4 md:my-3">
                {categories.map(({ slug, name, photo }) => (
                    <a
                        key={slug}
                        href={`#${slug}`}
                        className="flex flex-col justify-between md:hover:scale-105 duration-300 rounded-3xl bg-stone-200 p-4 md:p-5"
                    >
                        <div>
                            <div className="text-[clamp(14px,4.1vw,16px)] md:text-xl uppercase"> {name} </div>
                            <div className="md:text-lg text-blue-700"> {categoryPriceLabel(slug)} </div>
                        </div>
                        <Image src={photo} alt="" sizes="210px" className="object-contain w-full h-[100px] md:h-[140px] mt-2" />
                    </a>
                ))}
            </div>
            <div className="w-full max-w-6xl mx-auto px-4 mt-10 md:mt-14">
                <CatalogGroups />
            </div>
        </div>
    )
}
