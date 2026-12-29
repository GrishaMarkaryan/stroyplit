'use client'
import Image, { StaticImageData } from "next/image"
import Slider from "react-slick";
import Modal from 'react-modal';
import { useState, useEffect } from "react";

import bochkeq from '@/app/_images/_photoSlider/bochkeq.webp'
import poezd from '@/app/_images/_photoSlider/поезд.webp'
import photo1 from '@/app/_images/_photoSlider/1.webp'
import photo2 from '@/app/_images/_photoSlider/2.webp'
import photo3 from '@/app/_images/_photoSlider/3.webp'
import photo4 from '@/app/_images/_photoSlider/4.webp'
import photo5 from '@/app/_images/_photoSlider/5.webp'
import photo6 from '@/app/_images/_photoSlider/6.webp'
import photo7 from '@/app/_images/_photoSlider/7.webp'

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './slider.css'


export default function SliderImages() {
    const [modalIsOpen, setModalIsOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState<StaticImageData | null>(null);

    useEffect(() => {
        const appElement = document.getElementById('__next');
        if (appElement) {
            console.log('Setting app element to #__next');
            Modal.setAppElement('#__next');
        } else {
            console.warn('No element found with ID #__next, setting app element to body');
            Modal.setAppElement('body');
        }
    }, []);

    const openModal = (image: StaticImageData) => {
        setSelectedImage(image);
        setModalIsOpen(true);
    };

    const closeModal = () => {
        setModalIsOpen(false);
        setSelectedImage(null);
    };

    const settings = {
        dots: true,
        infinite: true,
        autoplay: true,
        speed: 500,
        autoplaySpeed: 3000,
        slidesToShow: 3,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding: '40px',
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    centerPadding: '20px',
                }
            },
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    centerPadding: '20px',
                }
            },
            {
                breakpoint: 1280,
                settings: {
                    slidesToShow: 3,
                    centerPadding: '20px',
                }
            }
        ]
    };

    const images = [
        { photo: bochkeq, alt: 'Цементные силосы' },
        { photo: poezd, alt: 'Железнодорожный вагон-хоппер' },
        { photo: photo1, alt: 'Серые бордюры на поддонах' },
        { photo: photo2, alt: 'Поддоны с серыми бордюрами на складе' },
        { photo: photo3, alt: 'Коричневые бордюры на поддонах' },
        { photo: photo4, alt: 'Красная тротуарная плитка «Кирпичик» на поддонах' },
        { photo: photo5, alt: 'Серые бордюры, сложенные на поддонах' },
        { photo: photo6, alt: 'Серая тротуарная плитка «Квадрат» на поддоне' },
        { photo: photo7, alt: 'Красная тротуарная плитка «Квадрат» на поддоне' },
    ];

    return (
        <div>
            <Slider {...settings} className="px-0 md:px-5 mx-3 md:mx-5">
                {images.map(({ photo, alt }, index) => {
                    return (
                        <div key={index} onClick={() => openModal(photo)} className="">
                            <Image src={photo} alt={alt} sizes="(max-width: 767px) 266px, 33vw" height={800} className="p-5 cursor-pointer" />

                        </div>
                    )
                })}

            </Slider>

            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
                contentLabel="Image Modal"
                className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-75"
                overlayClassName="fixed inset-0 bg-black bg-opacity-50"
            >
                <div className="relative mt-[120px] mb-[30px]">
                    <button onClick={closeModal} className="absolute top-0 right-0 m-4 text-white text-5xl">×</button>
                    {selectedImage && (
                        <Image src={selectedImage} height={500} alt="Увеличенное фото" className="max-w-full max-h-full" />
                    )}
                </div>
            </Modal>

        </div>
    )
}