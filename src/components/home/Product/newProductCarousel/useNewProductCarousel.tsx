import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";



export function useNewProductCarousel({ slides }: { slides: any[] }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [startY, setStartY] = useState(0);
    const [currentX, setCurrentX] = useState(0);
    const [isVerticalScroll, setIsVerticalScroll] = useState(false);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);
    const touchStartTime = useRef(0);
    const { i18n } = useTranslation();
    const dragThreshold = 50;
    const centerIndex = slides.length <= 3 ? 1 : 2;

    function getSlideClasses(index: number) {
        const totalSlides = slides.length;

        if (totalSlides === 1) {
            return 'w-[266px] h-[389px] shrink-0 flex flex-col items-end rounded-[20px] border-[3px] border-main-color';
        }

        if (totalSlides === 2) {
            if (index === 0) {
                return 'w-[266px] h-[389px] shrink-0 flex flex-col items-end rounded-[20px] border-[3px] border-main-color';
            } else {
                return 'w-[266px] h-[389px] shrink-0 flex flex-col items-end rounded-[20px] border-[3px] border-main-color';
            }
        }

        if (totalSlides === 3) {
            if (index === 1) {
                return 'w-[266px] h-[389px] shrink-0 flex flex-col items-end rounded-[20px] border-[3px] border-main-color';
            } else if (index === 0) {
                return `w-[237px] h-[347px] shrink-0 flex flex-col items-end rounded-[20px] border-[3px] border-main-color`;
            } else {
                return `w-[237px] h-[347px] shrink-0 flex flex-col items-end rounded-[20px] border-[3px] border-main-color`;
            }
        }

        // Default case for 4+ slides
        if (index === 2) {
            return 'w-[306px] px-[20px] h-[389px] shrink-0 flex flex-col items-end rounded-[20px] ';
        } else if (index === 1) {
            return `w-[237px] h-[347px] shrink-0 flex flex-col items-end rounded-[20px] border-[3px] border-main-color`;
        } else if (index === 3) {
            return `w-[237px] h-[347px] shrink-0 flex flex-col items-end rounded-[20px] border-[3px] border-main-color`;
        } else if (index === 0) {
            return `w-[213px] h-[311px] shrink-0 flex flex-col items-end rounded-[20px] border-[3px] border-main-color`;
        } else {
            return `w-[213px] h-[311px] shrink-0 flex flex-col items-end rounded-[20px] border-[3px] border-main-color`;
        }
    }
    // function getTitleClasses(index: number) {
    //     const totalSlides = slides.length;

    //     if (totalSlides === 1) {
    //         return 'text-[18px] font-bold text-white';
    //     }

    //     if (totalSlides === 2) {
    //         if (index === 0) {
    //             return 'text-[18px] font-bold text-white';
    //         } else {
    //             return 'text-[18px] font-bold text-white';
    //         }
    //     }

    //     if (totalSlides === 3) {
    //         if (index === 1) {
    //             return 'text-[18px] font-bold text-white';
    //         } else if (index === 0) {
    //             return `text-[16px] font-bold text-white`;
    //         } else {
    //             return `text-[16px] font-bold text-white`;
    //         }
    //     }

    //     // Default case for 4+ slides
    //     if (index === 2) {
    //         return 'text-[18px] font-bold text-white';
    //     } else if (index === 1) {
    //         return `text-[16px] font-bold text-white`;
    //     } else if (index === 3) {
    //         return `text-[16px] font-bold text-white`;
    //     } else if (index === 0) {
    //         return `text-[14px] font-bold text-white`;
    //     } else {
    //         return `wtext-[14px] font-bold text-white`;
    //     }
    // }
    // function getDescriptionClasses(index: number) {
    //     const totalSlides = slides.length;

    //     if (totalSlides === 1) {
    //         return 'text-[11px]  text-white/90';
    //     }

    //     if (totalSlides === 2) {
    //         if (index === 0) {
    //             return 'text-[11px]  text-white/90';
    //         } else {
    //             return 'text-[11px]  text-white/90';
    //         }
    //     }

    //     if (totalSlides === 3) {
    //         if (index === 1) {
    //             return 'text-[11px]  text-white/90';
    //         } else if (index === 0) {
    //             return 'text-[10px]  text-white/90';
    //         } else {
    //             return 'text-[10px]  text-white/90';
    //         }
    //     }

    //     // Default case for 4+ slides
    //     if (index === 2) {
    //         return 'text-[11px]  text-white/90';
    //     } else if (index === 1) {
    //         return 'text-[10px]  text-white/90';
    //     } else if (index === 3) {
    //         return 'text-[10px]  text-white/90';
    //     } else if (index === 0) {
    //         return 'text-[9px]  text-white/90';
    //     } else {
    //         return 'text-[9px]  text-white/90';
    //     }
    // }
    // function getPriceClasses(index: number) {
    //     const totalSlides = slides.length;

    //     if (totalSlides === 1) {
    //         return 'font-bold text-[24px] text-white';
    //     }

    //     if (totalSlides === 2) {
    //         if (index === 0) {
    //             return 'font-bold text-[24px] text-white';
    //         } else {
    //             return 'font-bold text-[24px] text-white';
    //         }
    //     }

    //     if (totalSlides === 3) {
    //         if (index === 1) {
    //             return 'font-bold text-[24px] text-white';
    //         } else if (index === 0) {
    //             return 'font-bold text-[21px] text-white';
    //         } else {
    //             return 'font-bold text-[21px] text-white';
    //         }
    //     }

    //     // Default case for 4+ slides
    //     if (index === 2) {
    //         return 'font-bold text-[24px] text-white';
    //     } else if (index === 1) {
    //         return 'font-bold text-[21px] text-white';
    //     } else if (index === 3) {
    //         return 'font-bold text-[21px] text-white';
    //     } else if (index === 0) {
    //         return 'font-bold text-[18px] text-white';
    //     } else {
    //         return 'font-bold text-[18px] text-white';
    //     }
    // }
    // function getDiscountClasses(index: number) {
    //     const totalSlides = slides.length;

    //     if (totalSlides === 1) {
    //         return 'font-bold text-[18px] text-[#F61515] line-through ms-3';
    //     }

    //     if (totalSlides === 2) {
    //         if (index === 0) {
    //             return 'font-bold text-[18px] text-[#F61515] line-through ms-3';
    //         } else {
    //             return 'font-bold text-[18px] text-[#F61515] line-through ms-3';
    //         }
    //     }

    //     if (totalSlides === 3) {
    //         if (index === 1) {
    //             return 'font-bold text-[18px] text-[#F61515] line-through ms-3';
    //         } else if (index === 0) {
    //             return 'font-bold text-[16px] text-[#F61515] line-through ms-2';
    //         } else {
    //             return 'font-bold text-[16px] text-[#F61515] line-through ms-2';
    //         }
    //     }

    //     // Default case for 4+ slides
    //     if (index === 2) {
    //         return 'font-bold text-[18px] text-[#F61515] line-through ms-3';
    //     } else if (index === 1) {
    //         return 'font-bold text-[16px] text-[#F61515] line-through ms-2';
    //     } else if (index === 3) {
    //         return 'font-bold text-[16px] text-[#F61515] line-through ms-2';
    //     } else if (index === 0) {
    //         return 'font-bold text-[14px] text-[#F61515] line-through ms-1.5';
    //     } else {
    //         return 'font-bold text-[14px] text-[#F61515] line-through ms-1.5';
    //     }
    // }
    // function getRateClasses(index: number) {
    //     const totalSlides = slides.length;

    //     if (totalSlides === 1) {
    //         return 'text-[13px]';
    //     }

    //     if (totalSlides === 2) {
    //         if (index === 0) {
    //             return 'text-[13px]';
    //         } else {
    //             return 'text-[13px]';
    //         }
    //     }

    //     if (totalSlides === 3) {
    //         if (index === 1) {
    //             return 'text-[13px]';
    //         } else if (index === 0) {
    //             return 'text-[11px]';
    //         } else {
    //             return 'text-[11px]';
    //         }
    //     }

    //     // Default case for 4+ slides
    //     if (index === 2) {
    //         return 'text-[13px]';
    //     } else if (index === 1) {
    //         return 'text-[11px]';
    //     } else if (index === 3) {
    //         return 'text-[11px]';
    //     } else if (index === 0) {
    //         return 'text-[9px]';
    //     } else {
    //         return 'text-[9px]';
    //     }
    // }
    // function getStarClasses(index: number) {
    //     const totalSlides = slides.length;

    //     if (totalSlides === 1) {
    //         return 'w-[18px] h-[18px]';
    //     }

    //     if (totalSlides === 2) {
    //         if (index === 0) {
    //             return 'w-[18px] h-[18px]';
    //         } else {
    //             return 'w-[18px] h-[18px]';
    //         }
    //     }

    //     if (totalSlides === 3) {
    //         if (index === 1) {
    //             return 'w-[18px] h-[18px]';
    //         } else if (index === 0) {
    //             return 'w-[16px] h-[16px]';
    //         } else {
    //             return 'w-[16px] h-[16px]';
    //         }
    //     }

    //     // Default case for 4+ slides
    //     if (index === 2) {
    //         return 'w-[18px] h-[18px]';
    //     } else if (index === 1) {
    //         return 'w-[16px] h-[16px]';
    //     } else if (index === 3) {
    //         return 'w-[16px] h-[16px]';
    //     } else if (index === 0) {
    //         return 'w-[14px] h-[14px]';
    //     } else {
    //         return 'w-[14px] h-[14px]';
    //     }
    // }
    // Under the hood
    function getClasses(elementType: 'title' | 'average_count' | 'description' | 'price' | 'discount' | 'rate' | 'star', index: number, totalSlides: number) {
        // Common patterns
        const centerSlide = totalSlides === 3 ? 1 : 2;
        const isCenterSlide = index === centerSlide;
        const isAdjacentSlide = index === centerSlide - 1 || index === centerSlide + 1;

        switch (elementType) {
            case 'title':
                if (totalSlides === 1) return 'text-[18px] font-bold text-white';
                if (totalSlides === 2) return 'text-[18px] font-bold text-white';
                if (isCenterSlide) return 'text-[18px] font-bold text-white';
                if (isAdjacentSlide) return 'text-[16px] font-bold text-white';
                return 'text-[14px] font-bold text-white';

            case 'description':
                if (totalSlides === 1) return 'text-[11px] text-white/90';
                if (totalSlides === 2) return 'text-[11px] text-white/90';
                if (isCenterSlide) return 'text-[11px] text-white/90';
                if (isAdjacentSlide) return 'text-[10px] text-white/90';
                return 'text-[9px] text-white/90';

            case 'price':
                if (totalSlides === 1) return 'font-bold text-[24px] text-white';
                if (totalSlides === 2) return 'font-bold text-[24px] text-white';
                if (isCenterSlide) return 'font-bold text-[24px] text-white';
                if (isAdjacentSlide) return 'font-bold text-[21px] text-white';
                return 'font-bold text-[18px] text-white';

            case 'discount':
                if (totalSlides === 1) return 'font-bold text-[18px] text-[#F61515] line-through ms-3';
                if (totalSlides === 2) return 'font-bold text-[18px] text-[#F61515] line-through ms-3';
                if (isCenterSlide) return 'font-bold text-[18px] text-[#F61515] line-through ms-3';
                if (isAdjacentSlide) return 'font-bold text-[16px] text-[#F61515] line-through ms-2';
                return 'font-bold text-[14px] text-[#F61515] line-through ms-1.5';

            case 'rate':
                if (totalSlides === 1) return 'text-[13px]';
                if (totalSlides === 2) return 'text-[13px]';
                if (isCenterSlide) return 'text-[13px]';
                if (isAdjacentSlide) return 'text-[11px]';
                return 'text-[9px]';

            case 'star':
                if (totalSlides === 1) return 'w-[18px] h-[18px]';
                if (totalSlides === 2) return 'w-[18px] h-[18px]';
                if (isCenterSlide) return 'w-[18px] h-[18px]';
                if (isAdjacentSlide) return 'w-[16px] h-[16px]';
                return 'w-[14px] h-[14px]';

            case 'average_count':
                if (totalSlides === 1) return 'text-[13px]';
                if (totalSlides === 2) return 'text-[13px]';
                if (isCenterSlide) return 'text-[13px]';
                if (isAdjacentSlide) return 'text-[11px]';
                return 'text-[9px]';

            default:
                return '';
        }
    }
    function getImageClasses(index: number) {
        const totalSlides = slides.length;

        if (totalSlides === 1) {
            return 'max-w-[165px] h-[93px]';
        }

        if (totalSlides === 2) {
            if (index === 0) {
                return `max-w-[165px] h-[93px]`;
            } else {
                return `max-w-[165px] h-[93px]`;
            }
        }

        if (totalSlides === 3) {
            if (index === 1) { // Center slide when 3 items
                return 'max-w-[165px] h-[93px]';
            } else if (index === 0) {
                return `max-w-[197px] h-[111px] rounded-[12px]`;
            } else {
                return `max-w-[197px] h-[111px] rounded-[12px]`;
            }
        }

        // Default case for 4+ slides
        if (index === 2) {
            return 'max-w-[165px] h-[93px]';
        } else if (index === 1) {
            return `max-w-[197px] h-[111px] rounded-[12px]`;
        } else if (index === 3) {
            return `max-w-[197px] h-[111px] rounded-[12px]`;
        } else if (index === 0) {
            return `max-w-[133px] h-[75px] rounded-[8px]`;
        } else {
            return `max-w-[133px] h-[75px] rounded-[8px]`;
        }
    }


    const displayedSlides = () => {
        const totalSlides = slides.length;
        if (totalSlides === 0) return [];
        if (totalSlides === 1) {
            return [{
                ...slides[0],
                originalIndex: 0
            }];
        }
        if (totalSlides === 2 || totalSlides === 3) {
            return [
                slides[(currentIndex - 1 + totalSlides) % totalSlides],
                slides[currentIndex % totalSlides],
                slides[(currentIndex + 1) % totalSlides]
            ];
        }

        return Array.from({ length: 5 }, (_, i) => {
            const index = (currentIndex + i - 2 + totalSlides) % totalSlides;
            return slides[index];
        });
    };


    const nextSlide = () => {
        setCurrentIndex((currentIndex + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentIndex((currentIndex - 1 + slides.length) % slides.length);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        setIsDragging(true);
        setStartX(e.touches[0].clientX);
        setCurrentX(e.touches[0].clientX);
        setIsVerticalScroll(false);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isDragging) return;
        const deltaX = e.touches[0].clientX - startX;
        if (!isVerticalScroll && Math.abs(deltaX) > 5) {
            e.preventDefault();
        }
        setCurrentX(e.touches[0].clientX);
    };

    const handleTouchEnd = () => {
        if (!isDragging) return;
        const diff = currentX - startX;
        if (Math.abs(diff) > dragThreshold) {
            if (i18n.language === 'en' ? diff > 0 : diff < 0) {
                prevSlide();
            } else {
                nextSlide();
            }
        }
        setIsDragging(false);
    };

    const handleMouseDown = (e: React.MouseEvent) => {
        touchStartTime.current = Date.now();
        setIsDragging(true);
        setStartX(e.clientX);
        setStartY(e.clientY);
        setCurrentX(e.clientX);
        setIsVerticalScroll(false);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;

        const deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;
        const absDeltaX = Math.abs(deltaX);
        const absDeltaY = Math.abs(deltaY);

        if (!isVerticalScroll) {
            if (absDeltaY > absDeltaX * 1.5) {
                setIsVerticalScroll(true);
                setIsDragging(false);
                return;
            }
        }
        if (isVerticalScroll) return;
        setCurrentX(e.clientX);
    };

    const handleMouseUp = () => {
        if (!isDragging || isVerticalScroll) {
            setIsVerticalScroll(false);
            setIsDragging(false);
            return;
        }

        const diff = currentX - startX;
        const thresholdReached = Math.abs(diff) > dragThreshold;
        const isRTL = i18n.language === 'en';

        if (thresholdReached) {
            if ((isRTL && diff > 0) || (!isRTL && diff < 0)) {
                prevSlide();
            } else {
                nextSlide();
            }
        }

        setIsDragging(false);
    };
    const getSpacingValue = () => {
        if (windowWidth < 640) return 60;    // mobile
        if (windowWidth < 768) return -380;   // sm
        if (windowWidth < 1024) return 30;  // md
        if (windowWidth < 1280) return 20;  // lg
        if (windowWidth < 1440) return 20;  // lg
        return 0;                                // xl and above
    };

    const variants = (index: number) => {
        const distanceFromCenter = index - centerIndex;
        const absDistance = Math.abs(distanceFromCenter);
        const isCenter = distanceFromCenter === 0;

        const baseSpacing = getSpacingValue();
        const scaleStep = 0.1;
        const yOffsetStep = 10;

        const scale = 1 - (absDistance * scaleStep);
        const yOffset = absDistance * yOffsetStep;
        const zIndex = displayedSlides.length - absDistance;

        // Apply RTL direction multiplier
        const directionMultiplier = i18n.language === 'ar' ? -1 : 1;

        return {
            initial: {
                x: distanceFromCenter * baseSpacing * directionMultiplier,
                scale: 0.75,
                y: yOffset,
                zIndex,
                // filter: 'brightness(0.85)'
            },
            animate: {
                x: distanceFromCenter * baseSpacing * directionMultiplier,
                scale,
                y: yOffset,
                zIndex,
                filter: isCenter ? 'opacity(1)' : 'opacity(0.8)',
                transition: {
                    type: 'spring',
                    stiffness: isCenter ? 350 : 250,
                    damping: isCenter ? 120 : 70,
                    mass: isCenter ? 0.5 : 0.7
                }
            },
            exit: {
                x: (distanceFromCenter > 0 ? 2 : -2) * baseSpacing * directionMultiplier,
                scale: 0.75,
                filter: 'opacity(0.6)'
            }
        };
    };

    function getVariant(type: 'initial' | 'animate' | 'exit', index: number): any {
        return variants(index)[type];
    }

    function getTransition(index: number): any {
        const distanceFromCenter = Math.abs(index - centerIndex);
        return {
            type: "spring",
            stiffness: 300 - (distanceFromCenter * 30),
            damping: 20 + (distanceFromCenter * 4),
            mass: 0.9 - (distanceFromCenter * 0.1),
            delay: distanceFromCenter * 0.02
        };
    }


    const updateWindowWidth = () => {
        setWindowWidth(window.innerWidth);
    };

    useEffect(() => {
        window.addEventListener('resize', updateWindowWidth);
        return () => {
            window.removeEventListener('resize', updateWindowWidth);
        };
    }, []);
    return {
        getTransition,
        getVariant,
        handleTouchEnd,
        handleTouchMove,
        handleTouchStart,
        handleMouseUp,
        handleMouseMove,
        // getTitleClasses,
        // getDescriptionClasses,
        handleMouseDown,
        nextSlide,
        prevSlide,
        getSlideClasses,
        getClasses,
        // getStarClasses,
        // getPriceClasses,
        // getRateClasses,
        // getDiscountClasses,
        getImageClasses,
        setCurrentIndex,
        displayedSlides,
        centerIndex,
        currentIndex
    }
}