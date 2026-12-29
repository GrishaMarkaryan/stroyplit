import Production from "@/app/_components/production"
import { company } from "@/app/_data/company"
import { contactLine, seo } from "@/app/_lib/seo"

export const metadata = seo({
    title: `Каталог продукции: плитка, бордюры, блоки, цемент — ${company.shortName}`,
    description: `Каталог ${company.shortName}: тротуарная плитка, бордюры, пескоцементные блоки и цемент М500 в Сергиевом Посаде. ${contactLine}`,
    path: '/katalog/',
})

export default function Katalog() {
    return <Production title="Каталог продукции" headingLevel="h1" />
}
