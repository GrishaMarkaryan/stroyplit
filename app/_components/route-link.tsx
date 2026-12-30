import { FaRoute } from "react-icons/fa"
import { company } from "@/app/_data/company"

export default function RouteLink({ className = '' }: { className?: string }) {
    const { lat, lon } = company.geo
    return (
        <a
            href={`https://yandex.ru/maps/?rtext=~${lat},${lon}&rtt=auto`}
            target="_blank"
            className={`inline-flex items-center gap-3 rounded-3xl bg-slate-900 hover:bg-slate-700 px-6 py-3 text-lg font-medium text-white transition-colors ${className}`}
        >
            <FaRoute size={20} className="shrink-0" aria-hidden />
            Построить маршрут в Яндекс картах
            <span className="sr-only"> в Яндекс Картах </span>
        </a>
    )
}
