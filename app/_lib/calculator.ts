import type { Product } from '@/app/_data/products'

const round = (n: number, digits: number) => Number(n.toFixed(digits))

// Понимает «40», «40,5» и «1 200». Всё остальное, включая ноль, — null
export function parseAmount(text: string) {
  const clean = text.replace(/\s/g, '').replace(',', '.')
  return /^\d+(\.\d+)?$/.test(clean) && Number(clean) > 0 ? Number(clean) : null
}

export function calculate({ unit, size, pallet, weightKg }: Product, price: number, amount: number, reservePercent = 0) {
  const isArea = unit === 'м²'
  const withReserve = round(amount * (1 + reservePercent / 100), 2)
  const quantity = isArea ? withReserve : Math.ceil(withReserve)

  let pieces = quantity
  if (isArea && size) {
    // Точное число плиток на м² по размеру: у «Квадрата» это 11,11, а не 11
    const [length, width] = size.split('×').map(Number)
    pieces = Math.ceil(round((quantity * 1_000_000) / (length * width), 4))
  }

  const fullPallets = pallet ? Math.floor(round(quantity / pallet, 6)) : 0
  return {
    quantity,
    pieces,
    fullPallets,
    rest: pallet ? round(quantity - fullPallets * pallet, 2) : 0, // сколько unit сверх полных поддонов
    weightKg: weightKg ? round(pieces * weightKg, 1) : null,
    sum: Math.round(quantity * price),
  }
}
