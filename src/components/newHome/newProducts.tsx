import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import { useEffect, useRef, useState } from "react";
import axiosInstance from "../../utils/axios/axsionInstance";
import { motion, AnimatePresence } from "framer-motion";
import NewProductCard from "./newProductCard";

export default function NewProducts({ products, title, description }: any) {
    const newProductRef = useRef<any>(null);
    const { i18n } = useTranslation()
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const [progress, setProgress] = useState<number>(0)
    const [totalSlides, setTotalSlides] = useState<number>(0)
    const [mainProducts, setMainProduct] = useState(products)

    useEffect(() => {
        setMainProduct(products)
    }, [products])

    useEffect(() => {
        return () => {
            if (newProductRef.current) {
                newProductRef.current.destroy();
            }
        };
    }, []);
    const handleFavorite = async (id: number) => {
        await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/favorites`, {
            object_id: id,
            object_type: 'SupplierProduct'
        }).then(() => {
            const newArray: any = mainProducts.map((item: any) => {
                if (item.supplier_product_id === id) {
                    if (item.product.is_favorite) {
                        item.likes_count -= 1
                        item.product.is_favorite = false
                    } else {
                        item.product.likes_count += 1
                        item.product.is_favorite = true
                    }
                    return item;
                } else {
                    return item;
                }
            })
            setMainProduct(newArray)
        })
    }

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                staggerChildren: 0.1
            }
        }
    };

    const titleVariants = {
        hidden: { opacity: 0, y: -20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };



    const progressBarVariants = {
        initial: { width: 0 },
        animate: {
            width: `${progress}%`,
            transition: { duration: 0.3, ease: "easeOut" }
        }
    };

    const numberVariants = {
        inactive: { scale: 0.8, opacity: 0.6 },
        active: {
            scale: 1,
            opacity: 1,
            transition: { duration: 0.3 }
        }
    };

    const [isMdScreen, setIsMdScreen] = useState(false);

    // Add this useEffect to track screen size
    useEffect(() => {
        const checkScreenSize = () => {
            setIsMdScreen(window.innerWidth >= 768);
        };

        // Initial check
        checkScreenSize();

        // Add event listener
        window.addEventListener('resize', checkScreenSize);

        // Cleanup
        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

    return (
        <motion.div
            className="flex flex-col items-center justify-center pb-10 md:pb-0 pt-10 lg:pt-[84px] px-[30] lg:px-[125px]"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            <motion.span
                className="text-[#FF743C] text-[16px] font-bold"
                variants={titleVariants}
            >
                {title}
            </motion.span>
            <motion.span
                className="text-[24px] font-bold text-[#1f1f1f] text-center max-w-[508px] mt-1.5"
                variants={titleVariants}
            >
                {description}
            </motion.span>
            <motion.div
                className="flex flex-col items-center w-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
            >
                <div className="flex flex-row px-4 md:px-0 w-full lg:w-[920px] xl:w-[1190px] justify-center items-center mt-4 lg:mt-8">
                    <div className="flex flex-col justify-end items-end pb-10 w-full mt-4">
                        <Swiper
                            modules={[Autoplay, Navigation]}
                            breakpoints={{
                                0: { slidesPerView: 1 },
                                768: { slidesPerView: "auto" },
                                1020: { slidesPerView: "auto" },
                                1440: { slidesPerView: 4 },
                            }}
                            id={`${i18n.language}-new-products-section-home`}
                            key={`${i18n.language}-new-products-section-home`}
                            autoplay={{ delay: 5000 }}
                            onBeforeInit={(swiper) => {
                                if (i18n.language === 'ar') {
                                    swiper.changeLanguageDirection('rtl');
                                }
                                setTotalSlides(swiper.slides.length);
                            }}
                            onInit={(swiper) => {
                                if (i18n.language === 'ar') {
                                    swiper.changeLanguageDirection('rtl');
                                }
                                setTotalSlides(swiper.slides.length);
                            }}
                            loop
                            initialSlide={2}
                            onSlideChange={(swiper) => {
                                setActiveIndex(swiper.realIndex);
                                const progressPercentage = ((swiper.realIndex + 1) / swiper.slides.length) * 100;
                                setProgress(progressPercentage);
                            }}
                            className="z-[2] w-full relative h-[650px]"
                            onSwiper={(swiper) => {
                                newProductRef.current = swiper;
                                setTotalSlides(swiper.slides.length);
                                const initialProgress = ((swiper.realIndex + 1) / swiper.slides.length) * 100;
                                setProgress(initialProgress);
                            }}
                        >
                            {mainProducts && mainProducts?.length > 0 && mainProducts?.map((product: any, index: number) => {
                                const isActive = isMdScreen && (activeIndex + 1) % mainProducts.length === index;
                                return (
                                    <SwiperSlide
                                        key={index}
                                        className={`
                                            ${!isMdScreen
                                                ? "w-full !h-[350px]"
                                                : isActive
                                                    ? "max-w-[260px] !z-[5] md:max-w-[330px] xl:!max-w-[380px] w-[260px] md:!w-[330px] xl:!w-[380px] !h-[300px] md:!h-[350px] xl:!h-[420px] shrink-0 lg:shadow-[-30px_44px_44px_0px_rgba(0,0,0,0.26)]"
                                                    : "mt-[50px] !max-w-[160px] md:!max-w-[200px] xl:!max-w-[270px] !w-[160px] md:!w-[200px] xl:!w-[270px] h-[150px] md:h-[180px] xl:h-[250px]"
                                            } 
                                        !overflow-visible
                                        `}
                                    >
                                        <NewProductCard
                                            handleFavorite={handleFavorite}
                                            product={product}
                                            isSmallScreen={!isMdScreen}
                                            index={index}
                                            isActive={isActive}
                                            activeIndex={activeIndex}
                                            products={mainProducts}
                                        />
                                    </SwiperSlide>
                                );
                            })}
                        </Swiper>
                    </div>
                </div>

                <motion.div
                    className="flex flex-row items-center justify-between w-full z-10 -mt-[380px] md:-mt-[310px] lg:-mt-[270px] px-3 md:px-10 lg:px-0"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                >
                    {/* Navigation Buttons */}
                    <div className="flex flex-row items-center gap-[10px]">
                        <button
                            title="Next"
                            onClick={() => newProductRef.current?.slideNext()}
                            className={`flex items-center justify-center rounded-full backdrop-blur-[10px] shadow-md focus:outline-none transition-colors border border-main-color w-[34px] h-[34px] ${i18n.language === 'en' && 'rotate-y-180'}`}
                            aria-label="Next plan"
                        >
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path className="fill-main-color" d="M3.30779 8.97716C3.19062 8.85996 3.1248 8.70102 3.1248 8.53529C3.1248 8.36956 3.19062 8.21062 3.30779 8.09341L6.40154 4.99966L3.30779 1.90591C3.19394 1.78804 3.13094 1.63016 3.13237 1.46629C3.13379 1.30242 3.19952 1.14566 3.3154 1.02978C3.43128 0.913898 3.58804 0.848167 3.75191 0.846744C3.91579 0.84532 4.07366 0.908316 4.19154 1.02217L7.72716 4.55779C7.84433 4.67499 7.91016 4.83394 7.91016 4.99966C7.91016 5.16539 7.84433 5.32433 7.72716 5.44154L4.19154 8.97716C4.07433 9.09433 3.91539 9.16016 3.74966 9.16016C3.58394 9.16016 3.42499 9.09433 3.30779 8.97716Z" fill="#027FBF" />
                            </svg>
                        </button>

                        <button
                            title="Prev"
                            onClick={() => newProductRef.current?.slidePrev()}
                            className={`flex items-center justify-center rounded-full border border-[#C6C7C8] w-[34px] h-[34px] backdrop-blur-[10px] shadow-md focus:outline-none transition-colors ${i18n.language === 'en' && 'rotate-y-180'}`}
                            aria-label="Previous plan"
                        >
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M6.69221 8.97716C6.80938 8.85996 6.8752 8.70102 6.8752 8.53529C6.8752 8.36956 6.80938 8.21062 6.69221 8.09341L3.59846 4.99966L6.69221 1.90591C6.80606 1.78804 6.86906 1.63016 6.86763 1.46629C6.86621 1.30242 6.80048 1.14566 6.6846 1.02978C6.56872 0.913898 6.41196 0.848167 6.24809 0.846744C6.08421 0.84532 5.92634 0.908316 5.80846 1.02217L2.27284 4.55779C2.15567 4.67499 2.08984 4.83394 2.08984 4.99966C2.08984 5.16539 2.15567 5.32433 2.27284 5.44154L5.80846 8.97716C5.92567 9.09433 6.08461 9.16016 6.25034 9.16016C6.41606 9.16016 6.57501 9.09433 6.69221 8.97716Z" fill="#C6C7C8" />
                            </svg>
                        </button>
                    </div>

                    <div className="flex flex-row items-center">
                        <div className="flex-1 rotate-180 mx-4 md:mx-8">
                            <div className="w-[160px] md:w-[221px] bg-[#D9D9D9] h-1 overflow-hidden">
                                <motion.div
                                    className="bg-[#F15A29] h-full rounded-full"
                                    initial="initial"
                                    animate="animate"
                                    // @ts-expect-error type Missing
                                    variants={progressBarVariants}
                                />
                            </div>
                        </div>

                        <div className="flex flex-row-reverse items-center gap-2 md:gap-3">
                            <AnimatePresence mode="sync">
                                {Array.from({ length: totalSlides }).map((_, index) => (
                                    <motion.span
                                        key={index}
                                        className={`transition-colors ${index === activeIndex
                                            ? "text-[#222222] text-[32px] md:text-[44px] font-bold"
                                            : "text-[#525252]/60 text-[16px] md:text-[24px] font-medium"
                                            }`}
                                        variants={numberVariants}
                                        initial="inactive"
                                        animate={index === activeIndex ? "active" : "inactive"}
                                    >
                                        {index + 1}
                                    </motion.span>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    )
}