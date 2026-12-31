import ArticleList from "@/app/_components/article-list"
import Breadcrumbs from "@/app/_components/breadcrumbs"
import { company } from "@/app/_data/company"
import { getArticles } from "@/app/_lib/articles"
import { seo } from "@/app/_lib/seo"

export const metadata = seo({
    title: `Статьи: как рассчитать и выбрать плитку, бордюры и блоки — ${company.shortName}`,
    description: 'Сколько нужно плитки, бордюров и блоков, сколько они весят и чем отличаются. Расчёты на размерах наших товаров.',
    path: '/stati/',
})

export default function Stati() {
    return (
        <div className="mx-auto max-w-6xl px-4 py-6 md:py-8 flex flex-col gap-5">
            <Breadcrumbs items={[{ name: 'Статьи', href: '/stati/' }]} />
            <h1 className="text-[28px] md:text-[40px] font-semibold leading-tight"> Статьи </h1>
            <p className="mb-3 max-w-3xl md:text-lg"> Как посчитать, сколько нужно материала, и выбрать подходящий. Все примеры на размерах наших товаров. </p>
            <ArticleList articles={getArticles()} />
        </div>
    )
}
