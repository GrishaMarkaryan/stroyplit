import { FaCircle } from "react-icons/fa";
import type { Color, Variant } from "@/app/_data/products"

const cssColor: Record<Color, string> = { 'серый': 'gray', 'красный': 'red', 'коричневый': 'brown' }

export default function Colors({ variants, selected, onSelect }: {
    variants: Variant[];
    selected: Variant;
    onSelect: (variant: Variant) => void;
}) {
    return (
        <div className="flex gap-3 mt-3">
            {variants.map((variant) => variant.color && (
                <button
                    key={variant.color}
                    type="button"
                    aria-label={`Цвет: ${variant.color}`}
                    aria-pressed={variant === selected}
                    onClick={() => onSelect(variant)}
                >
                    <FaCircle color={cssColor[variant.color]} size={35} aria-hidden />
                </button>
            ))}
        </div>
    )
}
