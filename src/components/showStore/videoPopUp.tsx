import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../utils/redux/store';
import axiosInstance from '../../utils/axios/axsionInstance';
import { showToast } from '../../utils/redux/slices/toast';

export default function VideoPopUp({ mainReel }: { mainReel: any }) {
    const t = useTranslation().t;
    const [reel, setReel] = useState<any>(mainReel);
    const dispatch = useDispatch<AppDispatch>();
    const Token = useSelector((state: RootState) => state?.tokenSlice.token);
    // Comments 
    const [showComments, setShowComments] = useState(false);
    const [comments, setComments] = useState<any[]>([]);
    const [newComment, setNewComment] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const popupRef = useRef<HTMLDivElement>(null);
    const handleClickOutside = useCallback((event: MouseEvent) => {
        const popup = popupRef.current;
        const commentsPopup = document.getElementById("main-comments-div");

        if (
            popup &&
            !popup.contains(event.target as Node) && // clicked outside story popup
            commentsPopup &&
            !commentsPopup.contains(event.target as Node) // clicked outside comments popup
        ) {
            setIsOpen(false);
        }
    }, []);
    const videoRef: any = useRef(null);

    const handlePause = () => {
        if (!videoRef.current) return;

        if (videoRef.current.paused) {
            videoRef.current.play();
            console.log("Video is now playing");
        } else {
            videoRef.current.pause();
        }
    };


    const handleFavorite = async (id: number) => {
        if (Token) {
            await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/favorites`, {
                object_id: id,
                object_type: 'Reel'
            }).then(() => {
                const newReel = { ...reel, is_favorite: !reel.is_favorite, likes_count: reel.is_favorite ? reel.likes_count - 1 : reel.likes_count + 1 };
                setReel(newReel);
            }).catch((err) => console.log(err))
        } else {
            dispatch(showToast(t(`product_details.login_first`), 'error'));
        }
    }

    // Function to fetch comments for current story
    const fetchComments = () => {
        axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/comments/type`, {
            object_id: reel?.id,
            object_type: 'Reel'
        }).then((res) => {
            setComments(res?.data?.data)
        }).catch((err) => console.log(err))
    };
    // Function to handle opening comments
    const handleOpenComments = () => {
        fetchComments();
        setShowComments(true);
    };

    const handlePostComment = async () => {
        if (Token) {
            if (!newComment.trim()) return;

            if (!reel) return;

            axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/comments`, {
                object_id: reel?.id,
                object_type: 'Reel',
                comment: newComment
            }).then(() => {
                const newReel = { ...reel, comments_count: reel.comments_count + 1 };
                setReel(newReel);
                fetchComments();
                setNewComment('');
            }).catch((err) => console.log(err))
        } else {
            dispatch(showToast(t(`product_details.login_first`), 'error'));
        }
    };

    const handleLikeComment = async (commentId: number) => {
        if (Token) {
            await axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/favorites`, {
                object_id: commentId,
                object_type: 'Comment'
            }).then((res) => {
                const newArray = comments.map((item: any) => {
                    return {
                        ...item,
                        favourite: item.id === commentId ? res?.data?.data?.is_favorite : item.favourite,
                        likes_count: item.id === commentId ? res?.data?.data?.total : item.likes_count
                    }
                })
                setComments(newArray)
            }).catch((err) => console.log(err))
        } else {
            dispatch(showToast(t(`product_details.login_first`), 'error'));
        }
    };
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
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [isOpen]);

    return (
        <div className=''>
            <div className='w-[295px] md:w-full lg:w-[295px] h-[390px] shrink-0 rounded-[11px] relative overflow-hidden flex flex-col items-start justify-end'>
                <img src={reel?.reel_thumb || "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"} alt="Video Thumbnail" className='absolute top-0 left-0 w-full h-full object-cover' />
                <div className='bg-gradient-to-b form-[#fff]/0 via-[#fff]/30 to-black absolute top-0 left-0 w-full h-full z-[1]' />
                <button onClick={() => setIsOpen(true)} title='start' type='button' className='absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] z-[1]'>
                    <img src="/images/icons/showIcon.png" alt="Play" className='w-[40px] h-[40px] object-cover' />
                </button>
                <div className='flex flex-col relative z-[4] px-[10px] pb-[18px]'>
                    <span className='font-bold text-[14px] text-white'>{reel?.title}</span>
                    <span className='font-[400] text-[11px] max-w-[200px] mt-[11px] text-[#DADADA]'>{reel?.description}</span>
                    <div className='flex flex-row items-center mt-[12px] gap-2'>
                        <div className='flex flex-row items-center gap-[2.5px]'>
                            <img src="/images/icons/heart.png" alt="Heart Icon" />
                            <span className='text-[14px] font-[400] text-white/80'>{reel?.likes_count}</span>
                        </div>
                        <div className='flex flex-row items-center gap-[2.5px]'>
                            <img src="/images/icons/comment.png" alt="Heart Icon" />
                            <span className='text-[14px] font-[400] text-white/80'>{reel?.comments_count}</span>
                        </div>
                        <div className='flex flex-row items-center gap-[2.5px]'>
                            <img src="/images/icons/share.png" alt="Heart Icon" />
                            <span className='text-[14px] font-[400] text-white/80'>{reel?.shares_count}</span>
                        </div>
                    </div>
                </div>
            </div>
            {
                isOpen &&
                <div className="fixed inset-0 flex items-center justify-center bg-black/30 flex-col backdrop-blur-sm z-[10000000000]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        className="relative  overflow-y-auto h-screen w-screen md:w-[90%] z-[10000000000] lg:w-screen bg-transparent py-[60px] flex flex-col justify-center items-center"
                    >
                        <div
                            ref={popupRef}
                            className="w-[calc(100vw-20px)] md:w-[calc(100vw-90px)] relative mx-2.5 md:mx-[45px] h-[845px] bg-black border-white border-[5px]  overflow-hidden rounded-[30px] flex flex-col"
                        >
                            <button onClick={() => setIsOpen(false)} className="text-[18px] absolute top-3 md:top-[34px] end-2.5 md:end-[22px] z-[10] font-bold text-white backdrop-blur-3xl w-[40px] h-[40px] rounded-full items-center flex justify-center bg-black/40">
                                x
                            </button>

                            <video ref={videoRef} src={reel?.reel || 'https://www.w3schools.com/html/mov_bbb.mp4'} onClick={handlePause} autoPlay loop className='w-full h-full absolute top-0 left-0 z-4' />


                            {/* <div className='flex flex-row items-center absolute top-[34px] start-[34px] z-[4]'>
                                <img src="https://images.unsplash.com/photo-1587614313085-5da51cebd8ac?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Person Image" className='w-[66px] h-[66px] rounded-full border-[2px] border-white' />
                                <span className='ms-[22px] text-white font-bold text-[26px]'>مؤثرة_الموضة</span>
                            </div> */}
                            <div className='flex flex-col  absolute bottom-[10px] md:bottom-[34px] start-[10px] md:start-[34px] z-[4]'>
                                {/* <button className='text-[12px] font-bold text-white h-[30px] md:h-[42px] w-fit rounded-full px-[10px] md:px-[33px] bg-gradient-to-r from-main-color to-second-color'>
                                    تسوق الان
                                </button> */}
                                <span className='text-[20px] md:text-[29px] font-bold text-white mt-2.5 '>{reel?.title}</span>
                                <span className='text-[16px] md:text-[24px] font-[400] text-white md:mt-5'>{reel?.description}</span>
                            </div>
                            {/* <div className="absolute bottom-10 end-[34px] max-w-[200px]">
                                <div className="relative z-[4] flex flex-col items-start">
                                    <span className="font-medium text-[15px] text-white">@ مؤثرة_الموضة</span>
                                    <img src="/images/logos/Logo.png" alt="VendorX Logo" className="w-[200px] h-[62px]" />
                                </div>
                            </div> */}
                            <div className='flex flex-col gap-[15px] z-[10] absolute end-[10px] md:end-[31px] top-1/2 -translate-y-1/2'>
                                <div className="flex flex-col items-center">
                                    <button title="like" type="button"
                                        onClick={() => handleFavorite(reel?.id || 0)}
                                        className={`w-[49px] h-[49px] rounded-full  ${reel?.is_favorite ? "bg-red-600" : "bg-[#FFFFFF]/[19%]"} gap-[8px] flex items-center justify-center`}>
                                        <img src="/images/icons/heart.png" alt="Heart Icon" className="mt-1" />
                                    </button>
                                    <span className="text-[19px] font-bold text-white/[75%]">{reel?.likes_count}</span>
                                </div>
                                <div className="flex flex-col items-center">
                                    <button onClick={handleOpenComments} title="like" type="button" className="w-[49px] h-[49px] rounded-full bg-white/[12%] gap-[8px]  backdrop-blur-3xl flex items-center justify-center">
                                        <img src="/images/icons/comment.png" alt="Heart Icon" />
                                    </button>
                                    <span className="text-[19px] font-bold text-white/[75%]">{reel?.comments_count}</span>
                                </div>
                                <div className="flex flex-col items-center">
                                    <button title="like" type="button" className="w-[49px] h-[49px] rounded-full bg-white/[12%] backdrop-blur-3xl gap-[8px] flex items-center justify-center">
                                        <img src="/images/icons/share.png" alt="Heart Icon" />
                                    </button>
                                    <span className="text-[19px] font-bold text-white/[75%]">{reel?.shares_count}</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            }
            {/* Comments Modal */}
            {showComments && (
                <div
                    id="main-comments-div"
                    className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-[100000000001]">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        onMouseDown={(e) => e.stopPropagation()}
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
                                        <div className="flex  justify-between items-start">
                                            <div className="flex flex-row items-center gap-2">
                                                {comment.user_image ?
                                                    <img
                                                        src={comment.user_image}
                                                        alt={comment.user_name}
                                                        className="w-8 h-8 rounded-full"
                                                    /> :
                                                    <svg className="shrink-0 w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M12.1207 12.78C12.0507 12.77 11.9607 12.77 11.8807 12.78C10.1207 12.72 8.7207 11.28 8.7207 9.50998C8.7207 7.69998 10.1807 6.22998 12.0007 6.22998C13.8107 6.22998 15.2807 7.69998 15.2807 9.50998C15.2707 11.28 13.8807 12.72 12.1207 12.78Z" className="stroke-main-color" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path> <path d="M18.7398 19.3801C16.9598 21.0101 14.5998 22.0001 11.9998 22.0001C9.39977 22.0001 7.03977 21.0101 5.25977 19.3801C5.35977 18.4401 5.95977 17.5201 7.02977 16.8001C9.76977 14.9801 14.2498 14.9801 16.9698 16.8001C18.0398 17.5201 18.6398 18.4401 18.7398 19.3801Z" className="stroke-main-color" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path> <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" className="stroke-main-color" stroke="#292D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path> </g></svg>
                                                }
                                                <div className="flex flex-col">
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
    )
}
