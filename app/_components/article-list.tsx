import Image from "next/image"
import Link from "next/link"
import { articleUrl, type Article } from "@/app/_lib/articles"

export default function ArticleList({ articles, headingLevel: Heading = 'h2' }: { articles: Article[]; headingLevel?: 'h2' | 'h3' }) {
    return (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {articles.map((article) => (
                <li key={article.slug}>
                    <Link href={articleUrl(article)} className="flex flex-col h-full rounded-3xl overflow-hidden bg-slate-200 md:hover:scale-105 duration-200">
                        <Image src={article.cover} width={800} height={589} alt="" sizes="(max-width: 767px) 266px, 360px" className="w-full aspect-[3/2] object-cover" />
                        <div className="p-4">
                            <div className="text-sm text-slate-600"> {article.category} </div>
                            <Heading className="mt-1 text-lg font-medium leading-snug"> {article.title} </Heading>
                        </div>
                    </Link>
                </li>
            ))}
        </ul>
    )
}
