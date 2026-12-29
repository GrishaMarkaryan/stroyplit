import CategoryWraper from "../_components/category-wraper"
import ProductPage from "../_components/product-page"
import { categories } from "../_data/products"
import { company } from "../_data/company"
import { categoryPriceLabel, getCategory, getProducts } from "../_lib/catalog"
import { contactLine, productSeo, seo } from "../_lib/seo"

type Props = { params: Promise<{ productGroup: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ productGroup: slug }))
}

// Товар без собственного адреса открывается прямо на странице категории (цемент)
const ownProduct = (slug: string) => getProducts(slug).find((p) => !p.slug)

export async function generateMetadata({ params }: Props) {
  const { productGroup } = await params
  const product = ownProduct(productGroup)
  if (product) return productSeo(product)

  const category = getCategory(productGroup)!
  const price = categoryPriceLabel(productGroup)
  return seo({
    title: `${category.title} ${price} — ${company.shortName}`,
    description: `${category.description} Цены ${price}. ${contactLine}`,
    path: `/${category.slug}/`,
    photo: category.photo,
  })
}

export default async function ProductGroup({ params }: Props) {
  const { productGroup } = await params
  const product = ownProduct(productGroup)

  return product
    ? <ProductPage product={product} />
    : <CategoryWraper category={getCategory(productGroup)!} products={getProducts(productGroup)} />
}
