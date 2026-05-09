import { useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/swiper-bundle.css";
import { Link } from "react-router";
import New from "../home/Stores/components/New";
import Stars from "../home/Stores/components/Stars";

export default function NewCarouselCategories({ categories }: any) {
    const scrollContainerRef: any = useRef(null);
    const { i18n, t } = useTranslation()

    useEffect(() => {
        return () => {
            if (scrollContainerRef.current) {
                scrollContainerRef.current.destroy();
            }
        };
    }, []);

    const handleNext = () => {
        scrollContainerRef.current?.slideNext()
    };

    const handlePrev = () => {
        scrollContainerRef.current?.slidePrev()
    };

    return (
        <div className="w-full flex flex-col items-center px-7 md:px-8 xs:px-[50px] 2xl:px-[90px] gap-2 mb-5 mt-18">
            <div className="relative w-full  h-[380px] md:h-[380px] ">
                <Swiper
                    modules={[Autoplay]}
                    breakpoints={{
                        320: {
                            slidesPerView: 1,
                            spaceBetween: 10
                        },
                        768: {
                            slidesPerView: 2,
                            spaceBetween: 10
                        },
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 20
                        },
                        1280: {
                            slidesPerView: 4,
                            spaceBetween: 20
                        },
                        1440: {
                            slidesPerView: 4,
                            spaceBetween: 20
                        },
                        1920: {
                            slidesPerView: 5,
                            spaceBetween: 20
                        },
                        2240: {
                            slidesPerView: 7,
                            spaceBetween: 20
                        }
                    }}
                    loop={categories?.length > 4 ? true : false}
                    navigation
                    onInit={(swiper) => {
                        if (i18n.language === 'ar') {
                            swiper.changeLanguageDirection('rtl');
                        }
                    }}
                    onBeforeInit={(swiper) => {
                        if (i18n.language === 'ar') {
                            swiper.changeLanguageDirection('rtl');
                        }
                    }}
                    dir={i18n.language === "en" ? "ltr" : "rtl"}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 5000 }}
                    onSwiper={(swiper) => {
                        scrollContainerRef.current = swiper;
                    }}
                    className="w-full h-[380px] md:h-[380px]"
                >
                    {
                        categories.map((category: any, index: number) => {
                            return (
                                <SwiperSlide key={index}>
                                    <Link to={category?.children_count > 0 ? `/categories/${category?.slug}` : `/products-filters/${category?.slug}`} key={index} className="w-full  h-[380px] md:h-[380px] md:max-w-[302px] bg-white rounded-[10px] overflow-hidden relative flex flex-col items-start justify-end p-2.5">
                                        <img src={category?.thumb_image_url} alt=""
                                            className='absolute w-full h-full object-cover top-0 left-0 z-1' />
                                        <div className='absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#000000]/90 to-[#000000]/0 opacity-45 z-2' />
                                        <div className={`absolute bottom-[66px]  z-1000000000000 w-9 h-9 rounded-full p-1 border-2 border-main-color
                                             ${i18n.language === 'ar' ? "end-[24px] lg:end-[24px] xl:end-[23px] 2xl:end-[25px]" : "end-[30px] lg:end-[25px] xl:end-[24px] 2xl:end-[27px] rotate-y-180 "}`}>
                                            <div className="w-full h-full rounded-full bg-main-color flex flex-row items-center justify-center">
                                                <svg className="" width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M15 6H1M1 6L5.971 1M1 6L5.971 11" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </div>
                                        </div>
                                        <div className={`flex flex-col w-full h-auto rounded-[10px] bg-[#FFFFFF]/60 backdrop-blur-xl z-1000000  p-3  ${i18n.language === 'ar' ? 'product-clip-path' : 'product-clip-path-en'} `}>
                                            <div className="flex flex-row items-center gap-4">
                                                <div className="flex flex-row items-center">
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path className="fill-main-color" d="M11.7186 2.95466L10.3853 2.25466C9.21458 1.64066 8.62925 1.33333 7.99992 1.33333C7.37058 1.33333 6.78525 1.63999 5.61458 2.25466L5.40058 2.36733L11.3493 5.76666L14.0266 4.42666C13.5959 3.93866 12.9013 3.57399 11.7186 2.95333M14.4986 5.30933L11.8333 6.64266V8.66666C11.8333 8.79927 11.7806 8.92645 11.6868 9.02021C11.593 9.11398 11.4659 9.16666 11.3333 9.16666C11.2006 9.16666 11.0735 9.11398 10.9797 9.02021C10.8859 8.92645 10.8333 8.79927 10.8333 8.66666V7.14266L8.49992 8.30933V14.6027C8.97858 14.4833 9.52325 14.198 10.3853 13.7453L11.7186 13.0453C13.1526 12.2927 13.8699 11.9167 14.2686 11.24C14.6666 10.564 14.6666 9.722 14.6666 8.04V7.962C14.6666 6.69999 14.6666 5.91066 14.4986 5.30933ZM7.49992 14.6027V8.30933L1.50125 5.30933C1.33325 5.91066 1.33325 6.7 1.33325 7.96066V8.03866C1.33325 9.72199 1.33325 10.564 1.73125 11.24C2.12992 11.9167 2.84725 12.2933 4.28125 13.046L5.61458 13.7453C6.47658 14.198 7.02125 14.4833 7.49992 14.6027ZM1.97325 4.42733L7.99992 7.44066L10.2739 6.304L4.34992 2.91866L4.28125 2.95466C3.09925 3.57466 2.40392 3.93933 1.97325 4.428" />
                                                    </svg>
                                                    <span className="font-medium text-[16px] text-[#fff] ms-1 me-0.5">{category?.children_count}</span>
                                                    <span className="font-light text-[12px] text-[#fff]">{t('childCategories.section')}</span>
                                                </div>
                                                <div className="flex flex-row items-center">
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path className="fill-main-color" fillRule="evenodd" clipRule="evenodd" d="M5.61202 2.16667C5.79869 1.77333 6.20136 1.5 6.66669 1.5H9.33336C9.79869 1.5 10.2007 1.77333 10.388 2.16667C10.8434 2.17067 11.1987 2.19133 11.516 2.31533C11.8948 2.46351 12.2243 2.71534 12.4667 3.042C12.7114 3.37133 12.8267 3.79333 12.984 4.374L13.4787 6.18867L13.6654 6.74933L13.6814 6.76933C14.282 7.53867 13.996 8.68267 13.424 10.97C13.06 12.4253 12.8787 13.1527 12.336 13.5767C11.7934 14 11.0434 14 9.54335 14H6.45669C4.95669 14 4.20669 14 3.66402 13.5767C3.12136 13.1527 2.93936 12.4253 2.57602 10.97C2.00402 8.68267 1.71802 7.53867 2.31869 6.76933L2.33469 6.74933L2.52136 6.18867L3.01602 4.374C3.17402 3.79333 3.28936 3.37067 3.53336 3.04133C3.77584 2.71492 4.10529 2.46333 4.48402 2.31533C4.80136 2.19133 5.15602 2.17 5.61202 2.16667ZM5.61336 3.16867C5.17202 3.17333 4.99469 3.19 4.84802 3.24733C4.644 3.32712 4.46656 3.46274 4.33602 3.63867C4.21869 3.79667 4.14936 4.01733 3.95602 4.72867L3.57602 6.12133C4.25602 6 5.18536 6 6.45602 6H9.54335C10.8147 6 11.7434 6 12.4234 6.12L12.044 4.72733C11.8507 4.016 11.7814 3.79533 11.664 3.63733C11.5335 3.46141 11.356 3.32579 11.152 3.246C11.0054 3.18867 10.828 3.172 10.3867 3.16733C10.292 3.36656 10.1428 3.53488 9.9564 3.65276C9.76996 3.77064 9.55393 3.83325 9.33336 3.83333H6.66669C6.44619 3.83331 6.2302 3.7708 6.04378 3.65304C5.85735 3.53528 5.70811 3.36777 5.61336 3.16867Z" />
                                                    </svg>
                                                    <span className="font-medium text-[16px] text-[#fff] ms-1 me-0.5">{category?.products_count}</span>
                                                    <span className="font-light text-[12px] text-[#fff]">{t('childCategories.product')}</span>
                                                </div>
                                            </div>
                                            <span className='text-[11px] font-medium text-[#fff]/90 relative z-[2] line-clamp-1'>{category?.description}</span>

                                        </div>
                                        <div className='flex flex-row items-center justify-between w-[calc(100%-24px)] absolute top-[20px] left-1/2 -translate-x-1/2 z-2 gap-2.5'>
                                            <span className='font-medium text-[14px] text-white relative z-[2]'>{category?.name}</span>
                                            <div className="flex flex-row items-center gap-2 ">
                                                {category?.is_featured && <Stars />}
                                                {category?.is_new && <New />}
                                            </div>
                                        </div>
                                    </Link>
                                </SwiperSlide>
                            )
                        })
                    }
                </Swiper>
            </div>

            <div className={` flex justify-end flex-row w-full items-center md:mt-5 mx-auto md:mb-[34px] gap-[6px] ${i18n.language === 'ar' ? '' : '!flex-row-reverse'}`}>
                <button
                    title="Prev"
                    type="button"
                    onClick={handlePrev}
                    className="w-[24px] h-[24px] rounded-full bg-[#FF743C]/50 flex items-center justify-center cursor-pointer transition-all hover:bg-[#FF743C]/70"
                >
                    <svg width="14" height="12" viewBox="0 0 14 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 6.00007H13M13 6.00007L8.73915 1.71436M13 6.00007L8.73915 10.2858" stroke="white" strokeOpacity="0.8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
                <button
                    title="next"
                    type="button"
                    onClick={handleNext}
                    className="w-[28px] h-[28px] rounded-full bg-[#FF743C] flex items-center justify-center cursor-pointer transition-all hover:bg-[#FF743C]/80"
                >
                    <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 6H1M1 6L5.971 1M1 6L5.971 11" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            </div>
        </div>
    )
}