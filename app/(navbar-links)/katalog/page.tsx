import { ProductGrid } from "@/app/_components/product-card"
import { company } from "@/app/_data/company"
import { categories } from "@/app/_data/products"
import { getProducts } from "@/app/_lib/catalog"
import { contactLine, seo } from "@/app/_lib/seo"

export const metadata = seo({
    title: `Тротуарная плитка, брусчатка, бордюры, блоки: каталог и цены — ${company.shortName}`,
    description: `Купить тротуарную плитку, брусчатку, бордюры, пескоцементные (пескобетонные) блоки и цемент М500 в Сергиевом Посаде. Цены на все товары. ${contactLine}`,
    path: '/katalog/',
})

export default function Katalog() {
    return (
        <div className="mx-auto max-w-6xl px-4 py-6 md:py-8 flex flex-col gap-10">
            <div className="flex flex-col gap-5">
                <h1 className="text-[28px] md:text-[40px] font-semibold leading-tight"> Каталог продукции </h1>
                <nav aria-label="Группы товаров" className="flex flex-wrap gap-2">
                    {categories.map(({ slug, name }) => (
                        <a key={slug} href={`#${slug}`} className="rounded-lg border border-slate-300 bg-white px-4 py-2 transition-colors hover:border-cyan-700 hover:text-cyan-700"> {name} </a>
                    ))}
                </nav>
            </div>
            {categories.map(({ slug, name, description }) => (
                <section key={slug} id={slug} className="scroll-mt-6">
                    <h2 className="text-2xl md:text-3xl font-semibold mb-2"> {name} </h2>
                    <p className="mb-4 max-w-3xl"> {description} </p>
                    <ProductGrid products={getProducts(slug)} headingLevel="h3" showColors />
                </section>
            ))}
        </div>
    )
}
