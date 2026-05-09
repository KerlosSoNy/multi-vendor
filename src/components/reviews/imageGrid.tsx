import React from 'react';

interface ImageGridProps {
    images: any[];
    className?: string;
    openLightbox: (index: number) => void;
}

const ImageGrid: React.FC<ImageGridProps> = ({ images, openLightbox, className = '' }) => {
    const imageCount = Math.min(images.length, 3);

    if (imageCount === 0) {
        return null;
    }

    // Reusable Image Component with hover effect
    const ImageWithOverlay = ({ src, index }: { src: string; index: number }) => (
        <div
            className="relative w-full h-full rounded-xl overflow-hidden cursor-pointer group"
            onClick={() => openLightbox(index)}
        >
            <img
                src={src}
                alt={src}
                className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-110"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 ease-in-out flex items-center justify-center">
                {/* Zoom Icon */}
                <div className="opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300 ease-in-out">
                    <div className="bg-white/90 rounded-full p-3 shadow-lg">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6 text-gray-800"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                            />
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );

    // One Image Layout
    if (imageCount === 1) {
        return (
            <div className={`w-full rounded-2xl overflow-hidden ${className}`}>
                <div className="w-full h-[263px]">
                    <ImageWithOverlay src={images[0]} index={0} />
                </div>
            </div>
        );
    }

    // Two Images Layout
    if (imageCount === 2) {
        return (
            <div className={`w-full rounded-2xl overflow-hidden ${className}`}>
                <div className="flex gap-2 w-full h-[263px]">
                    <div className="flex-1">
                        <ImageWithOverlay src={images[0]} index={0} />
                    </div>
                    <div className="flex-1">
                        <ImageWithOverlay src={images[1]} index={1} />
                    </div>
                </div>
            </div>
        );
    }

    // Three Images Layout
    return (
        <div className={`w-full rounded-2xl max-h-[263px] overflow-hidden ${className}`}>
            <div className="flex gap-2 w-full h-[263px]">
                {/* Right Column - One Large Image */}
                <div className="flex-1">
                    <ImageWithOverlay src={images[2]} index={2} />
                </div>
                {/* Left Column - Two Stacked Images */}
                <div className="flex-1 flex flex-col gap-2">
                    <div className="flex-1">
                        <ImageWithOverlay src={images[0]} index={0} />
                    </div>
                    <div className="flex-1">
                        <ImageWithOverlay src={images[1]} index={1} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageGrid;