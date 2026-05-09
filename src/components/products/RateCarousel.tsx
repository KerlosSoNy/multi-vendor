import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

type CarouselItem = {
    date: string;
    name: string;
    rating: number;
    comment: string;
    avatarUrl: string;
};

type CarouselProps = {
    items: CarouselItem[];
};

const RateCarousel: React.FC<CarouselProps> = ({ items }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState<'left' | 'right'>('right');
    const { i18n } = useTranslation();

    const handlePrev = () => {
        setDirection('left');
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? items.length - 1 : prevIndex - 1));
    };

    const handleNext = () => {
        setDirection('right');
        setCurrentIndex((prevIndex) => (prevIndex === items.length - 1 ? 0 : prevIndex + 1));
    };

    // Auto-advance carousel every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            handleNext();
        }, 5000);
        return () => clearInterval(interval);
    }, [currentIndex]);

    const variants = {
        enter: (direction: 'left' | 'right') => ({
            x: direction === 'right' ? i18n.language === 'en' ? -1000 : 1000 : i18n.language === 'en' ? 1000 : -1000,
            opacity: 0
        }),
        center: {
            x: 0,
            opacity: 1
        },
        exit: (direction: 'left' | 'right') => ({
            x: direction === 'right' ? i18n.language === 'en' ? 1000 : -1000 : i18n.language === 'en' ? -1000 : 1000,
            opacity: 0
        })
    };

    const transition = {
        type: 'spring',
        stiffness: 300,
        damping: 30
    };

    return (
        <div className='w-fit h-fir relative px-10 overflow-hidden'>
            <div className="w-fit h-fit relative justify-center">
                <button
                    onClick={handlePrev}
                    title='Previous'
                    type='button'
                    className="w-[44px] h-[44px] rounded-full shrink-0 absolute top-1/2 -translate-y-1/2 -start-[25px] bg-white flex items-center justify-center shadow-[0px_0px_8.300000190734863px_0px_rgba(0,0,0,0.25)] z-10"
                >
                    <svg className={`${i18n.language === 'en' ? "" : "rotate-180"}`} width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_479_11467)">
                            <path fillRule="evenodd" clipRule="evenodd" d="M8.80542 12.2023C8.60986 12.0192 8.5 11.7709 8.5 11.512C8.5 11.2531 8.60986 11.0048 8.80542 10.8217L14.7065 5.29809C14.8028 5.20483 14.9179 5.13045 15.0451 5.07927C15.1724 5.0281 15.3093 5.00116 15.4478 5.00004C15.5863 4.99891 15.7237 5.02362 15.8519 5.07271C15.9801 5.12181 16.0965 5.19431 16.1945 5.28599C16.2924 5.37766 16.3699 5.48668 16.4223 5.60668C16.4748 5.72668 16.5012 5.85525 16.5 5.9849C16.4988 6.11455 16.47 6.24267 16.4153 6.3618C16.3606 6.48093 16.2812 6.58867 16.1815 6.67874L11.0179 11.512L16.1815 16.3453C16.3716 16.5294 16.4767 16.7761 16.4743 17.0321C16.4719 17.2881 16.3622 17.533 16.1688 17.714C15.9754 17.8951 15.7138 17.9977 15.4403 18C15.1668 18.0022 14.9033 17.9038 14.7065 17.7259L8.80542 12.2023Z" fill="#F15A29" />
                        </g>
                        <defs>
                            <clipPath id="clip0_479_11467">
                                <rect width="24" height="24" fill="white" transform="translate(0.5)" />
                            </clipPath>
                        </defs>
                    </svg>
                </button>
                <button
                    onClick={handleNext}
                    title='Next'
                    type='button'
                    className="w-[44px] h-[44px] rounded-full shrink-0 absolute top-1/2 -translate-y-1/2 -end-[25px] bg-white flex items-center justify-center shadow-[0px_0px_8.300000190734863px_0px_rgba(0,0,0,0.25)] z-10"
                >
                    <svg className={`${i18n.language === 'en' ? "rotate-180" : ""}`} width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_479_11467)">
                            <path fillRule="evenodd" clipRule="evenodd" d="M8.80542 12.2023C8.60986 12.0192 8.5 11.7709 8.5 11.512C8.5 11.2531 8.60986 11.0048 8.80542 10.8217L14.7065 5.29809C14.8028 5.20483 14.9179 5.13045 15.0451 5.07927C15.1724 5.0281 15.3093 5.00116 15.4478 5.00004C15.5863 4.99891 15.7237 5.02362 15.8519 5.07271C15.9801 5.12181 16.0965 5.19431 16.1945 5.28599C16.2924 5.37766 16.3699 5.48668 16.4223 5.60668C16.4748 5.72668 16.5012 5.85525 16.5 5.9849C16.4988 6.11455 16.47 6.24267 16.4153 6.3618C16.3606 6.48093 16.2812 6.58867 16.1815 6.67874L11.0179 11.512L16.1815 16.3453C16.3716 16.5294 16.4767 16.7761 16.4743 17.0321C16.4719 17.2881 16.3622 17.533 16.1688 17.714C15.9754 17.8951 15.7138 17.9977 15.4403 18C15.1668 18.0022 14.9033 17.9038 14.7065 17.7259L8.80542 12.2023Z" fill="#F15A29" />
                        </g>
                        <defs>
                            <clipPath id="clip0_479_11467">
                                <rect width="24" height="24" fill="white" transform="translate(0.5)" />
                            </clipPath>
                        </defs>
                    </svg>
                </button>

                <div className="relative w-[620px] h-[251px]">
                    <AnimatePresence custom={direction} mode='wait'>
                        <motion.div
                            key={currentIndex}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            // @ts-expect-error Type mismatch with framer-motion
                            transition={transition}
                            className="absolute w-full h-full rounded-[24px] flex flex-col border border-[#E5E7EB] px-[25px] py-[20px] bg-white"
                        >
                            <div className='flex flex-row items-end justify-between'>
                                <div className="flex flex-col">
                                    <span className='text-[24px] font-bold text-black'>{items[currentIndex].name}</span>
                                    <div className="flex items-center mt-1">
                                        {[...Array(5)].map((_, i) => (
                                            <svg
                                                key={i}
                                                className={`w-5 h-5 ${i < items[currentIndex].rating ? 'fill-[#FFC107]' : 'fill-gray-300'}`}
                                                width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M3.04 17.34L5.18 10.98L0.0200001 7.52H6.34L8.6 0.699999L10.9 7.52H17.18L12.02 10.98L14.2 17.34L8.6 13.28L3.04 17.34Z" />
                                            </svg>
                                        ))}
                                    </div>
                                </div>
                                <span className='text-[#666666] text-[16px]'>{items[currentIndex].date}</span>
                            </div>
                            <p className="mt-5 text-[16px] text-[#666666] font-[400]">{items[currentIndex].comment}</p>
                            <motion.img
                                src={items[currentIndex].avatarUrl}
                                alt="avatar"
                                className="w-[62px] h-[62px] rounded-full object-cover mt-2.5"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.2, type: 'spring' }}
                            />
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className='w-[319px] h-[9px] rounded-full bg-[#D9D9D9]/40 absolute left-1/2 -translate-x-1/2 bottom-[10px]'>
                    <div className='relative w-full h-full  rounded-full overflow-hidden flex flex-row'>
                        {items.map((_, index) => (
                            <motion.div
                                key={index}
                                className={`w-full h-[9px] cursor-pointer ${index === currentIndex ? 'bg-main-color' : 'bg-[#D9D9D9]'}`}
                                onClick={() => {
                                    setDirection(index > currentIndex ? 'right' : 'left');
                                    setCurrentIndex(index);
                                }}
                                whileHover={{ scale: 1.1 }}
                                transition={{ type: 'spring', stiffness: 400 }}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RateCarousel;