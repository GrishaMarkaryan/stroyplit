'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import Image from "next/image"
import useEmblaCarousel from "embla-carousel-react"
import { FaChevronLeft, FaChevronRight } from "react-icons/fa"
import { IoClose } from "react-icons/io5"
import { photos } from "@/app/_data/gallery"

const AUTOPLAY_MS = 3000

const roundButton = "flex justify-center items-center w-12 h-12 shrink-0 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
// На телефоне стрелки стоят по бокам фото, на компьютере под ним
const arrowButton = `${roundButton} absolute top-1/2 -translate-y-1/2 md:static md:translate-y-0 bg-white text-slate-900 shadow hover:bg-cyan-700 hover:text-white`
const darkButton = `${roundButton} bg-white/15 text-white hover:bg-white/30`

// Номер текущего фото и клавиши ← → для обеих лент: на странице и на весь экран
function useCarousel(startIndex = 0) {
    const [ref, api] = useEmblaCarousel({ loop: true, startIndex })
    const [index, setIndex] = useState(startIndex)

    useEffect(() => {
        if (!api) return
        const onSelect = () => setIndex(api.selectedScrollSnap())
        api.on('select', onSelect)
        return () => { api.off('select', onSelect) }
    }, [api])

    const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'ArrowLeft') api?.scrollPrev()
        else if (e.key === 'ArrowRight') api?.scrollNext()
        else return
        e.preventDefault()
    }

    return { ref, api, index, onKeyDown }
}

// Загружаются только текущее фото и по два соседних с каждой стороны
const isNear = (i: number, index: number) => {
    const distance = Math.abs(i - index)
    return Math.min(distance, photos.length - distance) <= 2
}

