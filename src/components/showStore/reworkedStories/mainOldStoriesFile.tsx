import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { MediaThumbnail } from "./UserAvatars";
import { trackStoryView } from "./stories";





export default function OldRellPopup({ isSeperated, stories }: { stories: { image: string, owner_name: string, date: string, shares: number, likes: number, title: string, description: string }[], isSeperated?: boolean }) {
    const users = Array.from(new Set(stories.map(story => story.owner_name)));
    const [currentOpenUserIndex, setCurrentOpenUserIndex] = useState(0);
    const [currentUserIndex, setCurrentUserIndex] = useState<any>(null);
    const [currentReelIndex, setCurrentReelIndex] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const popupRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);
    const [progress, setProgress] = useState(0);
    const [currentUserStories, setCurrentUserStories] = useState(stories.filter(story => story.owner_name === users[currentOpenUserIndex]))


    const handleClickOutside = useCallback((event: MouseEvent) => {
        if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
            setIsOpen(false);
        }
    }, []);

    useEffect(() => {
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, handleClickOutside]);

    useEffect(() => {
        if (isOpen) {
            document.body.classList.add("no-scroll");
        } else {
            document.body.classList.remove("no-scroll");
        }

        return () => document.body.classList.remove("no-scroll");
    }, [isOpen]);



    const handleChangeRell = (type: string) => {
        if (type === 'prev') {
            if (isSeperated) {
                if (currentReelIndex > 0) {
                    setProgress(0)
                    setCurrentReelIndex(currentReelIndex - 1)
                }
            } else {
                if (currentReelIndex > 0) {
                    setProgress(0)
                    setCurrentReelIndex(currentReelIndex - 1)
                } else {
                    if (currentUserIndex > 0) {
                        setProgress(0)
                        setCurrentUserIndex(currentUserIndex - 1);
                        setCurrentOpenUserIndex(currentUserIndex - 1);
                        setCurrentReelIndex(currentUserStories.length - 1);
                    }
                }
            }
        } else {
            if (isSeperated) {
                if (currentReelIndex < currentUserStories.length - 1) {
                    setProgress(0)
                    setCurrentReelIndex(currentReelIndex + 1);
                } else {
                    setIsOpen(false);
                }
            } else {
                if (currentReelIndex < currentUserStories.length - 1) {
                    setProgress(0)
                    setCurrentReelIndex(currentReelIndex + 1);
                } else {
                    // Check First if there is a user next of this user
                    if (currentUserIndex < users.length - 1) {
                        setProgress(0)
                        setCurrentUserIndex(currentUserIndex + 1);
                        setCurrentOpenUserIndex(currentUserIndex + 1);
                        setCurrentReelIndex(0);
                    } else {
                        setIsOpen(false);

                    }
                }
            }
        }
    };

    useEffect(() => {
        let interval: any | null = null;

        if (!isOpen) {
            setProgress(0);
        }

        if (isOpen && !isHovered) {
            interval = setInterval(() => {
                setProgress((prev) => {
                    if (prev < 100) {
                        return prev + 1;
                    } else {
                        clearInterval(interval!);
                        if (currentReelIndex < currentUserStories.length - 1) {
                            setCurrentReelIndex(currentReelIndex + 1);
                            return 0;
                        } else if (currentUserIndex < users.length - 1) {
                            if (isSeperated) {
                                setIsOpen(false);
                            } else {
                                setCurrentUserIndex(currentOpenUserIndex + 1);
                                setCurrentOpenUserIndex(currentOpenUserIndex + 1);
                                setCurrentReelIndex(0);
                            }
                            return 0;
                        } else {
                            setIsOpen(false);
                        }
                        return 0;
                    }
                });
            }, 50);
        }

        return () => {
            if (interval) {
                clearInterval(interval);
            }
        };
    }, [isOpen, isHovered, currentReelIndex, currentUserStories.length, currentUserIndex, users.length]);


    // To back to the first reel
    useEffect(() => {
        setCurrentReelIndex(0)
    }, [isOpen])

    // To Change The User Opened
    useEffect(() => {
        setCurrentUserStories(stories.filter(story => story.owner_name === users[currentOpenUserIndex]))
        //
    }, [currentOpenUserIndex])

    const videoRef: any = useRef(null);

    const handlePause = () => {
        if (!videoRef.current) return;

        if (videoRef.current.paused) {
            videoRef.current.play();
        } else {
            videoRef.current.pause();
        }
    };

    useEffect(() => {
        handlePause()
    }, [isHovered])

    const handleFetchStories = async () => {
        try {
            // @ts-expect-error type missing
            const repsponse = await trackStoryView(stories[currentUserIndex].owner_id, stories[currentUserIndex].owner_type);
            setCurrentUserStories(repsponse?.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        if (isOpen) {
            if (currentUserIndex !== null) {
                console.log('hieres')
                handleFetchStories()
            }
        }
    }, [currentUserIndex, isOpen])
    return (
        <div>
            <div className="flex flex-row items-center gap-[20px]">
                {users?.map((name, index) => {
                    const story: any = stories.find(story => story.owner_name === name);
                    if (!story) return null;
                    return (
                        <button
                            key={index}
                            onClick={() => {
                                setCurrentUserIndex(index)
                                setCurrentOpenUserIndex(index)
                                setIsOpen(true);

                            }}
                            className="flex flex-col items-center gap-[19px]"
                        >
                            <div className="rounded-full w-[164px] h-[164px] flex items-center justify-center bg-gradient-to-tr from-[#FF6B6B] to-[#96CEB4]">
                                <MediaThumbnail story={story} />
                            </div>
                            <span className="text-[25px] font-bold text-[#555555]">{name}</span>
                        </button>
                    );
                })}
            </div>


            {
                isOpen && currentOpenUserIndex === currentUserIndex && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-[1000000]">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            className="relative z-[4] overflow-y-auto h-screen w-[90%] lg:w-screen bg-transparent pb-[60px] flex flex-col justify-center items-center"
                        >
                            <div
                                onMouseEnter={() => setIsHovered(true)}
                                onMouseLeave={() => setIsHovered(false)}
                                ref={popupRef}
                                className="w-[calc(100vw-90px)] mx-[45px] bg-gradient-to-br from-main-color to-second-color border-white border-[5px] relative overflow-hidden rounded-[30px] flex flex-col"
                            >
                                <div className="h-[88px] flex flex-col gap-[12px] w-full pt-[20px] pb-[10px] px-[20px]">
                                    <div className={`grid grid-cols-${currentUserStories.length} `}>
                                        {currentUserStories.map((_, index) => (
                                            <div key={index} className="loading-bar-container rounded-full">
                                                <div className="loading-bar" style={{ width: `${index === currentReelIndex ? progress : currentReelIndex > index ? 100 : 0}%` }} />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex flex-row items-center justify-between w-full">
                                        <div className="flex flex-row items-center gap-[11px]">
                                            <motion.img
                                                key={currentReelIndex}
                                                // @ts-expect-error type missing
                                                src={currentUserStories[currentReelIndex]?.owner_image} alt="Profile" className="w-[38px] h-[38px] rounded-full object-cover border-[2px] border-white" />
                                            <div className="flex flex-col items-start">
                                                <span className="text-[15px] font-bold text-white">{currentUserStories[currentReelIndex]?.owner_name}</span>
                                                <span className="text-[11px] font-[400] text-white/80">{currentUserStories[currentReelIndex]?.date}</span>
                                            </div>
                                        </div>
                                        <button onClick={() => setIsOpen(false)} className="text-[16px] font-bold text-white w-[34px] h-[34px] rounded-full items-center flex justify-center bg-white/10">
                                            x
                                        </button>
                                    </div>
                                </div>


                                {/* Buttons */}
                                <button title="next" onClick={() => handleChangeRell('next')} className="absolute end-5 top-1/2 -translate-y-1/2 z-[3] flex items-center justify-center rounded-full w-[47px] h-[47px] bg-white/30 backdrop-blur-3xl">
                                    <svg className="rotate-y-180" width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_278_9671)">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M14.7328 12.2023C14.9039 12.0192 15 11.7709 15 11.512C15 11.2531 14.9039 11.0048 14.7328 10.8217L9.56929 5.29809C9.48509 5.20483 9.38438 5.13045 9.27302 5.07927C9.16166 5.0281 9.04188 5.00116 8.92069 5.00004C8.79949 4.99891 8.6793 5.02362 8.56713 5.07271C8.45495 5.12181 8.35304 5.19431 8.26734 5.28599C8.18164 5.37766 8.11386 5.48668 8.06797 5.60668C8.02208 5.72668 7.99898 5.85525 8.00003 5.9849C8.00109 6.11455 8.02627 6.24267 8.0741 6.3618C8.12194 6.48093 8.19148 6.58867 8.27865 6.67874L12.7968 11.512L8.27865 16.3453C8.11239 16.5294 8.02039 16.7761 8.02247 17.0321C8.02455 17.2881 8.12054 17.533 8.28977 17.714C8.459 17.8951 8.68794 17.9977 8.92726 18C9.16658 18.0022 9.39714 17.9038 9.56929 17.7259L14.7328 12.2023Z" fill="white" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_278_9671">
                                                <rect width="23" height="23" fill="white" transform="matrix(-1 0 0 1 23 0)" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </button>
                                <button title="prev" onClick={() => handleChangeRell('prev')} className="absolute start-5 top-1/2 -translate-y-1/2 z-[3] flex items-center justify-center rounded-full w-[47px] h-[47px] bg-white/30 backdrop-blur-3xl">
                                    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <g clipPath="url(#clip0_278_9671)">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M14.7328 12.2023C14.9039 12.0192 15 11.7709 15 11.512C15 11.2531 14.9039 11.0048 14.7328 10.8217L9.56929 5.29809C9.48509 5.20483 9.38438 5.13045 9.27302 5.07927C9.16166 5.0281 9.04188 5.00116 8.92069 5.00004C8.79949 4.99891 8.6793 5.02362 8.56713 5.07271C8.45495 5.12181 8.35304 5.19431 8.26734 5.28599C8.18164 5.37766 8.11386 5.48668 8.06797 5.60668C8.02208 5.72668 7.99898 5.85525 8.00003 5.9849C8.00109 6.11455 8.02627 6.24267 8.0741 6.3618C8.12194 6.48093 8.19148 6.58867 8.27865 6.67874L12.7968 11.512L8.27865 16.3453C8.11239 16.5294 8.02039 16.7761 8.02247 17.0321C8.02455 17.2881 8.12054 17.533 8.28977 17.714C8.459 17.8951 8.68794 17.9977 8.92726 18C9.16658 18.0022 9.39714 17.9038 9.56929 17.7259L14.7328 12.2023Z" fill="white" />
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_278_9671">
                                                <rect width="23" height="23" fill="white" transform="matrix(-1 0 0 1 23 0)" />
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </button>


                                <motion.div
                                    key={currentReelIndex}
                                    initial={{ opacity: 0, x: 0 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.8 }}
                                    className="h-[754px] w-full relative flex flex-col justify-end items-start px-[42px] py-[20px] rounded-b-[30px] overflow-hidden">
                                    {/* Background */}
                                    {/* @ts-expect-error type missing */}
                                    <motion.img src={currentUserStories[currentReelIndex]?.url} alt="Background" className="absolute top-0 left-0 w-full h-full object-cover" />
                                    {/* <video ref={videoRef} src={currentUserStories[currentReelIndex]?.video} autoPlay loop muted className="absolute top-0 left-0 w-full h-full object-cover" /> */}
                                    {/* black Lyer */}
                                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#fff]/0 via-[#fff]/30 to-[#000] opacity-40 z-[2]" />

                                    {/* Media */}
                                    <div className="absolute bottom-10 end-[34px] max-w-[200px]">
                                        <div className="relative z-[4] flex flex-col items-start">
                                            <span className="font-medium text-[15px] text-white">@ مؤثرة_الموضة</span>
                                            <img src="/images/logos/Logo.png" alt="VendorX Logo" className="w-[200px] h-[62px]" />
                                        </div>
                                    </div>
                                    {/* Description, title, share and like */}
                                    <div className="flex flex-col relative z-[5]">
                                        <div className="flex flex-row gap-[27px] items-center">
                                            <div className="flex flex-col items-center">
                                                <button title="like" type="button" className="w-[49px] h-[49px] rounded-full bg-[#d04b4c] gap-[8px] flex items-center justify-center">
                                                    <img src="/images/icons/heart.png" alt="Heart Icon" className="mt-1" />
                                                </button>
                                                <span className="text-[19px] font-bold text-white/[75%]">{currentUserStories[currentReelIndex]?.likes}</span>
                                            </div>
                                            <div className="flex flex-col items-center">
                                                <button title="like" type="button" className="w-[49px] h-[49px] rounded-full bg-[#FFFFFF]/[19%] backdrop-blur-3xl gap-[8px] flex items-center justify-center">
                                                    <img src="/images/icons/share.png" alt="Heart Icon" />
                                                </button>
                                                <span className="text-[19px] font-bold text-white/[75%]">{currentUserStories[currentReelIndex]?.shares}</span>
                                            </div>
                                        </div>
                                        <span className="text-[29px] font-bold text-white mt-4">{currentUserStories[currentReelIndex]?.title}</span>
                                        <span className="text-[20px] font-[400] text-white max-w-[80%]">{currentUserStories[currentReelIndex]?.description}</span>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                )
            }
        </div >
    );
}