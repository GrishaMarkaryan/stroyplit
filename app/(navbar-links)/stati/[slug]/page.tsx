import Image from "next/image"
import ArticleList from "@/app/_components/article-list"
import Breadcrumbs from "@/app/_components/breadcrumbs"
import JsonLd from "@/app/_components/json-ld"
import { ProductGrid } from "@/app/_components/product-card"
import { company } from "@/app/_data/company"
import { articleUrl, formatDate, getArticles, getRelatedArticles } from "@/app/_lib/articles"
import { articleLd, seo } from "@/app/_lib/seo"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = () => getArticles().map(({ slug }) => ({ slug }))

const findArticle = async (params: Props['params']) => {
    const { slug } = await params
    return getArticles().find((a) => a.slug === slug)!
}

export async function generateMetadata({ params }: Props) {
    const article = await findArticle(params)
    return seo({
        title: `${article.seoTitle} — ${company.shortName}`,
        description: article.description,
        path: articleUrl(article),
        photo: { src: article.cover },
    })
}

export default async function ArticlePage({ params }: Props) {
    const article = await findArticle(params)
    return (
        <div className="mx-auto max-w-6xl px-4 py-6 md:py-8 flex flex-col gap-10 md:gap-14">
            <JsonLd data={articleLd(article)} />
            <article className="max-w-3xl">
                <Breadcrumbs items={[{ name: 'Статьи', href: '/stati/' }, { name: article.title, href: articleUrl(article) }]} />
                <h1 className="mt-5 text-[28px] md:text-[40px] font-semibold leading-tight"> {article.title} </h1>
                <p className="mt-3 text-sm text-slate-600"> Обновлено <time dateTime={article.updated}>{formatDate(article.updated)}</time> </p>
                <Image src={article.cover} width={800} height={589} alt={article.coverAlt} preload sizes="(max-width: 767px) 266px, 768px" className="mt-5 w-full aspect-[16/9] object-cover rounded-3xl" />
                <div className="article mt-6" dangerouslySetInnerHTML={{ __html: article.html }} />
            </article>

            <section>
                <h2 className="text-2xl md:text-3xl font-semibold mb-4"> Товары из статьи </h2>
                <ProductGrid products={article.products} headingLevel="h3" inCatalog />
            </section>

            <section>
                <h2 className="text-2xl md:text-3xl font-semibold mb-4"> Читайте также </h2>
                <ArticleList articles={getRelatedArticles(article)} headingLevel="h3" />
            </section>
        </div>
    )
}
