import { Swiper } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/swiper-bundle.css";
import { useTranslation } from "react-i18next";
import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CustomPagination = ({
    totalSlides,
    activeIndex,
    onDotClick
}: {
    totalSlides: number,
    activeIndex: number,
    onDotClick: (index: number) => void
}) => {
    const { i18n } = useTranslation();
    return (
        <div className={`flex justify-center gap-0.5 md:gap-1 lg:gap-2 mt-4 absolute bottom-5 left-1/2 -translate-x-1/2  z-[100000000000000000000000000000] ${i18n.language === "ar" ? "flex-row-reverse" : "flex-row"}`}>
            {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                    aria-label={`Go to slide ${index + 1}`}
                    type="button"
                    key={index}
                    onClick={() => onDotClick(index)}
                    className={`w-1 md:w-2 2xl:w-3 h-1 md:h-2 2xl:h-3 rounded-full transition-all focus:outline-none ${activeIndex === index ? "bg-main-color dark:bg-main w-4 md:w-8 2xl:w-10 duration-300 transition-all" : "bg-white"}`}
                />
            ))}
        </div>
    );
};

const CustomArrows = ({
    onPrev,
    onNext,
    isRTL
}: {
    onPrev: () => void,
    onNext: () => void,
    isRTL: boolean
}) => {
    return (
        <>
            {/* Left Arrow */}
            <button
                aria-label="Previous slide"
                type="button"
                onClick={isRTL ? onNext : onPrev}
                className="absolute top-1/2 left-2 md:left-4 -translate-y-1/2 z-[100] 
                           w-8 h-8 md:w-10 md:h-10 2xl:w-12 2xl:h-12 
                           flex items-center justify-center 
                           bg-black/10 hover:bg-black/30 
                           text-white rounded-full 
                           transition-all duration-300 
                           focus:outline-none"
            >
                <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            {/* Right Arrow */}
            <button
                aria-label="Next slide"
                type="button"
                onClick={isRTL ? onPrev : onNext}
                className="absolute top-1/2 right-2 md:right-4 -translate-y-1/2 z-[100] 
                           w-8 h-8 md:w-10 md:h-10 2xl:w-12 2xl:h-12 
                           flex items-center justify-center 
                           bg-black/10 hover:bg-black/30 
                           text-white rounded-full 
                           transition-all duration-300 
                           focus:outline-none"
            >
                <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
        </>
    );
};


export default function Carousel({ children, id }: any) {
    const { i18n } = useTranslation()
    const [activeIndex, setActiveIndex] = useState(0);
    const swiperRef = useRef<any>(null);

    const handleSlideChange = (swiper: any) => {
        setActiveIndex(swiper.realIndex);
    };

    const handleDotClick = (index: number) => {
        if (swiperRef.current) {
            swiperRef.current.slideToLoop(index);
        }
    };

    const handlePrev = () => {
        if (swiperRef.current) {
            swiperRef.current.slidePrev();
        }
    };

    const handleNext = () => {
        if (swiperRef.current) {
            swiperRef.current.slideNext();
        }
    };

    const totalSlides = React.Children.count(children);
    const isRTL = i18n.language === "ar";

    return (
        <div className="relative">
            <Swiper
                modules={[Autoplay]}
                spaceBetween={20}
                slidesPerView={1}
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
                loop
                id={id || "bannar-content"}
                className="rounded-lg z-[2]"
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={handleSlideChange}
            >
                <div style={{ direction: i18n.language === "en" ? "ltr" : "rtl" }}>
                    {children}
                </div>
            </Swiper>

            <CustomArrows
                onPrev={handlePrev}
                onNext={handleNext}
                isRTL={isRTL}
            />
            {/* Custom Dots */}
            <CustomPagination
                totalSlides={totalSlides}
                activeIndex={activeIndex}
                onDotClick={handleDotClick}
            />
        </div>
    )
}