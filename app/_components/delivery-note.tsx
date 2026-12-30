import Link from "next/link"

export default function DeliveryNote() {
    return (
        <section>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4"> Доставка </h2>
            <p> Условия доставки согласовываются индивидуально. <Link href="/dostavka/" className="text-cyan-700 underline">Подробнее о доставке и самовывозе</Link> </p>
        </section>
    )
}
