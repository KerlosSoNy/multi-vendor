import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import ProductCard from "./Cards/ProductCard";
import axiosInstance from "../../../utils/axios/axsionInstance";

export default function BackToSchool({ products }: { products?: any }) {
    const { i18n, t } = useTranslation()
    const backTpSchoolSwiperRef = useRef<any>(null);
    const [, setMainProduct] = useState(products)

    const handleFavorite = async (id: number) => {
        await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/favorites`, {
            object_id: id,
            object_type: 'SupplierProduct'
        }).then(() => {
            const newArray: any = products.map((item: any) => {
                if (item.id === id) {
                    if (item.is_favorite) {
                        item.total_favourites -= 1
                    } else {
                        item.total_favourites += 1
                    }
                    item.is_favorite = !item.is_favorite
                    return item;
                } else {
                    return item;
                }
            })
            setMainProduct(newArray)
        })
    }

    useEffect(() => {
        return () => {
            if (backTpSchoolSwiperRef.current) {
                backTpSchoolSwiperRef.current.destroy();
            }
        };
    }, []);
    return (
        <div className="flex w-full flex-col items-center justify-center h-[480px] relative py-[17px] px-[120px]">
            <img src="/images/backgrounds/backToSchool.png" alt="Background" className="absolute top-0 left-0 object-cover w-full h-full" />
            <div className="w-full flex items-center justify-between flex-ro">
                <div className="flex flex-row items-center relative z-2">
                    <img src="/images/icons/dots.svg" alt="Dots" className="w-[42px] h-[98px]" />
                    <div className="flex flex-col ms-[17px]">
                        <span className="font-bold text-[24px] text-main-color">{t(`back_to_school`)}</span>
                        <span className="font-bold text-[40px] text-[#1f1f1f]">{t(`everything_needed_school`)}<span className="ms-2 text-main-color">{t(`in_one_place`)}</span></span>
                    </div>
                </div>
                <div className="flex flex-row items-center gap-[35px] relative z-3 bg-white/60 backdrop-blur-2xl w-fit h-fit p-1 rounded-full">
                    <button
                        title="Next"
                        onClick={() => backTpSchoolSwiperRef.current?.slideNext()}
                        className={`flex items-center justify-center rounded-full bg-main-color backdrop-blur-[10px] shadow-md hover:bg-gray-50/50 focus:outline-none transition-colors w-[27px] md:w-[47px] h-[27px] md:h-[47px] ${i18n.language === 'en' && 'rotate-y-180'}`}
                        aria-label="Next plan"
                    >
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.46875 13.4375L7.15625 14.125C7.46875 14.4062 7.9375 14.4062 8.21875 14.125L14.2812 8.03125C14.5938 7.75 14.5938 7.28125 14.2812 7L8.21875 0.90625C7.9375 0.625 7.4375 0.625 7.15625 0.90625L6.46875 1.59375C6.15625 1.90625 6.1875 2.375 6.46875 2.6875L10.25 6.25H1.25C0.84375 6.25 0.5 6.59375 0.5 7V8C0.5 8.4375 0.84375 8.75 1.25 8.75H10.25L6.46875 12.3438C6.1875 12.6562 6.15625 13.125 6.46875 13.4375Z" fill="white" />
                        </svg>
                    </button>
                    <button
                        title="Prev"
                        onClick={() => backTpSchoolSwiperRef.current?.slidePrev()}
                        className={`flex items-center justify-center rounded-full bg-main-color backdrop-blur-[10px] shadow-md hover:bg-gray-50/50 focus:outline-none transition-colors w-[27px] md:w-[47px] h-[27px] md:h-[47px] ${i18n.language === 'en' && 'rotate-y-180'}`}
                        aria-label="Previous plan"
                    >
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.5625 1.59375L7.875 0.90625C7.5625 0.625 7.09375 0.625 6.8125 0.90625L0.71875 6.96875C0.4375 7.28125 0.4375 7.75 0.71875 8.03125L6.8125 14.125C7.09375 14.4062 7.5625 14.4062 7.875 14.125L8.5625 13.4375C8.84375 13.125 8.84375 12.6562 8.5625 12.3438L4.78125 8.75H13.75C14.1875 8.75 14.5 8.4375 14.5 8V7C14.5 6.59375 14.1875 6.25 13.75 6.25H4.78125L8.5625 2.6875C8.84375 2.375 8.875 1.90625 8.5625 1.59375Z" fill="white" />
                        </svg>
                    </button>
                </div>
            </div>
            <div className="w-full ps-[15px] h-full mt-5">
                <Swiper
                    modules={[Autoplay, Navigation]}
                    spaceBetween={10}
                    slidesPerView={4.2}
                    id={`${i18n.language}-back-to-school`}
                    key={`${i18n.language}-back-to-school`}
                    autoplay={{ delay: 4500 }}
                    loop
                    onInit={(swiper) => {
                        if (i18n.language === 'ar') {
                            swiper.changeLanguageDirection('rtl');
                        }
                    }}
                    className="rounded-lg z-[2] relative w-full"
                    onSwiper={(swiper) => {
                        backTpSchoolSwiperRef.current = swiper;
                    }}
                >
                    {
                        [1, 2, 4, 5, 6, 7]?.map((_, index) => {
                            return (
                                <SwiperSlide key={`${index}-back-to-school`}>
                                    <ProductCard handleFavorite={handleFavorite} />
                                </SwiperSlide>
                            )
                        })
                    }
                </Swiper>
            </div>
        </div>
    )
}
