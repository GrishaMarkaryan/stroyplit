'use client'

import { useState } from "react"
import type { Color, Product } from "@/app/_data/products"
import { calculate, parseAmount } from "@/app/_lib/calculator"
import { formatNumber } from "@/app/_lib/catalog"

const plural = (n: number, one: string, few: string, many: string) => {
  const form = new Intl.PluralRules('ru').select(n)
  return form === 'one' ? one : form === 'few' ? few : many
}

const labels: Record<Product['unit'], string> = {
  'м²': 'Площадь, м²',
  'шт': 'Количество, шт',
  'мешок': 'Количество мешков',
}

export default function Calculator({ product, price, color }: { product: Product; price: number; color?: Color }) {
  const { unit, pallet, category } = product
  const isArea = unit === 'м²'
  const [text, setText] = useState(isArea ? '40' : '10')
  const [reserve, setReserve] = useState(5)

  const amount = parseAmount(text)
  const result = amount && calculate(product, price, amount, isArea ? reserve : 0)

  const rows: [string, string][] = []
  if (result) {
    const { quantity, pieces, fullPallets, rest, weightKg } = result
    if (isArea) rows.push(['Плитки с запасом', `${formatNumber(quantity)} м²`], ['Это', `${formatNumber(pieces)} шт`])
    else rows.push(['Количество', `${formatNumber(quantity)} ${unit === 'мешок' ? plural(quantity, 'мешок', 'мешка', 'мешков') : 'шт'}`])
    if (pallet) {
      const full = fullPallets > 0 && `${formatNumber(fullPallets)} ${plural(fullPallets, 'полный', 'полных', 'полных')}`
      rows.push(['Поддоны', [full, rest > 0 && `${formatNumber(rest)} ${unit}`].filter(Boolean).join(' + ')])
    }
    if (weightKg) rows.push(['Вес, примерно', `${formatNumber(weightKg)} кг`])
  }

  return (
    <section>
      <h2 className="text-2xl md:text-3xl font-semibold mb-4"> Рассчитать заказ </h2>
      <div className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col gap-4">
        <div className="flex flex-wrap gap-4">
          <label className="flex flex-col gap-1 grow basis-36">
            <span className="text-sm text-slate-600"> {labels[unit]} </span>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              inputMode={isArea ? 'decimal' : 'numeric'}
              maxLength={7}
              aria-invalid={!amount}
              aria-describedby="calc-hint"
              className="w-full rounded-lg border border-slate-400 px-3 py-2.5 text-lg"
            />
          </label>
          {isArea && (
            <label className="flex flex-col gap-1 grow basis-36">
              <span className="text-sm text-slate-600"> Запас на подрезку </span>
              <select
                value={reserve}
                onChange={(e) => setReserve(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-400 bg-white px-3 py-2.5 text-lg"
              >
                {[0, 5, 10].map((n) => <option key={n} value={n}>{n}%</option>)}
              </select>
            </label>
          )}
        </div>

        {category === 'bordyur' && <p className="text-sm text-slate-600"> Один бордюр — 1 метр длины. </p>}

        <div aria-live="polite">
          {result ? (
            <>
              <dl>
                {rows.map(([name, value]) => (
                  <div key={name} className="flex justify-between gap-4 py-1.5">
                    <dt className="text-slate-600"> {name} </dt>
                    <dd className="text-right font-medium"> {value} </dd>
                  </div>
                ))}
                <div className="flex justify-between items-baseline gap-4 mt-2 pt-3 border-t border-slate-200">
                  <dt> Стоимость{color && `, ${color}`} </dt>
                  <dd className="text-2xl font-semibold whitespace-nowrap"> {formatNumber(result.sum)} ₽ </dd>
                </div>
              </dl>
              <p id="calc-hint" className="mt-2 text-sm text-slate-600"> Без доставки. Расчёт предварительный, точную сумму назовёт менеджер. </p>
            </>
          ) : (
            <p id="calc-hint" className="text-red-700"> Введите число больше нуля, например {isArea ? '40 или 12,5' : '10'}. </p>
          )}
        </div>
      </div>
    </section>
  )
}
