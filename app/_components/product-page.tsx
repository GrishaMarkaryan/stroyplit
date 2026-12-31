import Link from "next/link"
import type { Product } from "@/app/_data/products"
import { getRelated, productSpecs, productTitle, productUrl } from "@/app/_lib/catalog"
import { articleUrl, getProductArticles } from "@/app/_lib/articles"
import { productLd } from "@/app/_lib/seo"
import Breadcrumbs from "./breadcrumbs"
import DeliveryNote from "./delivery-note"
import JsonLd from "./json-ld"
import { ProductGrid } from "./product-card"
import ProductClient from "./product-client"

export default function ProductPage({ product }: { product: Product }) {
    const articles = getProductArticles(product)
    return (
        <div className="mx-auto max-w-6xl px-4 py-6 md:py-8 flex flex-col gap-10 md:gap-14">
            <JsonLd data={productLd(product)} />

            <div className="flex flex-col gap-5">
                <Breadcrumbs items={[
                    { name: 'Каталог', href: '/katalog/' },
                    { name: product.name, href: productUrl(product) },
                ]} />
                <h1 className="text-[28px] md:text-[40px] font-semibold leading-tight"> {productTitle(product)} </h1>
                <ProductClient product={product}>
                    <section>
                        <h2 className="text-2xl md:text-3xl font-semibold mb-4"> Характеристики </h2>
                        <dl className="rounded-lg border border-slate-200 bg-white px-4">
                            {productSpecs(product).map(([name, value]) => (
                                <div key={name} className="flex justify-between gap-4 py-3 border-b border-slate-200 last:border-0">
                                    <dt className="text-slate-600"> {name} </dt>
                                    <dd className="text-right font-medium"> {value} </dd>
                                </div>
                            ))}
                        </dl>
                        <p className="mt-4"> {product.description} </p>
                    </section>
                </ProductClient>
            </div>

            <DeliveryNote />

            {articles.length > 0 && (
                <section>
                    <h2 className="text-2xl md:text-3xl font-semibold mb-4"> Полезные статьи </h2>
                    <ul className="flex flex-col gap-2">
                        {articles.map((a) => (
                            <li key={a.slug}> <Link href={articleUrl(a)} className="text-cyan-700 underline"> {a.title} </Link> </li>
                        ))}
                    </ul>
                </section>
            )}

            <section>
                <h2 className="text-2xl md:text-3xl font-semibold mb-4"> С этим берут </h2>
                <ProductGrid products={getRelated(product)} headingLevel="h3" />
            </section>
        </div>
    )
}
