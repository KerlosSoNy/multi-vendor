import { motion } from "framer-motion";
import { MediaThumbnail } from "./UserAvatars";
import { useOldRellPopup } from "./useOldRellPopup";
import i18next from "i18next";
import { useTranslation } from "react-i18next";

export default function NewStoriesComponent({
    isSeperated,
    stories,
}: {
    stories: any[];
    isSeperated?: boolean;
    market_image?: string;
}) {
    const {
        users,
        isOpen,
        progress,
        currentUserStories,
        currentReelIndex,
        currentUserIndex,
        currentOpenUserIndex,
        popupRef,
        handleFavorite,
        videoRef,
        setIsHovered,
        openUserAt,
        handleChangeRell,
        close,
        showComments,
        comments,
        newComment,
        setNewComment,
        handleOpenComments,
        handlePostComment,
        setShowComments,
        handleLikeComment
    } = useOldRellPopup(stories, isSeperated);

    const { t } = useTranslation()
    return (
        <div >
            <div className="flex flex-row items-center gap-[20px] z-2 max-w-full overflow-x-auto px-5 md:px-10 py-[10px] md:py-[10px]">
                {users?.map((name, index) => {
                    const story = stories.find((s) => s.owner_name === name);
                    if (!story) return null;
                    return (
                        <button
                            key={index}
                            onClick={() => openUserAt(index)}
                            className="flex flex-col items-center gap-[10px] md:gap-[19px]"
                        >
                            <div className="rounded-full w-[80px] md:w-[164px] h-[80px] md:h-[164px] flex items-center justify-center bg-gradient-to-tr from-[#FF6B6B] to-[#96CEB4]">
                                <MediaThumbnail story={story as any} />
                            </div>
                            <span className="text-[18px] md:text-[25px] font-bold text-[#555555]">{name}</span>
                        </button>
                    );
                })}
            </div>

            {isOpen && currentOpenUserIndex === currentUserIndex && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-[10000000000]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className=" z-[10000000000000] overflow-y-auto h-screen w-[95%] lg:w-screen bg-transparent  py-[60px] flex flex-col justify-center items-center"
                    >
                        <div
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                            ref={popupRef}
                            className="w-[calc(100vw-40px)] md:w-[calc(100vw-90px)] h-full  mx-[20px] md:mx-[45px] bg-gradient-to-br from-main-color to-second-color border-white  shadow-2xl border-[5px] relative overflow-hidden rounded-[30px] flex flex-col"
                        >
                            <div className="h-[88px] flex flex-col gap-[12px] w-full pt-[20px] pb-[10px] px-[20px]">
                                <div className={`grid grid-cols-${currentUserStories.length}`}>
                                    {currentUserStories.map((_, index) => (
                                        <div key={index} className="loading-bar-container rounded-full">
                                            <div
                                                className="loading-bar"
                                                style={{
                                                    width: `${index === currentReelIndex
                                                        ? progress
                                                        : currentReelIndex > index
                                                            ? 100
                                                            : 0
                                                        }%`,
                                                }}
                                            />
                                        </div>
                                    ))}
                                </div>
                                <div className="flex flex-row items-center justify-between w-full">
                                    <div className="flex flex-row items-center gap-[11px]">
                                        {(currentUserStories[currentReelIndex] as any)?.owner_image ?
                                            <motion.img
                                                key={currentReelIndex}
                                                src={(currentUserStories[currentReelIndex] as any)?.owner_image}
                                                alt="Profile"
                                                className="w-[38px] h-[38px] rounded-full object-cover border-[2px] border-white"
                                            /> :
                                            <svg className="shrink-0 w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M12.1207 12.78C12.0507 12.77 11.9607 12.77 11.8807 12.78C10.1207 12.72 8.7207 11.28 8.7207 9.50998C8.7207 7.69998 10.1807 6.22998 12.0007 6.22998C13.8107 6.22998 15.2807 7.69998 15.2807 9.50998C15.2707 11.28 13.8807 12.72 12.1207 12.78Z" className="stroke-main-color" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path> <path d="M18.7398 19.3801C16.9598 21.0101 14.5998 22.0001 11.9998 22.0001C9.39977 22.0001 7.03977 21.0101 5.25977 19.3801C5.35977 18.4401 5.95977 17.5201 7.02977 16.8001C9.76977 14.9801 14.2498 14.9801 16.9698 16.8001C18.0398 17.5201 18.6398 18.4401 18.7398 19.3801Z" className="stroke-main-color" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path> <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" className="stroke-main-color" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg>
                                        }
                                        <div className="flex flex-col items-start">
                                            <span className="text-[15px] font-bold text-white">
                                                {currentUserStories[currentReelIndex]?.owner_name}
                                            </span>
                                            <span className="text-[11px] font-[400] text-white/80">
                                                {currentUserStories[currentReelIndex]?.date}
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={close}
                                        className="text-[16px] font-bold text-white w-[34px] h-[34px] rounded-full items-center flex justify-center bg-white/10"
                                    >
                                        x
                                    </button>
                                </div>
                            </div>

                            {/* Navigation Buttons */}
                            <button
                                title="next"
                                onClick={() => handleChangeRell("next")}
                                className={`absolute end-5 top-1/2 -translate-y-1/2 z-[3] flex items-center justify-center rounded-full w-[30px] lg:w-[47px] h-[30px] lg:h-[47px] bg-white/30 backdrop-blur-3xl ${i18next.language === "en" && "rotate-y-180"}`}
                            >
                                <svg
                                    className="rotate-y-180"
                                    width="23"
                                    height="23"
                                    viewBox="0 0 23 23"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <g clipPath="url(#clip0_278_9671)">
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M14.7328 12.2023C14.9039 12.0192 15 11.7709 15 11.512C15 11.2531 14.9039 11.0048 14.7328 10.8217L9.56929 5.29809C9.48509 5.20483 9.38438 5.13045 9.27302 5.07927C9.16166 5.0281 9.04188 5.00116 8.92069 5.00004C8.79949 4.99891 8.6793 5.02362 8.56713 5.07271C8.45495 5.12181 8.35304 5.19431 8.26734 5.28599C8.18164 5.37766 8.11386 5.48668 8.06797 5.60668C8.02208 5.72668 7.99898 5.85525 8.00003 5.9849C8.00109 6.11455 8.02627 6.24267 8.0741 6.3618C8.12194 6.48093 8.19148 6.58867 8.27865 6.67874L12.7968 11.512L8.27865 16.3453C8.11239 16.5294 8.02039 16.7761 8.02247 17.0321C8.02455 17.2881 8.12054 17.533 8.28977 17.714C8.459 17.8951 8.68794 17.9977 8.92726 18C9.16658 18.0022 9.39714 17.9038 9.56929 17.7259L14.7328 12.2023Z"
                                            fill="white"
                                        />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_278_9671">
                                            <rect width="23" height="23" fill="white" transform="matrix(-1 0 0 1 23 0)" />
                                        </clipPath>
                                    </defs>
                                </svg>
                            </button>
                            <button
                                title="prev"
                                onClick={() => handleChangeRell("prev")}
                                className={`absolute start-5 top-1/2 -translate-y-1/2 z-[3] flex items-center justify-center rounded-full w-[30px] lg:w-[47px] h-[30px] lg:h-[47px] bg-white/30 backdrop-blur-3xl  ${i18next.language === "en" && "rotate-y-180"}`}
                            >
                                <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_278_9671)">
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M14.7328 12.2023C14.9039 12.0192 15 11.7709 15 11.512C15 11.2531 14.9039 11.0048 14.7328 10.8217L9.56929 5.29809C9.48509 5.20483 9.38438 5.13045 9.27302 5.07927C9.16166 5.0281 9.04188 5.00116 8.92069 5.00004C8.79949 4.99891 8.6793 5.02362 8.56713 5.07271C8.45495 5.12181 8.35304 5.19431 8.26734 5.28599C8.18164 5.37766 8.11386 5.48668 8.06797 5.60668C8.02208 5.72668 7.99898 5.85525 8.00003 5.9849C8.00109 6.11455 8.02627 6.24267 8.0741 6.3618C8.12194 6.48093 8.19148 6.58867 8.27865 6.67874L12.7968 11.512L8.27865 16.3453C8.11239 16.5294 8.02039 16.7761 8.02247 17.0321C8.02455 17.2881 8.12054 17.533 8.28977 17.714C8.459 17.8951 8.68794 17.9977 8.92726 18C9.16658 18.0022 9.39714 17.9038 9.56929 17.7259L14.7328 12.2023Z"
                                            fill="white"
                                        />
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
                                className="h-[100%]  w-full relative flex flex-col justify-end items-start px-[20px] lg:px-[42px] py-[20px] rounded-b-[30px] overflow-hidden"
                            >
                                {/* Background (Video or Image) */}
                                {currentUserStories[currentReelIndex]?.video ? (
                                    <video
                                        ref={videoRef}
                                        src={currentUserStories[currentReelIndex]?.video}
                                        autoPlay
                                        loop
                                        muted
                                        className="absolute top-0 left-0 w-full h-full object-cover"
                                    />
                                ) : (
                                    <motion.img
                                        src={(currentUserStories[currentReelIndex] as any)?.url}
                                        alt="Background"
                                        className="absolute top-0 left-0 w-full h-full object-cover"
                                    />
                                )}

                                {/* Overlay */}
                                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#fff]/0 via-[#fff]/30 to-[#000] opacity-40 z-[2]" />

                                {/* Media Branding */}
                                {/* <div className="absolute bottom-4 lg:bottom-10 end-[20px] lg:end-[34px] max-w-[200px]">
                                    <div className="relative z-[4] flex flex-col items-start">
                                        <span className="font-medium text-[15px] text-white">@ مؤثرة_الموضة</span>
                                        <img src="/images/logos/Logo.png" alt="VendorX Logo" className="w-[120px] lg:w-[200px] h-[42px] lg:h-[62px]" />
                                    </div>
                                </div> */}

                                {/* Description, title, share and like */}
                                <div className="flex flex-col relative z-[5]">
                                    <div className="flex flex-row gap-[27px] items-center">
                                        <div className="flex flex-col items-center">
                                            <button
                                                title="like"
                                                type="button"
                                                onClick={() => handleFavorite(currentUserStories[currentReelIndex]?.id || 0)}
                                                className={`w-[30px] lg:w-[47px] h-[30px] lg:h-[47px] rounded-full pt-1 ${currentUserStories[currentReelIndex]?.is_favorite ? "bg-red-600" : "bg-[#FFFFFF]/[19%]"} gap-[8px] flex items-center justify-center`}
                                            >
                                                <svg className="w-[14px] lg:w-[24px] h-[14px] lg:h-[24px]" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <mask id="mask0_412_846" style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
                                                        <path d="M24 0H0V24H24V0Z" fill="white" />
                                                    </mask>
                                                    <g mask="url(#mask0_412_846)">
                                                        <path fillRule="evenodd" clipRule="evenodd" d="M7.71413 2C10.5712 2 11.9997 3.87012 11.9997 3.87012C11.9997 3.87012 13.4283 2 16.2853 2C19.6186 2 21.9994 4.57141 21.9994 7.84413C21.9994 11.5844 18.8863 14.9185 16.0472 17.4285C14.2944 18.9781 12.9521 19.9999 11.9997 19.9999C11.0474 19.9999 9.66694 18.9703 7.95222 17.4285C5.16133 14.919 2 11.5844 2 7.84413C2 4.57141 4.38089 2 7.71413 2Z" fill="white" fillOpacity="0.9" />
                                                        <path fillRule="evenodd" clipRule="evenodd" d="M2 10.8827C3.18143 13.3304 5.34102 15.5168 7.32199 17.3041C9.11371 18.9206 10.5561 20 11.5513 20C12.5464 20 13.949 18.9287 15.7805 17.3041C18.7471 14.6726 22 11.177 22 7.25561C22 7.16994 21.9984 7.08473 21.9953 7C20.0766 12.316 13.2219 17.059 11.3026 17.059C9.87229 17.059 5.19341 14.4249 2 10.8827Z" fill="white" fillOpacity="0.027" />
                                                    </g>
                                                </svg>
                                            </button>
                                            <span className="text-[19px] font-bold text-white/[75%]">
                                                {currentUserStories[currentReelIndex]?.likes_count}
                                            </span>
                                        </div>

                                        {/* Comments Button */}
                                        <div className="flex flex-col items-center">
                                            <button
                                                title="comments"
                                                type="button"
                                                onClick={handleOpenComments}
                                                className="w-[30px] lg:w-[47px] h-[30px] lg:h-[47px] rounded-full bg-[#FFFFFF]/[19%] backdrop-blur-3xl gap-[8px] flex items-center justify-center"
                                            >
                                                <svg className="w-[14px] lg:w-[24px] h-[14px] lg:h-[24px]" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H5.17L4 17.17V4H20V16Z" fill="white" />
                                                    <path d="M7 9H17V11H7V9ZM7 12H15V14H7V12Z" fill="white" />
                                                </svg>
                                            </button>
                                            <span className="text-[19px] font-bold text-white/[75%]">
                                                {currentUserStories[currentReelIndex]?.comments_count || 0}
                                            </span>
                                        </div>

                                        <div className="flex flex-col items-center">
                                            <button
                                                title="share"
                                                type="button"
                                                className="w-[30px] lg:w-[47px] h-[30px] lg:h-[47px] rounded-full bg-[#FFFFFF]/[19%] backdrop-blur-3xl gap-[8px] flex items-center justify-center"
                                            >
                                                <img src="/images/icons/share.png" alt="Share Icon" className="w-[14px] lg:w-[24px] h-[14px] lg:h-[24px]" />
                                            </button>
                                            <span className="text-[19px] font-bold text-white/[75%]">
                                                {currentUserStories[currentReelIndex]?.shares_count}
                                            </span>
                                        </div>
                                    </div>
                                    <span className="text-[29px] font-bold text-white mt-4">
                                        {currentUserStories[currentReelIndex]?.title}
                                    </span>
                                    <span className="text-[12px] md:text-[14px] lg:text-[16px] xl:text-[20px] font-[400] text-white md:max-w-[70%] lg:max-w-[65%] xl:max-w-[80%]">
                                        {currentUserStories[currentReelIndex]?.description}
                                    </span>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Comments Modal */}
            {showComments && (
                <div
                    id="main-comments-div"
                    className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-[100000000001]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-[20px] w-[90%] max-w-[500px] max-h-[80vh] overflow-hidden"
                    >
                        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                            <h3 className="text-lg font-bold">{t('comments')}</h3>
                            <button
                                onClick={() => setShowComments(false)}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="max-h-[400px] overflow-y-auto p-4">
                            {comments.length === 0 ? (
                                <p className="text-center text-gray-500 py-8">{t('no_comments_yet')}</p>
                            ) : (
                                comments.map((comment) => (
                                    <div key={comment.id} className="mb-4 pb-4 border-b border-gray-100">
                                        <div className="flex  justify-between items-start shrink-0">
                                            <div className="flex flex-row items-center gap-2">
                                                {comment.user_image ?
                                                    <img
                                                        src={comment.user_image}
                                                        alt={comment.user_name}
                                                        className="w-8 h-8 rounded-full"
                                                    /> :
                                                    <svg className="shrink-0 w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M12.1207 12.78C12.0507 12.77 11.9607 12.77 11.8807 12.78C10.1207 12.72 8.7207 11.28 8.7207 9.50998C8.7207 7.69998 10.1807 6.22998 12.0007 6.22998C13.8107 6.22998 15.2807 7.69998 15.2807 9.50998C15.2707 11.28 13.8807 12.72 12.1207 12.78Z" className="stroke-main-color" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path> <path d="M18.7398 19.3801C16.9598 21.0101 14.5998 22.0001 11.9998 22.0001C9.39977 22.0001 7.03977 21.0101 5.25977 19.3801C5.35977 18.4401 5.95977 17.5201 7.02977 16.8001C9.76977 14.9801 14.2498 14.9801 16.9698 16.8001C18.0398 17.5201 18.6398 18.4401 18.7398 19.3801Z" className="stroke-main-color" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path> <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" className="stroke-main-color" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg>
                                                }

                                                <div className="flex flex-col shrink-0">
                                                    <span className="font-bold">{comment.user_name}</span>
                                                    <p className=" text-gray-700 text-[14px] -mt-1">{comment.comment}</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleLikeComment(comment.id)}
                                                className={`flex items-center gap-1 ${comment.is_liked ? 'text-red-500' : 'text-gray-500'}`}
                                            >
                                                ♥ {comment.likes_count}
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="p-4 border-t border-gray-200">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    placeholder={t('add_comment')}
                                    className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:border-blue-500"
                                    onKeyPress={(e) => e.key === 'Enter' && handlePostComment()}
                                />
                                <button
                                    onClick={handlePostComment}
                                    disabled={!newComment.trim()}
                                    className="bg-blue-500 text-white rounded-full px-4 py-2 disabled:bg-gray-300"
                                >
                                    {t('post')}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}