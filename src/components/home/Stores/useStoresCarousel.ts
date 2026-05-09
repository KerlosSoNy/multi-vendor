import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

export function useStoresCarousel({ slides }: { slides: any[] }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState<1 | -1>(1);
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

    // Wrap function to handle circular navigation
    const wrap = (min: number, max: number, value: number) => {
        const range = max - min;
        return ((((value - min) % range) + range) % range) + min;
    };

    // New setSlide function
    function setSlide(newDirection: 1 | -1) {
        const nextIndex = wrap(0, slides.length, currentIndex + newDirection);
        setCurrentIndex(nextIndex);
        setDirection(newDirection);
    }

    function getSlideClasses(index: number) {
        const totalSlides = slides.length;

        if (totalSlides === 1) {
            return 'w-[381px] h-[350px]';
        }

        if (totalSlides === 2) {
            if (index === 0) {
                return `w-[381px] h-[350px] shrink-0`;
            } else {
                return `w-[381px] h-[350px] shrink-0`;
            }
        }

        if (totalSlides === 3) {
            if (index === 1) { // Center slide when 3 items
                return 'w-[381px] h-[350px] shrink-0';
            } else if (index === 0) {
                return `w-[250px] h-[150px] border-[3px] border-main-color flex items-center justify-center shrink-0 rounded-[12px]`;
            } else {
                return `w-[250px] h-[150px] border-[3px] border-main-color flex items-center justify-center shrink-0 rounded-[12px]`;
            }
        }

        // Default case for 4+ slides
        if (index === 2) {
            return 'w-[381px] h-[350px] shrink-0 pt-6 flex flex-col items-center justify-center';
        } else if (index === 1) {
            return `w-[250px] h-[150px] border-[3px] border-main-color shrink-0 rounded-[12px] flex items-center justify-center`;
        } else if (index === 3) {
            return `w-[250px] h-[150px] border-[3px] border-main-color shrink-0 rounded-[12px] flex items-center justify-center`;
        } else if (index === 0) {
            return `w-[170px] h-[100px] border-[3px] border-main-color flex items-center justify-center shrink-0 rounded-[8px]`;
        } else {
            return `w-[170px] h-[100px] border-[3px] border-main-color flex items-center justify-center shrink-0 rounded-[8px]`;
        }
    }

    function getImageClasses(index: number) {
        const totalSlides = slides.length;

        if (totalSlides === 1) {
            return 'max-w-[165px] w-full h-[93px]';
        }

        if (totalSlides === 2) {
            if (index === 0) {
                return `max-w-[165px] w-full h-[93px]`;
            } else {
                return `max-w-[165px] w-full h-[93px]`;
            }
        }

        if (totalSlides === 3) {
            if (index === 1) { // Center slide when 3 items
                return 'max-w-[165px] w-full h-[93px]';
            } else if (index === 0) {
                return `max-w-[197px] w-full h-[111px] rounded-[12px]`;
            } else {
                return `max-w-[197px] w-full h-[111px] rounded-[12px]`;
            }
        }

        // Default case for 4+ slides
        if (index === 2) {
            return 'max-w-[165px] w-full h-[93px]';
        } else if (index === 1) {
            return `max-w-[197px] w-full h-[111px] rounded-[12px]`;
        } else if (index === 3) {
            return `max-w-[197px] w-full h-[111px] rounded-[12px]`;
        } else if (index === 0) {
            return `max-w-[133px] w-full h-[75px] rounded-[8px]`;
        } else {
            return `max-w-[133px] w-full h-[75px] rounded-[8px]`;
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
        setSlide(1);
    };

    const prevSlide = () => {
        setSlide(-1);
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
        if (windowWidth < 1440) return 30;  // lg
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
        const zIndex = displayedSlides().length - absDistance;

        // Apply RTL direction multiplier
        const directionMultiplier = i18n.language === 'ar' ? -1 : 1;

        return {
            initial: {
                x: distanceFromCenter * baseSpacing * directionMultiplier,
                scale: scale * 0.9,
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
                    stiffness: isCenter ? 550 : 450,
                    damping: isCenter ? 80 : 50,
                    mass: isCenter ? 0.5 : 0.7
                }
            },
            exit: {
                x: (distanceFromCenter > 0 ? 2 : -2) * baseSpacing * directionMultiplier,
                scale: 0.85,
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
        handleMouseDown,
        nextSlide,
        prevSlide,
        getSlideClasses,
        getImageClasses,
        setCurrentIndex,
        displayedSlides,
        centerIndex,
        currentIndex,
        direction,
        setSlide
    };
}