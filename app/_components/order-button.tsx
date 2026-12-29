import { RiWhatsappFill } from "react-icons/ri"
import { whatsappHref } from "@/app/_data/company"

export default function OrderButton({ className = '' }: { className?: string }) {
    return (
        <a
            href={whatsappHref}
            target="_blank"
            className={`flex justify-center items-center gap-5 border-2 rounded-3xl bg-green-500 text-white text-xl font-medium ${className}`}
        >
            Заказать
            <RiWhatsappFill size={35} color="white" aria-hidden />
        </a>
    )
}
