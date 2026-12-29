import type { Product } from "@/app/_data/products"
import { getCategory, productTitle, productUrl } from "@/app/_lib/catalog"
import { productLd } from "@/app/_lib/seo"
import Breadcrumbs from "./breadcrumbs"
import JsonLd from "./json-ld"
import ProductClient from "./product-client"

export default function ProductPage({ product }: { product: Product }) {
    const category = getCategory(product.category)!

    return (
        <div>
            <Breadcrumbs items={[
                { name: 'Каталог', href: '/katalog/' },
                { name: category.name, href: `/${category.slug}/` },
                ...(product.slug ? [{ name: product.name, href: productUrl(product) }] : []),
            ]} />
            <JsonLd data={productLd(product)} />

            <h1 className="flex justify-center items-center text-2xl p-4 md:ml-24 m-2 md:m-7 md:bg-slate-200 rounded-xl w-fit md:w-2/5">
                {productTitle(product)}
            </h1>

            <ProductClient product={product} />

            <h2 className="text-3xl m-10">Доставка:</h2>
            <div className="text-xl m-10">
                Условия доставки согласовываются индивидуально
            </div>
        </div>
    )
}
