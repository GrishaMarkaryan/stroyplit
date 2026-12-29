import { categories } from "@/app/_data/products"
import { getProducts } from "@/app/_lib/catalog"
import { ProductGrid } from "./product-card"

// Все товары по группам: на странице каталога и на главной
export default function CatalogGroups() {
    return (
        <div className="flex flex-col gap-10">
            {categories.map(({ slug, name, description }) => (
                <section key={slug} id={slug} className="scroll-mt-6">
                    <h2 className="text-2xl md:text-3xl font-semibold mb-2"> {name} </h2>
                    <p className="mb-4 max-w-3xl"> {description} </p>
                    <ProductGrid products={getProducts(slug)} headingLevel="h3" inCatalog />
                </section>
            ))}
        </div>
    )
}
