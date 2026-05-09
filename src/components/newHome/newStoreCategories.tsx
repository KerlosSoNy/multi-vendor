import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import NewStoreCard from "./newStoreCard";


export default function NewStoreCategories({ stores, title, description }: any) {
    const storeCategorisRef = useRef<any>(null);
    const { i18n } = useTranslation()

    useEffect(() => {
        return () => {
            if (storeCategorisRef.current) {
                storeCategorisRef.current.destroy();
            }
        };
    }, []);
    return (
        <div className="w-full h-[424px] lg:h-[524px] bg-main-color relative flex flex-col items-center justify-center overflow-hidden ">
            <img src="/images/new/backgrounds/newFooterBg.png" alt="Footer" className="absolute -bottom-2.5 left-0 w-full object-cover h-[130px] md:h-[175px] rotate-x-180" />
            <span className="text-[16px] text-white px-4 md:px-0">{title}</span>
            <span className="text-[24px] lg:text-[34px] px-4 md:px-0 font-bold text-white max-w-[616px] text-center mt-[8px]">{description}</span>
            <div className="flex flex-col items-center w-full ps-2 md:ps-0 max-w-[1660px]">
                <div className="flex flex-row w-full justify-center items-start mt-4 lg:mt-8 md:ps-[125px]">
                    <div className="flex flex-col justify-end items-end h-[146px] w-full">
                        <Swiper
                            modules={[Autoplay, Navigation]}
                            breakpoints={{
                                320: {
                                    slidesPerView: 1.2,
                                    spaceBetween: 8
                                },
                                768: {
                                    slidesPerView: 1.8,
                                    spaceBetween: 8
                                },
                                1020: {
                                    slidesPerView: 2.5,
                                    spaceBetween: 8
                                },
                                1280: {
                                    slidesPerView: 3.1,
                                    spaceBetween: 8
                                },
                                1440: {
                                    slidesPerView: 3.4,
                                    spaceBetween: 8,
                                },
                                1920: {
                                    slidesPerView: 4,
                                    spaceBetween: 16,
                                },
                                2440: {
                                    slidesPerView: 4,
                                    spaceBetween: 16,
                                },
                            }}
                            loop
                            id={`${i18n.language}-related-section-home`}
                            autoplay={{ delay: 3000 }}
                            onBeforeInit={(swiper) => {
                                if (i18n.language === 'ar') {
                                    swiper.changeLanguageDirection('rtl');
                                }
                            }}
                            className=" z-[2] relative w-full "
                            onSwiper={(swiper) => {
                                storeCategorisRef.current = swiper;
                            }}
                        >
                            {
                                [...stores, ...stores, ...stores].map((product: any, index: number) => (
                                    <SwiperSlide key={index} >
                                        <NewStoreCard product={product} />
                                    </SwiperSlide>
                                ))
                            }
                        </Swiper>

                    </div>
                </div>
                <div className="flex flex-row items-center gap-[6px] mt-[12px]">
                    <button
                        title="Next"
                        onClick={() => {
                            storeCategorisRef.current?.slideNext()
                        }}
                        className={`flex items-center justify-center rounded-full bg-[#fff] backdrop-blur-[10px] shadow-md focus:outline-none transition-colors w-[28px] h-[28px]  ${i18n.language === 'en' && 'rotate-y-180'}`}
                        aria-label="Next plan"
                    >
                        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path className="stroke-main-color" d="M1 6H15M15 6L10.029 1M15 6L10.029 11" stroke="#027FBF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <button
                        title="Prev"
                        onClick={() => {
                            storeCategorisRef.current?.slidePrev()
                        }}
                        className={`flex items-center justify-center rounded-full bg-[#fff]/50 backdrop-blur-[10px] shadow-md focus:outline-none transition-colors w-[24px] h-[24px] ${i18n.language === 'en' && 'rotate-y-180'}`}
                        aria-label="Previous plan"
                    >
                        <svg width="14" height="12" viewBox="0 0 14 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 6.00007H1M1 6.00007L5.26085 1.71436M1 6.00007L5.26085 10.2858" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    )
}
