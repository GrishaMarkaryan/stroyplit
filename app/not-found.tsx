import Link from "next/link"
import { categories } from "./_data/products"
import { categoryUrl } from "./_lib/catalog"
import { mainPhone, phoneHref } from "./_data/company"

export const metadata = { title: 'Страница не найдена' }

export default function NotFound() {
    return (
        <div className="flex flex-col items-center gap-6 px-[10%] py-20 text-center text-xl">
            <h1 className="text-3xl font-medium"> Страница не найдена </h1>
            <p> Возможно, адрес изменился или в нём опечатка. Выберите раздел: </p>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
                {categories.map(({ slug, name }) => (
                    <Link key={slug} href={categoryUrl(slug)} className="py-1 underline"> {name} </Link>
                ))}
                <Link href="/" className="py-1 underline"> Главная </Link>
            </div>
            <p> Или позвоните: <a href={phoneHref(mainPhone)} className="whitespace-nowrap underline">{mainPhone}</a> </p>
        </div>
    )
}
