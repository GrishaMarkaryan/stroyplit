'use client'

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { company } from "@/app/_data/company"

type Ym = { (...args: unknown[]): void; a?: unknown[][]; l?: number }

const id = Number(company.metrikaId)

// Загружает Яндекс Метрику и отправляет цели phone_click и whatsapp_click.
export default function Analytics() {
    const pathname = usePathname()

    useEffect(() => {
        if (!id) return
        const w = window as unknown as { ym?: Ym }

        if (!w.ym) {
            const queue: Ym = (...args) => { (queue.a = queue.a || []).push(args) }
            queue.l = Date.now()
            w.ym = queue
            const script = document.createElement('script')
            script.async = true
            script.src = 'https://mc.yandex.ru/metrika/tag.js'
            document.head.appendChild(script)
            // defer: просмотры отправляет эффект ниже, в том числе при переходах без перезагрузки
            w.ym(id, 'init', { defer: true, clickmap: true, trackLinks: true, accurateTrackBounce: true })
        }

        const onClick = (e: MouseEvent) => {
            const href = (e.target as Element).closest?.('a')?.getAttribute('href') ?? ''
            if (href.startsWith('tel:')) w.ym?.(id, 'reachGoal', 'phone_click')
            if (href.startsWith('https://wa.me/')) w.ym?.(id, 'reachGoal', 'whatsapp_click')
        }
        document.addEventListener('click', onClick)
        return () => document.removeEventListener('click', onClick)
    }, [])

    useEffect(() => {
        if (id) (window as unknown as { ym?: Ym }).ym?.(id, 'hit', window.location.href)
    }, [pathname])

    return null
}
