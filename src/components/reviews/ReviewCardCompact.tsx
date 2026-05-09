import React, { useState, useEffect, useCallback } from 'react';
import {
    X,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import ReactDOM from 'react-dom';
import ImageGrid from './imageGrid';

// Types
interface Review {
    warehouse_stock_id: number;
    customer_id: number;
    customer_name: string;
    product_id: number;
    product_name: string;
    product_variant_id: number;
    product_variant_name: string;
    rating: number;
    comment: string;
    created_at: string;
    images: string[];
}

interface ReviewCardProps {
    review: Review;
    onHelpful?: (reviewId: number) => void;
    onShare?: (review: Review) => void;
}

// Image Lightbox Component
interface ImageLightboxProps {
    images: string[];
    currentIndex: number;
    isOpen: boolean;
    onClose: () => void;
    onNext: () => void;
    onPrev: () => void;
    setCurrentIndex: (index: number) => void;
}

const ImageLightbox: React.FC<ImageLightboxProps> = ({
    images,
    currentIndex,
    isOpen,
    onClose,
    onNext,
    onPrev,
    setCurrentIndex,
}) => {
    // Handle keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (!isOpen) return;

            switch (e.key) {
                case 'Escape':
                    onClose();
                    break;
                case 'ArrowRight':
                    onNext();
                    break;
                case 'ArrowLeft':
                    onPrev();
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose, onNext, onPrev]);

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const portalContent = (
        <div
            className="fixed inset-0 z-[9999999999] flex items-center justify-center"
            onClick={onClose}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/75 backdrop-blur-sm animate-fade-in" />

            {/* Close Button */}
            <button
                type="button"
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all duration-200 group"
                onClick={onClose}
            >
                <X size={24} className="group-hover:rotate-90 transition-transform duration-200" />
            </button>

            {/* Image Counter */}
            {images.length > 1 && (
                <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full bg-white/10 text-white text-sm font-medium">
                    {currentIndex + 1} / {images.length}
                </div>
            )}

            {/* Navigation Buttons */}
            {images.length > 1 && (
                <>
                    <button
                        type="button"
                        aria-label="Previous image"
                        className="absolute left-4 z-10 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all duration-200 hover:scale-110"
                        onClick={(e) => {
                            e.stopPropagation();
                            onPrev();
                        }}
                    >
                        <ChevronLeft size={28} />
                    </button>
                    <button
                        type="button"
                        aria-label="Next image"
                        className="absolute right-4 z-10 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all duration-200 hover:scale-110"
                        onClick={(e) => {
                            e.stopPropagation();
                            onNext();
                        }}
                    >
                        <ChevronRight size={28} />
                    </button>
                </>
            )}

            {/* Main Image */}
            <div
                className="relative max-w-5xl max-h-[85vh] mx-4 animate-scale-in"
                onClick={(e) => e.stopPropagation()}
            >
                <img
                    src={images[currentIndex]}
                    alt={`Review image ${currentIndex + 1}`}
                    className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl"
                />
            </div>

            {/* Thumbnail Navigation */}
            {images.length > 1 && (
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 p-2 rounded-full bg-white/10 backdrop-blur-sm">
                    {images.map((image, index) => (
                        <button
                            key={index}
                            onClick={(e) => {
                                e.stopPropagation();
                                setCurrentIndex(index);
                            }}
                            className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all duration-200 ${index === currentIndex
                                ? 'border-white scale-110'
                                : 'border-transparent opacity-60 hover:opacity-100'
                                }`}
                        >
                            <img
                                src={image}
                                alt={`Thumbnail ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
    return ReactDOM.createPortal(portalContent, document.body);
};


// Main Review Card Component
const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
    const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
    const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);

    const {
        customer_name,
        // product_name,
        // product_variant_name,
        rating,
        comment,
        created_at,
        images = [],
    } = review;

    // Limit to max 5 images for carousel (or adjust as needed)
    const displayImages = images.slice(0, 5);

    const getInitials = (name: string): string => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    const formatDate = (dateString: string): string => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const openLightbox = (index: number): void => {
        setCurrentImageIndex(index);
        setLightboxOpen(true);
    };

    const closeLightbox = (): void => {
        setLightboxOpen(false);
    };

    const nextImage = useCallback((): void => {
        setCurrentImageIndex((prev) => (prev + 1) % displayImages.length);
    }, [displayImages.length]);

    const prevImage = useCallback((): void => {
        setCurrentImageIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length);
    }, [displayImages.length]);

    // const renderStars = (): any[] => {
    //     return [...Array(5)].map((_, index) => (
    //         <Star
    //             key={index}
    //             size={18}
    //             className={`${index < rating
    //                 ? 'fill-yellow-400 text-yellow-400'
    //                 : 'fill-gray-200 text-gray-200'
    //                 } transition-colors duration-200`}
    //         />
    //     ));
    // };

    return (
        <>
            <div className="bg-white rounded-2xl max-w-full w-full overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 group">
                {/* Header */}
                <div className="flex items-center px-3 md:px-6 pt-6 pb-8">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                        {getInitials(customer_name)}
                    </div>
                    <div className="flex-1 min-w-0 ms-[10px]">
                        <h3 className="font-semibold text-gray-800 text-base truncate">
                            {customer_name}
                        </h3>
                        <p className="text-xs text-gray-500">{formatDate(created_at)}</p>
                    </div>
                    <div className="flex items-center gap-1 mb-4">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.91788 3.49667C6.73684 2.02754 7.14632 1.29297 7.75852 1.29297C8.37072 1.29297 8.78019 2.02754 9.59915 3.49667L9.81103 3.87675C10.0437 4.29423 10.1601 4.50298 10.3415 4.6407C10.523 4.77843 10.7489 4.82956 11.2008 4.93181L11.6123 5.0249C13.2026 5.38473 13.9978 5.56464 14.1869 6.17299C14.3761 6.78134 13.834 7.41524 12.7499 8.68304L12.4694 9.01104C12.1613 9.37131 12.0072 9.55144 11.9379 9.77429C11.8686 9.99714 11.8919 10.2375 11.9385 10.7182L11.9809 11.1558C12.1448 12.8473 12.2268 13.6931 11.7315 14.069C11.2362 14.445 10.4917 14.1022 9.0027 13.4166L8.61747 13.2393C8.19434 13.0444 7.98278 12.947 7.75852 12.947C7.53426 12.947 7.32269 13.0444 6.89956 13.2393L6.51433 13.4166C5.02532 14.1022 4.28081 14.445 3.78553 14.069C3.29025 13.6931 3.37221 12.8473 3.53612 11.1558L3.57853 10.7182C3.62511 10.2375 3.6484 9.99714 3.5791 9.77429C3.5098 9.55144 3.35575 9.37131 3.04767 9.01104L2.76718 8.68304C1.683 7.41524 1.14091 6.78134 1.33009 6.17299C1.51927 5.56464 2.31443 5.38473 3.90475 5.0249L4.31619 4.93181C4.7681 4.82956 4.99406 4.77843 5.17549 4.6407C5.35692 4.50298 5.47329 4.29423 5.70601 3.87675L5.91788 3.49667Z" fill="#FFC700" />
                        </svg>
                        <span className="text-[14px] text-[#000000] font-medium">
                            {rating} <span className="text-[#000000]/60 text-[10px] font-normal">/ 5</span>
                        </span>
                    </div>
                </div>

                {/* Body */}
                <div className="px-3 md:px-6 pb-6">
                    {/* Comment */}
                    <p className="w-full h-fit mb-[14px] px-[10px] py-[14px] bg-[#F1F4F7] rounded-[10px] text-[#1F1F1F]/70 text-[12px] relative">
                        <svg className='absolute top-[-9px] start-[13px]' width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.11719 0H0.585938C0.262305 0 0 0.262305 0 0.585938V8.11719C0 8.44086 0.262305 8.70313 0.585938 8.70313H3.76555V13.7657C3.76555 14.0892 4.02785 14.3516 4.35148 14.3516H6.23445C6.35741 14.3516 6.47726 14.3129 6.57699 14.241C6.67673 14.1691 6.75131 14.0676 6.79016 13.951L8.67297 8.30246C8.69293 8.24281 8.70316 8.18023 8.70316 8.11723V0.585938C8.70316 0.262305 8.44082 0 8.11719 0ZM19.4141 0H11.8828C11.5591 0 11.2969 0.262305 11.2969 0.585938V8.11719C11.2969 8.44086 11.5591 8.70313 11.8828 8.70313H15.0626V13.7657C15.0626 14.0892 15.3248 14.3516 15.6485 14.3516H17.5312C17.6542 14.3516 17.7741 14.3129 17.8738 14.241C17.9736 14.1691 18.0482 14.0676 18.0871 13.951L19.9699 8.30246C19.9897 8.24281 20 8.18023 20 8.11723V0.585938C20 0.262305 19.7377 0 19.414 0H19.4141Z" fill="#FF743C" />
                        </svg>
                        {comment}
                    </p>

                    {/* Images Carousel */}
                    <div className='mt-3.5 pt-3.5 border-t border-[#000000]/15'>
                        {displayImages.length > 0 && (
                            <ImageGrid
                                images={displayImages}
                                openLightbox={openLightbox}
                            />
                        )}
                    </div>
                </div>
            </div>

            {/* Image Lightbox/Popup */}
            <ImageLightbox
                images={displayImages}
                currentIndex={currentImageIndex}
                isOpen={lightboxOpen}
                onClose={closeLightbox}
                onNext={nextImage}
                onPrev={prevImage}
                setCurrentIndex={setCurrentImageIndex}
            />
        </>
    );
};

export default ReviewCard;