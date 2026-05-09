import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/swiper-bundle.css";
import { Link } from "react-router";
import axiosInstance from "../../utils/axios/axsionInstance";
import { showToast } from "../../utils/redux/slices/toast";
import type { AppDispatch, RootState } from "../../utils/redux/store";
import { useDispatch, useSelector } from "react-redux";

export default function NewStores({ mainSlides, title, description }: any) {
    const [activeCardIndex, setActiveCardIndex] = useState(0);
    const [direction, setDirection] = useState<number>(0);
    const [realIndex, setRealIndex] = useState(0);
    const newStoresRef: any = useRef(null);
    const { i18n, t } = useTranslation()
    const [isAnimating, setIsAnimating] = useState(false);
    const [progress, setProgress] = useState<number>(0)
    const [slides, setSlides] = useState<any[]>(mainSlides);
    const Token = useSelector((state: RootState) => state?.tokenSlice.token);
    const dispatch = useDispatch<AppDispatch>();
    useEffect(() => {
        return () => {
            if (newStoresRef.current) {
                newStoresRef.current.destroy();
            }
        };
    }, []);

    const handleNext = () => {
        if (isAnimating) return;
        newStoresRef.current?.slidePrev()
        setDirection(-1);
    };

    const handlePrev = () => {
        if (isAnimating) return;
        newStoresRef.current?.slideNext()
        setDirection(1);
    };
    const progressBarVariants = {
        initial: { width: 0 },
        animate: {
            width: `${progress}%`,
            transition: { duration: 0.3, ease: "easeOut" }
        }
    };

    const handleFollowStore = async () => {
        if (Token) {
            await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/markets/follow`, {
                market_id: slides[activeCardIndex]?.id,
            }).then(() => {
                if (slides[activeCardIndex].is_followed) {
                    dispatch(showToast(t("product_details.unfollow_store"), "success"))
                } else {
                    dispatch(showToast(t("product_details.followed_store_success"), "success"))
                }
                setSlides((prevSlides: any) => prevSlides.map((s: any) => (s.id === slides[activeCardIndex].id ? { ...s, is_followed: !s.is_followed } : s)))
                slides[activeCardIndex] = { ...slides[activeCardIndex], is_followed: !slides[activeCardIndex].is_followed }
            })
        } else {
            dispatch(showToast(t("product_details.login_first"), "error"))
        }
    }

    return (
        <div className="h-fit md:h-[495px] lg:h-[596px] w-full bg-[#E4E4E5] relative z-2 flex flex-col md:flex-row justify-center  py-[40px] 2xl:px-[125px]">
            <div className="flex  flex-col md:flex-row items-center w-full md:max-w-[calc(100%-24px)] xl:max-w-[1190px] px-6 md:px-0">
                <div className="w-full md:w-[350px] lg:w-[410px] h-[450px] lg:h-[516px] shrink-0 relative overflow-hidden" >
                    <AnimatePresence initial={false} custom={direction}>
                        <motion.div
                            key={activeCardIndex}
                            className="absolute w-full h-full"
                            variants={
                                {
                                    enter: () => {
                                        return {
                                            scale: 0.8,
                                            x: direction < 0 ? i18n.language === 'ar' ? 800 : -800 : i18n.language === 'ar' ? -800 : 800,
                                            opacity: 0,
                                        };
                                    },
                                    center: {
                                        scale: 1,
                                        zIndex: 1,
                                        x: 0,
                                        opacity: 1,
                                    },
                                    exit: () => {
                                        return {
                                            scale: 0.8,
                                            zIndex: 0,
                                            x: direction > 0 ? i18n.language === 'ar' ? -800 : 800 : i18n.language === 'ar' ? 800 : -800,
                                            opacity: 0,
                                        };
                                    },
                                }
                            }
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: { type: "spring", stiffness: 300, damping: 30 },
                                opacity: { duration: 0.2 }
                            }}
                            drag="x"
                            onAnimationStart={() => setIsAnimating(true)}
                            onAnimationComplete={() => {
                                setDirection(0)
                                setIsAnimating(false)
                            }}
                            dragConstraints={{ left: 0, right: 0 }}
                        >
                            {/* <img src={slides[activeCardIndex]?.coverImage} alt="Category Image" className="w-full h-full object-cover  " draggable={false} /> */}
                            <img src={slides[activeCardIndex]?.cover_photo || '/images/new/backgrounds/frame.png'} alt="Category Image" className="w-full h-full object-cover  " draggable={false} />
                            <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-b from-[#000000] via-[#00000000] to-[#000000]  opacity-70" />
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="flex flex-col absolute top-[26px] start-4">
                                <div className="flex flex-row items-center gap-[10px]">
                                    <motion.img
                                        className="max-w-[85px] max-h-[40px]"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.2 }}
                                        src={slides[activeCardIndex].logo_thumb}
                                    />
                                    <div className="flex flex-row items-center gap-[2px] h-[22px] rounded-[6px] bg-[#FFF7DB]/30 backdrop-blur-[34px] ps-1.5 pe-[3px]">
                                        <span className="text-white text-[12px] font-semibold">{slides[activeCardIndex]?.average_rating}</span>
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M5.91788 3.49691C6.73684 2.02778 7.14632 1.29321 7.75852 1.29321C8.37071 1.29321 8.78019 2.02778 9.59915 3.49691L9.81103 3.877C10.0437 4.29448 10.1601 4.50322 10.3415 4.64095C10.523 4.77868 10.7489 4.8298 11.2008 4.93205L11.6123 5.02515C13.2026 5.38497 13.9978 5.56488 14.1869 6.17323C14.3761 6.78159 13.834 7.41549 12.7499 8.68328L12.4694 9.01128C12.1613 9.37155 12.0072 9.55168 11.9379 9.77453C11.8686 9.99739 11.8919 10.2377 11.9385 10.7184L11.9809 11.156C12.1448 12.8475 12.2268 13.6933 11.7315 14.0693C11.2362 14.4453 10.4917 14.1025 9.0027 13.4169L8.61747 13.2395C8.19434 13.0447 7.98278 12.9473 7.75852 12.9473C7.53426 12.9473 7.32269 13.0447 6.89956 13.2395L6.51433 13.4169C5.02532 14.1025 4.28081 14.4453 3.78553 14.0693C3.29025 13.6933 3.37221 12.8475 3.53612 11.156L3.57853 10.7184C3.62511 10.2377 3.6484 9.99739 3.5791 9.77453C3.5098 9.55168 3.35575 9.37155 3.04767 9.01128L2.76718 8.68329C1.683 7.41549 1.14091 6.78159 1.33009 6.17323C1.51927 5.56488 2.31443 5.38497 3.90475 5.02515L4.31619 4.93205C4.7681 4.8298 4.99406 4.77868 5.17549 4.64095C5.35692 4.50322 5.47328 4.29448 5.70601 3.877L5.91788 3.49691Z" fill="#FFC700" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="flex flex-row items-center gap-[14px] mt-3">
                                    <div className="flex flex-col items-center justify-center">
                                        <span className="text-[20px] font-extrabold text-white font-sans">{slides[activeCardIndex]?.warehouse_stocks_count}</span>
                                        <span className="text-[14px] font-light text-white -mt-1">{t(`newStores.product`)}</span>
                                    </div>
                                    <div className="w-[1px] h-[33px] bg-white" />
                                    <div className="flex flex-col items-center justify-center">
                                        <span className="text-[20px] font-extrabold text-white font-sans">{slides[activeCardIndex]?.followers_count}</span>
                                        <span className="text-[14px] font-light text-white -mt-1">{t(`newStores.follower`)}</span>
                                    </div>
                                </div>
                            </motion.div>

                            <div className={`absolute bottom-4 start-4 w-[calc(100%-32px)] ${i18n.language === 'ar' ? "max-w-[285px]" : ""}`}>

                                <div className="flex flex-col relative w-full h-full">
                                    <motion.p
                                        className="text-[#fff] text-[14px] leading-relaxed max-w-[80%] line-clamp-2"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 }}
                                    >
                                        {slides[activeCardIndex].description}
                                    </motion.p>
                                    <div className="flex flex-row items-center gap-2 mt-2.5">
                                        <button onClick={() => {
                                            handleFollowStore()
                                        }} type="button" title="Add to favorite" className="flex text-[14px] text-white flex-row items-center gap-1.5 bg-main-color h-[34px] rounded-full px-2.5">
                                            <svg width="15" height="16" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M9.46191 4.22998C10.5521 4.22998 11.4264 4.2297 12.1055 4.32568C12.807 4.42569 13.392 4.64068 13.8271 5.14307C14.2621 5.64462 14.3938 6.2602 14.3994 6.97607C14.4042 7.66962 14.2885 8.54675 14.1445 9.64014L13.8525 11.8569C13.7398 12.7112 13.6484 13.4033 13.5068 13.9448C13.3588 14.5079 13.1411 14.9758 12.7324 15.3374C12.3237 15.6989 11.8375 15.8556 11.2656 15.9292C10.7161 15.9996 10.0256 15.9995 9.17383 15.9995H5.22656C4.37473 15.9995 3.6843 15.9996 3.13477 15.9292C2.56359 15.8556 2.07578 15.699 1.66699 15.3374C1.25836 14.9758 1.04055 14.5079 0.892578 13.9448C0.751009 13.4033 0.660619 12.7119 0.547852 11.8569L0.255859 9.64014C0.111865 8.54651 -0.00479982 7.66889 0 6.97607C0.00484068 6.25941 0.138928 5.64442 0.573242 5.14209C1.00842 4.64053 1.59338 4.42568 2.29492 4.32568C2.97403 4.22974 3.84836 4.22998 4.93848 4.22998H9.46191Z" fill="white" />
                                                <path d="M4.68708 0H9.71249C9.88049 0 10.0085 8.41933e-08 10.1205 0.0120003C10.5035 0.0546094 10.8674 0.202009 11.1721 0.437996C11.4768 0.673982 11.7105 0.989419 11.8476 1.34963H2.55195C2.68904 0.989419 2.92278 0.673982 3.22749 0.437996C3.53219 0.202009 3.89606 0.0546094 4.27909 0.0120003C4.39109 8.41933e-08 4.51908 0 4.68708 0ZM3.10393 2.00004C2.10237 2.00004 1.2816 2.67205 1.00801 3.56327L0.991211 3.61927C1.2776 3.52327 1.57519 3.45927 1.87758 3.41687C2.65595 3.30567 3.63911 3.30567 4.78067 3.30567H9.74289C10.8844 3.30567 11.8676 3.30567 12.6452 3.41687C12.9476 3.45927 13.2452 3.52247 13.5332 3.61927L13.5164 3.56327C13.242 2.67205 12.4212 2.00004 11.4204 2.00004H3.10393Z" fill="white" />
                                            </svg>
                                            {slides[activeCardIndex].is_followed ? t(`newStores.unFollow`) : t(`newStores.followStore`)}
                                        </button>
                                        <Link to={`/store/${slides[activeCardIndex].slug}`} type="button" title="Add to favorite" className="flex text-[14px] text-[#222222] flex-row items-center gap-1.5 bg-[#fff] h-[34px] rounded-full px-3">
                                            {t(`newStores.visitStore`)}
                                            <svg className={`${i18n.language === 'en' ? "rotate-y-180" : ""}`} width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M6.69221 8.97716C6.80938 8.85996 6.8752 8.70102 6.8752 8.53529C6.8752 8.36956 6.80938 8.21062 6.69221 8.09341L3.59846 4.99966L6.69221 1.90591C6.80606 1.78804 6.86906 1.63016 6.86763 1.46629C6.86621 1.30241 6.80048 1.14566 6.6846 1.02978C6.56872 0.913897 6.41196 0.848166 6.24809 0.846743C6.08421 0.845319 5.92634 0.908316 5.80846 1.02216L2.27284 4.55779C2.15567 4.67499 2.08984 4.83394 2.08984 4.99966C2.08984 5.16539 2.15567 5.32433 2.27284 5.44154L5.80846 8.97716C5.92567 9.09433 6.08461 9.16016 6.25034 9.16016C6.41606 9.16016 6.57501 9.09433 6.69221 8.97716Z" fill="#222222" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
                <div className="flex flex-col items-center w-full mt-6 md:mt-0 md:w-[calc(100%-(350px+44px))] lg:w-[calc(100%-438px+24px)]">
                    <span className="text-[#FF743C] text-[16px] md:ms-2">{title}</span>
                    <span className="mt-1.5 max-w-[508px] text-[16px] 2md:text-[20px] md:ms-4 lg:text-[24px] font-bold text-center text-[#222222]">{description}</span>
                    <div className="relative w-full md:w-[490px] lg:w-[550px] xl:w-[808px] mt-6 md:mt-[60px]">
                        <Swiper
                            modules={[Autoplay]}
                            breakpoints={{
                                320: {
                                    slidesPerView: slides.length > 2 ? 2 : 1,
                                    spaceBetween: 10
                                },
                                768: {
                                    slidesPerView: slides.length > 2 ? 2 : 1,
                                    spaceBetween: 4
                                },
                                1020: {
                                    slidesPerView: slides.length > 2 ? 2 : 1,
                                    spaceBetween: 16
                                },
                                1280: {
                                    slidesPerView: slides.length > 3 ? 3 : 2,
                                    spaceBetween: 16
                                },
                                1440: {
                                    slidesPerView: slides.length > 4 ? 4 : 3,
                                    spaceBetween: 16
                                }
                            }}
                            loop
                            navigation
                            onSlideChange={(swiper) => {
                                if (!isAnimating) {
                                    setActiveCardIndex(swiper.realIndex);
                                }
                                const progressPercentage = ((swiper.realIndex + 1) / swiper.slides.length) * 100;
                                setProgress(progressPercentage);
                                setRealIndex(swiper.realIndex);
                            }}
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
                                newStoresRef.current = swiper;
                                const initialProgress = ((swiper.realIndex + 1) / swiper.slides.length) * 100;
                                setProgress(initialProgress);
                                setRealIndex(swiper.realIndex);
                            }}
                            className="z-[2] h-[190px] md:h-[190px]"
                        >
                            {
                                slides.map((card: any, index: number) => {
                                    return (
                                        <SwiperSlide key={index}>
                                            <motion.div
                                                layout
                                                className={` overflow-hidden w-full md:w-[200px] 2md:w-[240px] 2xl:w-full h-[190px] flex-col items-center justify-center relative cursor-pointer group flex`}
                                                onClick={() => {
                                                    if (!isAnimating) {
                                                        setActiveCardIndex(index);
                                                    }
                                                }}
                                                whileTap={{ scale: 0.98 }}
                                                initial={{ opacity: 0, scale: 0.7 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.7 }}
                                                transition={{
                                                    duration: 0.3,
                                                    layout: { type: "spring", stiffness: 300, damping: 30 }
                                                }}
                                            >
                                                {/* <img src={card.coverImage} alt="Category Image" className="w-full h-full absolute top-0 left-0 object-cover transition-transform duration-300 " /> */}
                                                <img src={card?.cover_photo || '/images/new/backgrounds/frame.png'} alt="Category Image" className="w-full h-full absolute top-0 left-0 object-cover transition-transform duration-300 " />
                                                <div className="absolute top-0 left-0 h-full w-full bg-[#000000]/40" />
                                                <div className="absolute top-0 left-0 w-full h-full justify-center p-2.5 flex flex-row items-center">
                                                    <img src={card.logo_thumb} alt={card.name} className="max-w-[85px] max-h-[40px]" />
                                                </div>
                                            </motion.div>
                                        </SwiperSlide>
                                    )
                                })
                            }
                        </Swiper>
                        <div className="w-full md:ps-[80px] 2md:ps-[50px] lg:ps-[44px] flex flex-row mt-7 justify-between items-center">
                            <div className="flex flex-row items-center  gap-[6px]">
                                <div className={`${i18n.language === 'en' && "rotate-y-180"}`}>
                                    <button
                                        title="Prev"
                                        type="button"
                                        onClick={handlePrev}
                                        disabled={isAnimating}
                                        className="w-[34px] h-[34px] rounded-full border border-main-color flex items-center justify-center cursor-pointer transition-all hover:border-main-color/70"
                                    >
                                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path className="fill-main-color" d="M3.30779 8.97716C3.19062 8.85996 3.1248 8.70102 3.1248 8.53529C3.1248 8.36956 3.19062 8.21062 3.30779 8.09341L6.40154 4.99966L3.30779 1.90591C3.19394 1.78804 3.13094 1.63016 3.13237 1.46629C3.13379 1.30242 3.19952 1.14566 3.3154 1.02978C3.43128 0.913898 3.58804 0.848167 3.75191 0.846744C3.91579 0.84532 4.07366 0.908316 4.19154 1.02217L7.72716 4.55779C7.84433 4.67499 7.91016 4.83394 7.91016 4.99966C7.91016 5.16539 7.84433 5.32433 7.72716 5.44154L4.19154 8.97716C4.07433 9.09433 3.91539 9.16016 3.74966 9.16016C3.58394 9.16016 3.42499 9.09433 3.30779 8.97716Z" fill="#027FBF" />
                                        </svg>
                                    </button>
                                </div>
                                <div className={`${i18n.language === 'en' && "rotate-y-180"}`}>
                                    <button
                                        title="next"
                                        type="button"
                                        onClick={handleNext}
                                        disabled={isAnimating}
                                        className="w-[34px] h-[34px] rounded-full border border-[#C6C7C8] flex items-center justify-center cursor-pointer transition-all hover:border-[#C6C7C8]/80"
                                    >
                                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6.69221 8.97716C6.80938 8.85996 6.8752 8.70102 6.8752 8.53529C6.8752 8.36956 6.80938 8.21062 6.69221 8.09341L3.59846 4.99966L6.69221 1.90591C6.80606 1.78804 6.86906 1.63016 6.86763 1.46629C6.86621 1.30242 6.80048 1.14566 6.6846 1.02978C6.56872 0.913898 6.41196 0.848167 6.24809 0.846744C6.08421 0.84532 5.92634 0.908316 5.80846 1.02217L2.27284 4.55779C2.15567 4.67499 2.08984 4.83394 2.08984 4.99966C2.08984 5.16539 2.15567 5.32433 2.27284 5.44154L5.80846 8.97716C5.92567 9.09433 6.08461 9.16016 6.25034 9.16016C6.41606 9.16016 6.57501 9.09433 6.69221 8.97716Z" fill="#C6C7C8" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <div className="flex flex-row items-end md:me-10 2md:me-0">
                                <span className="font-medium font-sans text-[#222222]/80 text-[14px]">
                                    {slides.length <= 9 ? `0${slides.length}` : slides.length}
                                </span>
                                <div className="flex-1 rotate-180 mb-1 mx-3">
                                    <div className="w-[150px] lg:w-[221px] bg-[#D9D9D9] h-1 overflow-hidden">
                                        <motion.div
                                            className="bg-[#F15A29] h-full rounded-full"
                                            initial="initial"
                                            animate="animate"
                                            // @ts-expect-error type Missing
                                            variants={progressBarVariants}
                                        />
                                    </div>
                                </div>
                                <span className="font-medium font-sans text-[#222222]/80 text-[14px]">
                                    {realIndex + 1 <= 9 ? `0${realIndex + 1}` : realIndex + 1}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}


