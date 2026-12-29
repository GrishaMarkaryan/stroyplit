import Link from "next/link"
import { absoluteUrl } from "@/app/_lib/seo"
import JsonLd from "./json-ld"

type Crumb = { name: string; href: string }

// Последний пункт — текущая страница, он выводится без ссылки
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
    const all = [{ name: 'Главная', href: '/' }, ...items]

    return (
        <nav aria-label="Навигационная цепочка" className="mx-7 mt-4 md:mx-24 text-sm text-gray-600">
            <ol className="flex flex-wrap gap-x-2">
                {all.map(({ name, href }, i) => (
                    <li key={href} className="flex gap-x-2">
                        {i > 0 && <span aria-hidden>/</span>}
                        {i < all.length - 1
                            ? <Link href={href} className="underline hover:text-black">{name}</Link>
                            : <span aria-current="page">{name}</span>}
                    </li>
                ))}
            </ol>
            <JsonLd data={{
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: all.map(({ name, href }, i) => ({
                    '@type': 'ListItem', position: i + 1, name, item: absoluteUrl(href),
                })),
            }} />
        </nav>
    )
}
