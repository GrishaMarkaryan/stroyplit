'use client'

import Link from "next/link"
import Image from "next/image";
import icon from '@/app/_images/_photoSlider/иконка.webp'
import Contacts from "./contacts";
import { TiThMenu } from "react-icons/ti";
import { useState, useRef, useEffect } from "react";

const links = [
    { href: '/katalog/', name: 'Продукция' },
    { href: '/dostavka/', name: 'Доставка' },
    { href: '/stati/', name: 'Статьи' },
    { href: '/o-kompanii/', name: 'О компании' },
    { href: '/kontakty/', name: 'Контакты' },
]

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const headerRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const onPointerDown = (e: MouseEvent) => {
            if (!headerRef.current?.contains(e.target as Node)) setIsMenuOpen(false)
        }
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsMenuOpen(false)
        }
        document.addEventListener('mousedown', onPointerDown)
        document.addEventListener('keydown', onKeyDown)
        return () => {
            document.removeEventListener('mousedown', onPointerDown)
            document.removeEventListener('keydown', onKeyDown)
        }
    }, [])

    return (
        <header ref={headerRef} className="sticky top-0 z-50 flex w-full h-[66px] lg:h-24 justify-between items-center bg-slate-200">
            <button
                type="button"
                className="lg:hidden flex justify-center items-center w-12 h-12 ml-2"
                aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
                aria-expanded={isMenuOpen}
                aria-controls="main-menu"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
                <TiThMenu size={36} aria-hidden />
            </button>

            <Link href={'/'} onClick={() => setIsMenuOpen(false)} className="flex lg:ml-12 p-3 gap-2 items-center">
                <Image src={icon} alt="" height={42} />
                <span className="font-bold text-2xl"> СТРОЙПЛИТ </span>
            </Link>

            {/* Уравновешивает кнопку меню, чтобы логотип был по центру */}
            <div className="lg:hidden w-12 mr-2" />

            <nav
                id="main-menu"
                aria-label="Основное меню"
                className={`${isMenuOpen ? 'flex' : 'hidden'} lg:flex flex-col lg:flex-row absolute lg:static top-full inset-x-0 bg-slate-200 shadow-lg lg:shadow-none items-center lg:gap-4 min-[1400px]:gap-5 min-[1600px]:gap-8 min-[1800px]:gap-12 text-xl lg:text-base min-[1400px]:text-lg min-[1600px]:text-xl font-medium pb-4 lg:pb-0`}
            >
                {links.map(({ href, name }) => (
                    <Link key={href} href={href} onClick={() => setIsMenuOpen(false)} className="w-full lg:w-auto text-center py-3 whitespace-nowrap"> {name} </Link>
                ))}
            </nav>

            <Contacts />
        </header>
    )
}
