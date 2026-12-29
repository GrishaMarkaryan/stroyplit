import Image from "next/image"
import type { Variant } from "@/app/_data/products"

export default function Colors({ variants, unit, selected, onSelect }: {
    variants: Variant[];
    unit: string;
    selected: Variant;
    onSelect: (variant: Variant) => void;
}) {
    if (variants.length === 1) return <div> Цвет: {selected.color} </div>

    return (
        <div>
            <div className="mb-2"> Цвет: <span className="font-medium">{selected.color}</span> </div>
            <div className="grid grid-cols-3 gap-2 md:gap-3 md:max-w-sm">
                {variants.map((variant) => (
                    <button
                        key={variant.color}
                        type="button"
                        aria-pressed={variant === selected}
                        onClick={() => onSelect(variant)}
                        className={`flex flex-col items-center rounded-lg border-2 bg-white p-2 transition-colors ${variant === selected ? 'border-cyan-700' : 'border-slate-200 hover:border-slate-400'}`}
                    >
                        <Image src={variant.photo} alt="" sizes="64px" className="w-16 h-14 object-contain" />
                        <span className="text-sm"> {variant.color} </span>
                        <span className="text-sm font-semibold whitespace-nowrap"> {variant.price} ₽/{unit} </span>
                    </button>
                ))}
            </div>
        </div>
    )
}
