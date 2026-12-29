import ProductPage from "@/app/_components/product-page"
import { products } from "@/app/_data/products"
import { productSeo } from "@/app/_lib/seo"

type Props = { params: Promise<{ productGroup: string; productId: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return products
    .filter((p) => p.slug)
    .map((p) => ({ productGroup: p.category, productId: p.slug }))
}

const findProduct = async (params: Props['params']) => {
  const { productGroup, productId } = await params
  return products.find((p) => p.category === productGroup && p.slug === productId)!
}

export async function generateMetadata({ params }: Props) {
  return productSeo(await findProduct(params))
}

export default async function Page({ params }: Props) {
  return <ProductPage product={await findProduct(params)} />
}
