import React, { useRef, useEffect, useState, useCallback } from 'react';

interface ImageCarouselProps {
    images: string[];
}

const ImageCarousel: React.FC<ImageCarouselProps> = ({ images }) => {
    const [selectedImage, setSelectedImage] = useState(images[0]);
    const [currentIndex, setCurrentIndex] = useState(0);

    const carouselRef = useRef<HTMLDivElement>(null);
    const thumbnailRefs = useRef<(HTMLDivElement | null)[]>([]);
    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollLeft = useRef(0);

    const handleMouseDown = (e: React.MouseEvent) => {
        if (carouselRef.current) {
            isDragging.current = true;
            startX.current = e.pageX - carouselRef.current.offsetLeft;
            scrollLeft.current = carouselRef.current.scrollLeft;
            carouselRef.current.style.cursor = 'grabbing';
        }
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging.current || !carouselRef.current) return;
        e.preventDefault();
        const x = e.pageX - carouselRef.current.offsetLeft;
        const walk = (x - startX.current) * 2;
        carouselRef.current.scrollLeft = scrollLeft.current - walk;
    };

    const stopDragging = useCallback(() => {
        isDragging.current = false;
        if (carouselRef.current) {
            carouselRef.current.style.cursor = 'grab';
        }
    }, []);

    const scrollToThumbnail = useCallback((index: number) => {
        if (carouselRef.current && thumbnailRefs.current[index]) {
            const thumbnail = thumbnailRefs.current[index];
            if (thumbnail) {
                const container = carouselRef.current;
                const thumbnailLeft = thumbnail.offsetLeft;
                const containerWidth = container.offsetWidth;
                const thumbnailWidth = thumbnail.offsetWidth;

                const scrollTo = thumbnailLeft - (containerWidth / 2) + (thumbnailWidth / 2);
                container.scrollTo({
                    left: scrollTo,
                    behavior: 'smooth'
                });
            }
        }
    }, []);

    const handleThumbnailClick = (index: number) => {
        if (isDragging.current) return;
        setCurrentIndex(index);
        setSelectedImage(images[index]);
        scrollToThumbnail(index);
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            handleThumbnailClick(currentIndex - 1);
        }
    };

    const handleNext = () => {
        if (currentIndex < images.length - 1) {
            handleThumbnailClick(currentIndex + 1);
        }
    };

    // Keyboard navigation
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key === 'ArrowLeft' && currentIndex > 0) {
            const newIndex = currentIndex - 1;
            setCurrentIndex(newIndex);
            setSelectedImage(images[newIndex]);
            scrollToThumbnail(newIndex);
        } else if (e.key === 'ArrowRight' && currentIndex < images.length - 1) {
            const newIndex = currentIndex + 1;
            setCurrentIndex(newIndex);
            setSelectedImage(images[newIndex]);
            scrollToThumbnail(newIndex);
        }
    }, [currentIndex, images, scrollToThumbnail]);

    useEffect(() => {
        const handleMouseUp = () => stopDragging();

        window.addEventListener("mouseup", handleMouseUp);
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("mouseup", handleMouseUp);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [stopDragging, handleKeyDown]);

    useEffect(() => {
        thumbnailRefs.current = thumbnailRefs.current.slice(0, images.length);
        setSelectedImage(images[0]);
        setCurrentIndex(0);
    }, [images]);

    // Touch support
    const handleTouchStart = (e: React.TouchEvent) => {
        if (carouselRef.current) {
            isDragging.current = true;
            startX.current = e.touches[0].pageX - carouselRef.current.offsetLeft;
            scrollLeft.current = carouselRef.current.scrollLeft;
        }
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isDragging.current || !carouselRef.current) return;
        const x = e.touches[0].pageX - carouselRef.current.offsetLeft;
        const walk = (x - startX.current) * 2;
        carouselRef.current.scrollLeft = scrollLeft.current - walk;
    };

    const setThumbnailRef = (el: HTMLDivElement | null, index: number) => {
        thumbnailRefs.current[index] = el;
    };

    return (
        <div className="flex flex-col w-full lg:w-[450px] xl:w-[523px] 2xl:w-[623px] gap-4">
            {/* Main Image Container */}
            <div className="relative w-full h-[350px] md:h-[450px] lg:h-[500px] 2xl:h-[550px] rounded-[20px] overflow-hidden">
                {/* Progress Dots */}
                <div className="flex flex-row w-full max-w-[98%] absolute gap-1.5 md:gap-2 top-4 left-1/2 -translate-x-1/2 px-2 z-10">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => handleThumbnailClick(index)}
                            aria-label={`Go to image ${index + 1}`}
                            className={`
                                w-full h-1 md:h-1.5 rounded-full transition-all duration-300 ease-out
                                ${index === currentIndex
                                    ? 'bg-white shadow-sm'
                                    : 'bg-white/40 hover:bg-white/60'
                                }
                            `}
                        />
                    ))}
                </div>

                {/* Main Image */}
                <img
                    src={selectedImage}
                    alt="Selected"
                    className="w-full h-full object-cover shadow-[0px_4px_9.8px_0px_rgba(0,0,0,0.14)] transition-opacity duration-300"
                    draggable={false}
                />

                {/* Navigation Arrows */}
                <button
                    onClick={handlePrevious}
                    className={`
                        absolute left-3 top-1/2 -translate-y-1/2 
                        w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm
                        flex items-center justify-center
                        text-white transition-all duration-200
                        hover:bg-black/50 hover:scale-110
                        ${currentIndex === 0 ? 'opacity-0 pointer-events-none' : 'opacity-100'}
                    `}
                    aria-label="Previous image"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                <button
                    onClick={handleNext}
                    className={`
                        absolute right-3 top-1/2 -translate-y-1/2 
                        w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm
                        flex items-center justify-center
                        text-white transition-all duration-200
                        hover:bg-black/50 hover:scale-110
                        ${currentIndex === images.length - 1 ? 'opacity-0 pointer-events-none' : 'opacity-100'}
                    `}
                    aria-label="Next image"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 flex items-center gap-1 px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-sm text-white text-sm font-medium">
                    <span>{currentIndex + 1}</span>
                    <span className="text-white/60">/</span>
                    <span className="text-white/60">{images.length}</span>
                </div>
            </div>

            {/* Thumbnails Carousel - Below the main image */}
            <div
                ref={carouselRef}
                className="
                    flex flex-row items-center
                    w-full overflow-x-auto
                    gap-2 md:gap-3 2xl:gap-4
                    py-2 px-1
                    cursor-grab select-none
                "
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseLeave={stopDragging}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={stopDragging}
            >
                {images.map((image, index) => (
                    <div
                        key={index}
                        ref={(el) => setThumbnailRef(el, index)}
                        onClick={() => handleThumbnailClick(index)}
                        className={`
                            relative shrink-0 rounded-xl overflow-hidden
                            transition-all duration-300 ease-out cursor-pointer
                            ${index === currentIndex
                                ? 'w-20 h-20 md:w-24 md:h-24 2xl:w-28 2xl:h-28 ring-2 ring-blue-500 ring-offset-2'
                                : 'w-16 h-16 md:w-20 md:h-20 2xl:w-24 2xl:h-24 opacity-60 hover:opacity-100 hover:scale-105'
                            }
                        `}
                    >
                        <img
                            src={image}
                            alt={`Thumbnail ${index + 1}`}
                            className="w-full h-full object-cover"
                            draggable={false}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ImageCarousel;