import ProductPage from "../_components/product-page"
import { products } from "../_data/products"
import { productSeo } from "../_lib/seo"

type Props = { params: Promise<{ productGroup: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return products.map(({ slug }) => ({ productGroup: slug }))
}

const findProduct = async (params: Props['params']) => {
  const { productGroup } = await params
  return products.find((p) => p.slug === productGroup)!
}

export async function generateMetadata({ params }: Props) {
  return productSeo(await findProduct(params))
}

export default async function Page({ params }: Props) {
  return <ProductPage product={await findProduct(params)} />
}
