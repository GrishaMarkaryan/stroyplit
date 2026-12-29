import Image from "next/image"
import Link from "next/link"
import type { Product } from "@/app/_data/products"
import { priceLabel, productUrl } from "@/app/_lib/catalog"
import ColorDots from "./color-dots"
import OrderButton from "./order-button"

export function ProductGrid({ products, headingLevel: Heading = 'h2', inCatalog = false }: {
    products: Product[];
    headingLevel?: 'h2' | 'h3';
    inCatalog?: boolean; // карточки меньше и с кружками цветов
}) {
    return (
        <div className={`flex justify-left flex-wrap ${inCatalog ? 'gap-4 md:gap-8' : 'gap-7 md:gap-16'}`}>
            {products.map((product) => (
                <div key={productUrl(product)} className={`flex flex-col rounded-3xl bg-stone-200 md:bg-slate-200 hover:scale-105 duration-200 ${inCatalog ? 'w-full md:w-52' : 'md:w-64'}`}>
                    <Link href={productUrl(product)} className="flex md:flex-col md:pb-3">
                        <div className={inCatalog ? 'w-[36%] shrink-0 md:w-full' : ''}>
                            <Image
                                src={product.variants[0].photo}
                                alt={product.name}
                                sizes="(max-width: 767px) 50vw, 256px"
                                className="md:bg-stone-200 rounded-3xl"
                            />
                        </div>
                        <div className={product.size ? 'px-2 md:p-3' : 'px-5 md:p-3'}>
                            <Heading className={`flex md:font-medium text-lg my-2 ${inCatalog ? '' : 'md:text-xl'}`}> {product.name} </Heading>
                            {product.size && <div className="flex"> {product.size} мм </div>}
                            {inCatalog && product.variants.length > 1 && <ColorDots variants={product.variants} />}
                            <div className="flex flex-col md:flex-row md:items-center md:gap-3 mt-2">
                                <div className="font-medium"> Цена: </div>
                                <div className="text-blue-700"> {priceLabel(product)}</div>
                            </div>
                        </div>
                    </Link>
                    {/* mt-auto: в одном ряду кнопки стоят на одной высоте */}
                    <OrderButton className="mt-auto py-2" />
                </div>
            ))}
        </div>
    )
}
