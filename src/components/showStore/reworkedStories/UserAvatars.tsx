import { useRef, useState } from "react";

export function MediaThumbnail({ story }: { story: any }) {
    const [isHovered, setIsHovered] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const handleMouseEnter = () => {
        if (story.video) {
            setIsHovered(true);
        }
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
    };

    // Control video playback based on hover state
    if (videoRef.current) {
        if (isHovered) {
            videoRef.current.play().catch(console.error);
        } else {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    }

    return (
        <div
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Show video when hovered, otherwise show thumbnail */}
            {story.video && isHovered ? (
                <video
                    ref={videoRef}
                    src={story.video}
                    muted
                    loop={false}
                    className="w-[73px] md:w-[153px] h-[73px] md:h-[153px] rounded-full border-[3px] border-white object-cover"
                    onEnded={() => setIsHovered(false)}
                />
            ) : (
                <img
                    src={story.thumb}
                    alt="Rell Image"
                    className="w-[73px] md:w-[153px] h-[73px] md:h-[153px] rounded-full border-[3px] border-white object-cover"
                />
            )}

            {/* Show video icon if it's a video and not currently playing */}
            {story.video && !isHovered && (
                <div className="absolute bottom-2 right-2 bg-black/50 rounded-full p-1">
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="white"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path d="M8 5v14l11-7z" />
                    </svg>
                </div>
            )}
        </div>
    );
}