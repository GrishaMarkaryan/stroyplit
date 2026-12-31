import Link from "next/link"
import { MdLocationOn } from "react-icons/md"
import Breadcrumbs from "@/app/_components/breadcrumbs"
import PhoneList from "@/app/_components/phone-list"
import RouteLink from "@/app/_components/route-link"
import { company } from "@/app/_data/company"
import { products } from "@/app/_data/products"
import { formatNumber, palletWeightKg, productUrl } from "@/app/_lib/catalog"
import { contactLine, seo } from "@/app/_lib/seo"

export const metadata = seo({
    title: `Доставка и самовывоз плитки, бордюров, блоков и цемента — ${company.shortName}, Сергиев Посад`,
    description: `Самовывоз со склада: ${company.settlement}, ${company.street}. ${company.hours}. Доставка: Сергиев Посад, Хотьково, Пересвет, Краснозаводск, Богородское и рядом. ${contactLine}`,
    path: '/dostavka/',
})

export default function Dostavka() {
    return (
        <div className="mx-auto max-w-6xl px-4 py-6 md:py-8 flex flex-col gap-10 md:gap-14 md:text-lg">
            <div className="flex flex-col gap-5">
                <Breadcrumbs items={[{ name: 'Доставка', href: '/dostavka/' }]} />
                <h1 className="text-[28px] md:text-[40px] font-semibold leading-tight"> Доставка и самовывоз </h1>
            </div>

            <div className="grid md:grid-cols-2 gap-10 md:gap-16">
                <section>
                    <h2 className="text-2xl md:text-3xl font-semibold mb-4"> Доставка </h2>
                    <p> Условия и стоимость доставки согласовываем индивидуально. Чтобы мы посчитали её сразу, назовите: </p>
                    <ul className="list-disc pl-6 my-3 flex flex-col gap-1">
                        <li>что и сколько нужно;</li>
                        <li>адрес доставки;</li>
                        <li>сможет ли к месту подъехать грузовая машина;</li>
                        <li>нужна ли разгрузка.</li>
                    </ul>
                    <PhoneList className="text-green-700 py-1.5" />
                </section>

                <section>
                    <h2 className="text-2xl md:text-3xl font-semibold mb-4"> Самовывоз </h2>
                    <p> Весь товар в наличии на складе. </p>
                    <p className="mt-3"> {company.city}, {company.settlement}, {company.street} </p>
                    <p> {company.hours} </p>
                    <RouteLink className="mt-5" />
                </section>
            </div>

            <section>
                <h2 className="text-2xl md:text-3xl font-semibold mb-4"> Куда доставляем </h2>
                <ul className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-3 max-[379px]:text-sm">
                    {company.deliveryTowns.map((town) => (
                        <li key={town} className="flex items-center gap-1.5">
                            <MdLocationOn size={20} className="shrink-0 text-slate-500" aria-hidden /> {town}
                        </li>
                    ))}
                </ul>
                <p className="mt-4"> Если вашего населённого пункта нет в списке, позвоните: обсудим доставку. </p>
            </section>

            <section>
                <h2 className="text-2xl md:text-3xl font-semibold mb-2"> Сколько весит груз </h2>
                <p className="mb-4 max-w-3xl"> Поможет подобрать машину. Вес примерный, без самого поддона. Мешок цемента весит 50 кг. </p>
                <div className="rounded-lg border border-slate-200 bg-white px-3 min-[380px]:px-4 max-w-3xl">
                    <table className="w-full text-sm min-[380px]:text-base">
                        <thead>
                            <tr className="border-b border-slate-200 text-slate-600">
                                <th className="py-3 pr-3 text-left font-normal"> Товар </th>
                                <th className="py-3 px-2 text-right font-normal"> На поддоне </th>
                                <th className="py-3 pl-2 text-right font-normal"> Вес </th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.filter(palletWeightKg).map((p) => (
                                <tr key={p.slug} className="border-b border-slate-200 last:border-0">
                                    <td className="py-3 pr-3"> <Link href={productUrl(p)} className="hover:text-cyan-700 underline underline-offset-4 decoration-slate-300"> {p.name} </Link> </td>
                                    <td className="py-3 px-2 text-right whitespace-nowrap"> {p.pallet} {p.unit} </td>
                                    <td className="py-3 pl-2 text-right whitespace-nowrap font-medium"> {formatNumber(palletWeightKg(p))} кг </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    )
}
