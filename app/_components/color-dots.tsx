import type { Color, Variant } from "@/app/_data/products"

// Оттенки подобраны по фотографиям товара
const hex: Record<Color, string> = { 'серый': '#8f8f8f', 'красный': '#b0594b', 'коричневый': '#6b4c42' }

export default function ColorDots({ variants }: { variants: Variant[] }) {
    return (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 my-2">
            <div className="flex gap-1.5" aria-hidden>
                {variants.map(({ color }) => color && (
                    <span key={color} title={color} style={{ backgroundColor: hex[color] }} className="w-6 h-6 rounded-full border-2 border-white shadow" />
                ))}
            </div>
            <span className="text-sm">
                {variants.length} цвета
                <span className="sr-only">: {variants.map((v) => v.color).join(', ')}</span>
            </span>
        </div>
    )
}