export default function Slider() {
    const { ref, api, index, onKeyDown } = useCarousel()
    const rootRef = useRef<HTMLDivElement>(null)
    const [isVisible, setIsVisible] = useState(false)
    const [wasVisible, setWasVisible] = useState(false) // до слайдера долистали, можно грузить фото
    const [canAutoplay, setCanAutoplay] = useState(true)
    const [isHeld, setIsHeld] = useState(false) // фото тянут мышью или пальцем либо листают с клавиатуры
    const [openedAt, setOpenedAt] = useState<number | null>(null)

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setCanAutoplay(false)
        const observer = new IntersectionObserver(([entry]) => {
            setIsVisible(entry.isIntersecting)
            if (entry.isIntersecting) setWasVisible(true)
        }, { rootMargin: '200px' })
        if (rootRef.current) observer.observe(rootRef.current)
        return () => observer.disconnect()
    }, [])

    useEffect(() => {
        if (!api || !canAutoplay || isHeld || !isVisible || openedAt !== null) return
        const timer = setTimeout(() => api.scrollNext(), AUTOPLAY_MS)
        return () => clearTimeout(timer)
    }, [api, index, canAutoplay, isHeld, isVisible, openedAt])

    // Клик после перетаскивания Embla гасит сама
    const onPhotoClick = (i: number) => {
        if (i === index) setOpenedAt(i)
        else api?.scrollTo(i)
    }

    return (
        <div
            ref={rootRef}
            role="region"
            aria-roledescription="слайдер"
            aria-label="Фотографии продукции и производства"
            className="relative"
            onKeyDown={onKeyDown}
            onPointerDown={() => setIsHeld(true)}
            onPointerUp={() => setIsHeld(false)}
            onPointerCancel={() => setIsHeld(false)}
            onPointerLeave={() => setIsHeld(false)}
            onFocus={(e) => { if (e.target.matches(':focus-visible')) setIsHeld(true) }}
            onBlur={() => setIsHeld(false)}
        >
            <div ref={ref} className="overflow-hidden cursor-grab active:cursor-grabbing">
                <div className="flex touch-pan-y">
                    {photos.map(({ photo, title, text }, i) => (
                        <div key={title} className="shrink-0 basis-[80%] md:basis-[560px] px-1.5 md:px-3" aria-hidden={i !== index}>
                            <button
                                type="button"
                                tabIndex={i === index ? 0 : -1}
                                aria-label={`Открыть на весь экран: ${title}`}
                                onClick={() => onPhotoClick(i)}
                                className={`relative block w-full aspect-[4/3] md:aspect-[3/2] overflow-hidden rounded-3xl bg-slate-300 text-left transition duration-500 motion-reduce:transition-none focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-cyan-700 ${i === index ? '' : 'scale-[0.94]'}`}
                            >
                                {wasVisible && isNear(i, index) && <Image
                                    src={photo}
                                    alt={title}
                                    fill
                                    draggable={false}
                                    loading="eager"
                                    sizes="(max-width: 767px) 266px, 560px"
                                    className="object-cover"
                                />}
                                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 md:px-8 pt-20 pb-4 md:pb-7 text-white">
                                    <span className="block text-lg md:text-2xl font-semibold leading-snug"> {title} </span>
                                    {text && <span className="block text-sm md:text-base"> {text} </span>}
                                </span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div className="md:flex md:justify-center md:gap-4 md:mt-6">
                <button type="button" className={`${arrowButton} left-2`} aria-label="Предыдущее фото" onClick={() => api?.scrollPrev()}>
                    <FaChevronLeft size={18} className="mr-0.5" aria-hidden />
                </button>
                <button type="button" className={`${arrowButton} right-2`} aria-label="Следующее фото" onClick={() => api?.scrollNext()}>
                    <FaChevronRight size={18} className="ml-0.5" aria-hidden />
                </button>
            </div>

            {openedAt !== null && (
                <FullScreen
                    startIndex={openedAt}
                    onClose={(last) => { setOpenedAt(null); setIsHeld(false); api?.scrollTo(last, true) }}
                />
            )}
        </div>
    )
}

function FullScreen({ startIndex, onClose }: { startIndex: number; onClose: (lastIndex: number) => void }) {
    const { ref, api, index, onKeyDown } = useCarousel(startIndex)
    const dialogRef = useRef<HTMLDialogElement>(null)
    const { title, text } = photos[index]

    useEffect(() => {
        const dialog = dialogRef.current
        if (dialog && !dialog.open) dialog.showModal()
    }, [])

    const close = () => dialogRef.current?.close()

    return (
        <dialog
            ref={dialogRef}
            aria-label="Просмотр фотографий"
            onClose={() => onClose(index)}
            onKeyDown={(e) => { e.stopPropagation(); onKeyDown(e) }}
            className="m-0 w-screen h-dvh max-w-none max-h-none bg-black/90 text-white backdrop:bg-transparent"
        >
            <div className="flex flex-col h-full">
                <div className="flex justify-end p-3 md:p-5">
                    <button type="button" className={darkButton} aria-label="Закрыть" onClick={close}>
                        <IoClose size={28} aria-hidden />
                    </button>
                </div>

                <div ref={ref} className="grow min-h-0 overflow-hidden">
                    <div className="flex h-full touch-pan-y">
                        {photos.map(({ photo, title: alt }, i) => (
                            // Клик мимо фото закрывает просмотр
                            <div
                                key={alt}
                                className="shrink-0 basis-full h-full flex justify-center items-center px-3 md:px-24"
                                style={{ containerType: 'size' }}
                                aria-hidden={i !== index}
                                onClick={(e) => { if (e.target === e.currentTarget) close() }}
                            >
                                {isNear(i, index) && <Image
                                    src={photo}
                                    alt={alt}
                                    draggable={false}
                                    loading="eager"
                                    sizes="(max-width: 767px) 266px, 950px"
                                    className="h-auto rounded-lg"
                                    // Наибольший размер, при котором фото помещается целиком
                                    style={{ width: `min(100cqw, 100cqh * ${photo.width / photo.height})` }}
                                />}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex items-center justify-between gap-4 p-4 md:px-24 md:py-6">
                    <div aria-live="polite">
                        <div className="text-lg md:text-xl font-semibold"> {title} </div>
                        {text && <div className="text-sm md:text-base text-white/80"> {text} </div>}
                    </div>
                    <div className="flex gap-3">
                        <button type="button" className={darkButton} aria-label="Предыдущее фото" onClick={() => api?.scrollPrev()}>
                            <FaChevronLeft size={18} className="mr-0.5" aria-hidden />
                        </button>
                        <button type="button" className={darkButton} aria-label="Следующее фото" onClick={() => api?.scrollNext()}>
                            <FaChevronRight size={18} className="ml-0.5" aria-hidden />
                        </button>
                    </div>
                </div>
            </div>
        </dialog>
    )
}
