import { categories } from '@/app/_data/products'
import { categoryUrl } from '@/app/_lib/catalog'
import Image from "next/image"
import Link from "next/link"

export default function Production() {
    return (
        <div className="flex flex-col w-full mb-20">
            <div>
                <h2 className="flex justify-center p-4 mt-4 text-2xl xl:text-3xl font-medium"> Категории продукции </h2>
                <div className="flex flex-col md:grid md:grid-cols-2 gap-8  xl:gap-12 mx-[20px] xl:mx-[30px] 2xl:mx-[80px] my-7 ">
                    {categories.map(({ slug, name, photo }) => (
                        <Link href={categoryUrl(slug)} key={slug}>
                            <div className="flex flex-col xl:flex-row cursor-pointer h-[300px] xl:gap-10 relative hover:scale-105 duration-300 rounded-[50px] bg-stone-200">
                                <div className="px-[60px]  pt-[30px] xl:pt-[60px] rounded-lg text-2xl 2xl:text-3xl w-[50px] z-5 uppercase"> {name} </div>
                                <Image src={photo} alt="" sizes="(max-width: 1279px) 210px, 300px" style={{ objectFit: 'contain' }} className=" z-0 rounded-xl h-[210px] xl:h-[300px]" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}
