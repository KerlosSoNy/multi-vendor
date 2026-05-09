import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import OldChats from "./oldChats";
import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../../utils/redux/store";
import { setChatMenuPopup } from "../../utils/redux/slices/chatRateSlice";
import { useTranslation } from "react-i18next";

export default function SideMenu({ error, oldChats }: { error?: string, oldChats?: any[] }) {
    const [isAnimating, setIsAnimating] = useState(false);
    const isOpen = useSelector((state: RootState) => state.rateChat.chatMenu);
    const isChatBody = useSelector((state: RootState) => state.rateChat.chatBody);
    const dispatch = useDispatch<AppDispatch>();
    const sideMenuRef = useRef<HTMLDivElement>(null);
    const { t } = useTranslation();
    const handleIsOpen = () => {
        if (isAnimating) return; // Prevent rapid clicking
        setIsAnimating(true);
        dispatch(setChatMenuPopup(!isOpen));
        setTimeout(() => setIsAnimating(false), 300);
    };



    const handleClose = () => {
        if (isAnimating || !isOpen) return;
        setIsAnimating(true);
        dispatch(setChatMenuPopup(false));
        setTimeout(() => setIsAnimating(false), 300);
    };

    // Click outside to close
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                isOpen &&
                sideMenuRef.current &&
                !sideMenuRef.current.contains(event.target as Node)
            ) {
                handleClose();
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, isAnimating]);

    // Prevent body scroll when menu is open (optional but recommended)
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    return (
        <>
            {/* Black overlay background */}
            <div
                className={`
                    fixed inset-0 bg-black/50 xl:bg-transparent z-[99999999]
                    transition-opacity duration-300 ease-out
                    xl:hidden
                    ${isOpen
                        ? "opacity-100 pointer-events-auto"
                        : "opacity-0 pointer-events-none"
                    }
                `}
                onClick={handleClose}
                aria-hidden="true"
            />
            <div
                ref={sideMenuRef}
                className={`
                ${(!isChatBody && isOpen) ? "lg:start-0 w-[300px] md:w-[235px] 3xl:w-[310px] md:border bg-red-500" : (isChatBody && isOpen) ? " rounded-[14px] w-[300px] md:w-[235px] 3xl:w-[310px]" : isOpen ? "w-[300px] md:w-[235px] 3xl:w-[310px] md:border  rounded-[14px]" : (isChatBody && !isOpen) ? "w-0 border-0 " : "lg:w-[74px] lg:start-0 "} 
                h-full md:h-[535px] xl:h-[585px] 2xl:h-[635px] 3xl:h-[835px] z-[100000000] 
                transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
                pb-2
                !font-neo
                overflow-hidden
                md:rounded-e-[14px] lg:rounded-e-[16px] bg-white/90 xl:bg-white/50 
                border-[#CBD5E1]  
                md:mt-4 lg:mt-10 xl:mt-14 3xl:mt-15 
                fixed md:start-6 top-1/2 -translate-y-1/2 
                backdrop-blur-[34px]
                shadow-lg hover:shadow-xl
            `}
            >
                <div className={`flex flex-col transition-all duration-300 ${isOpen ? "px-4 pt-3.5 lg:pt-7" : "items-center pt-7"}`}>
                    {/* Header Row */}
                    <div className="flex flex-row items-center justify-between min-h-[24px]">
                        {/* Title with fade and slide animation */}
                        <div className="flex flex-row w-full items-center justify-between">
                            <span
                                className={`
                            text-[16px] 3xl:text-[18px] font-medium text-black 
                            -ms-2 lg:ms-0 
                            transition-all duration-300 ease-out
                            ${isOpen
                                        ? "opacity-100 translate-x-0"
                                        : "opacity-0 -translate-x-4 absolute pointer-events-none"
                                    }
                        `}
                            >
                                {t("sidebar.previousChats")}
                            </span>
                            <button onClick={handleIsOpen} aria-label="Close" className={`${isOpen ? "block" : "hidden"} md:hidden`}>
                                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2.29971 0.772386L11.5682 10.041C11.773 10.2459 11.889 10.5227 11.8907 10.8107C11.8924 11.0987 11.7797 11.3743 11.5772 11.5767C11.3748 11.7791 11.0993 11.8919 10.8113 11.8902C10.5233 11.8885 10.2464 11.7725 10.0416 11.5676L0.773147 2.29898C0.568302 2.09413 0.452263 1.81726 0.450559 1.52926C0.448855 1.24126 0.561625 0.965738 0.76406 0.763299C0.966496 0.560859 1.24201 0.448088 1.53001 0.449792C1.818 0.451496 2.09487 0.567536 2.29971 0.772386Z" fill="black" />
                                    <path d="M10.0421 0.772386L0.77364 10.041C0.568794 10.2459 0.452756 10.5227 0.451052 10.8107C0.449347 11.0987 0.562118 11.3743 0.764553 11.5767C0.966989 11.7791 1.24251 11.8919 1.5305 11.8902C1.81849 11.8885 2.09536 11.7725 2.30021 11.5676L11.5686 2.29898C11.7735 2.09413 11.8895 1.81726 11.8912 1.52926C11.8929 1.24126 11.7802 0.965738 11.5777 0.763299C11.3753 0.560859 11.0998 0.448088 10.8118 0.449792C10.5238 0.451496 10.2469 0.567536 10.0421 0.772386Z" fill="black" />
                                </svg>
                            </button>
                        </div>


                        {/* Toggle Button with rotation */}

                        {!isChatBody && <button
                            type="button"
                            onClick={handleIsOpen}
                            className={`
                            p-2 -m-2 rounded-lg
                            lg:block hidden
                            transition-all duration-200 ease-out
                            hover:bg-black/5 active:bg-black/10
                            active:scale-95
                            ${isAnimating ? "pointer-events-none" : ""}
                        `}
                            aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
                        >
                            <div className={`transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}>
                                {!isOpen ? (
                                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2 11C2 7.229 2 5.343 3.172 4.172C4.344 3.001 6.229 3 10 3H14C17.771 3 19.657 3 20.828 4.172C21.999 5.344 22 7.229 22 11V13C22 16.771 22 18.657 20.828 19.828C19.656 20.999 17.771 21 14 21H10C6.229 21 4.343 21 3.172 19.828C2.001 18.656 2 16.771 2 13V11Z" stroke="black" strokeWidth="1.5" />
                                        <path d="M15 21V3" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                ) : (
                                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2 11C2 7.229 2 5.343 3.172 4.172C4.344 3.001 6.229 3 10 3H14C17.771 3 19.657 3 20.828 4.172C21.999 5.344 22 7.229 22 11V13C22 16.771 22 18.657 20.828 19.828C19.656 20.999 17.771 21 14 21H10C6.229 21 4.343 21 3.172 19.828C2.001 18.656 2 16.771 2 13V11Z" stroke="black" strokeWidth="1.5" />
                                        <path d="M5.5 10H11.5M6.5 14H10.5M15 21V3" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
                                    </svg>
                                )}
                            </div>
                        </button>}
                    </div>

                    {/* New Chat Button - Expanded State */}
                    {!isChatBody && !error && <Link
                        to="/ai-chat"
                        className={`
                        lg:flex hidden
                        flex-row items-center gap-2 justify-center 
                        rounded-full bg-[#FF743C] h-[30px]
                        transition-all duration-300 ease-out
                        hover:bg-[#ff8a57] hover:scale-[1.02] hover:shadow-md
                        active:scale-[0.98]
                        ${isOpen
                                ? "mt-[21px] w-full opacity-100 translate-y-0"
                                : "mt-0 w-0 opacity-0 -translate-y-2 overflow-hidden pointer-events-none absolute"
                            }
                    `}
                    >
                        <svg
                            className={`transition-transform duration-300 ${isOpen ? "rotate-0" : "rotate-90"}`}
                            width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"
                        >
                            <g clipPath="url(#clip0_124_1407)">
                                <path d="M9.5625 6.75C9.5625 6.60082 9.50324 6.45774 9.39775 6.35225C9.29226 6.24676 9.14918 6.1875 9 6.1875C8.85082 6.1875 8.70774 6.24676 8.60225 6.35225C8.49676 6.45774 8.4375 6.60082 8.4375 6.75V8.4375H6.75C6.60082 8.4375 6.45774 8.49676 6.35225 8.60225C6.24676 8.70774 6.1875 8.85082 6.1875 9C6.1875 9.14918 6.24676 9.29226 6.35225 9.39775C6.45774 9.50324 6.60082 9.5625 6.75 9.5625H8.4375V11.25C8.4375 11.3992 8.49676 11.5423 8.60225 11.6477C8.70774 11.7532 8.85082 11.8125 9 11.8125C9.14918 11.8125 9.29226 11.7532 9.39775 11.6477C9.50324 11.5423 9.5625 11.3992 9.5625 11.25V9.5625H11.25C11.3992 9.5625 11.5423 9.50324 11.6477 9.39775C11.7532 9.29226 11.8125 9.14918 11.8125 9C11.8125 8.85082 11.7532 8.70774 11.6477 8.60225C11.5423 8.49676 11.3992 8.4375 11.25 8.4375H9.5625V6.75Z" fill="white" />
                                <path fillRule="evenodd" clipRule="evenodd" d="M9.04275 0.9375H8.95725C7.2255 0.9375 5.86875 0.9375 4.80975 1.08C3.72675 1.2255 2.87175 1.53 2.2005 2.2005C1.52925 2.87175 1.2255 3.72675 1.08 4.8105C0.9375 5.86875 0.9375 7.2255 0.9375 8.95725V9.04275C0.9375 10.7745 0.9375 12.1312 1.08 13.1902C1.2255 14.2732 1.53 15.1282 2.2005 15.7995C2.87175 16.4707 3.72675 16.7745 4.8105 16.92C5.86875 17.0625 7.2255 17.0625 8.95725 17.0625H9.04275C10.7745 17.0625 12.1312 17.0625 13.1902 16.92C14.2732 16.7745 15.1282 16.47 15.7995 15.7995C16.4707 15.1282 16.7745 14.2732 16.92 13.1895C17.0625 12.1312 17.0625 10.7745 17.0625 9.04275V8.95725C17.0625 7.2255 17.0625 5.86875 16.92 4.80975C16.7745 3.72675 16.47 2.87175 15.7995 2.2005C15.1282 1.52925 14.2732 1.2255 13.1895 1.08C12.1312 0.9375 10.7745 0.9375 9.04275 0.9375ZM2.99625 2.99625C3.42375 2.56875 4.00125 2.3235 4.9605 2.1945C5.9355 2.064 7.2165 2.0625 9 2.0625C10.7835 2.0625 12.0645 2.064 13.0395 2.1945C13.9987 2.3235 14.577 2.5695 15.0045 2.99625C15.4312 3.42375 15.6765 4.00125 15.8055 4.9605C15.936 5.9355 15.9375 7.2165 15.9375 9C15.9375 10.7835 15.936 12.0645 15.8055 13.0395C15.6765 13.9987 15.4305 14.577 15.0037 15.0045C14.5762 15.4312 13.9987 15.6765 13.0395 15.8055C12.0645 15.936 10.7835 15.9375 9 15.9375C7.2165 15.9375 5.9355 15.936 4.9605 15.8055C4.00125 15.6765 3.423 15.4305 2.9955 15.0037C2.56875 14.5762 2.3235 13.9987 2.1945 13.0395C2.064 12.0645 2.0625 10.7835 2.0625 9C2.0625 7.2165 2.064 5.9355 2.1945 4.9605C2.3235 4.00125 2.5695 3.42375 2.99625 2.99625Z" fill="white" />
                            </g>
                            <defs>
                                <clipPath id="clip0_124_1407">
                                    <rect width="18" height="18" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                        <span className="text-[12px] font-bold text-white whitespace-nowrap">  {t("sidebar.newChat")}
                        </span>
                    </Link>}

                    {/* New Chat Button - Collapsed State (Icon Only) */}
                    {!isChatBody && !error && <Link
                        to="/ai-chat"
                        className={`
                            lg:block hidden
                        p-2 rounded-lg
                        transition-all duration-300 ease-out
                        hover:bg-black/5 active:bg-black/10
                        hover:scale-110 active:scale-95
                        ${!isOpen
                                ? "mt-5 opacity-100 translate-y-0"
                                : "mt-0 opacity-0 translate-y-2 absolute pointer-events-none"
                            }
                    `}
                    >
                        <svg
                            className="transition-transform duration-300 hover:rotate-90"
                            width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"
                        >
                            <path d="M12.75 9C12.75 8.80109 12.671 8.61032 12.5303 8.46967C12.3897 8.32902 12.1989 8.25 12 8.25C11.8011 8.25 11.6103 8.32902 11.4697 8.46967C11.329 8.61032 11.25 8.80109 11.25 9V11.25H9C8.80109 11.25 8.61032 11.329 8.46967 11.4697C8.32902 11.6103 8.25 11.8011 8.25 12C8.25 12.1989 8.32902 12.3897 8.46967 12.5303C8.61032 12.671 8.80109 12.75 9 12.75H11.25V15C11.25 15.1989 11.329 15.3897 11.4697 15.5303C11.6103 15.671 11.8011 15.75 12 15.75C12.1989 15.75 12.3897 15.671 12.5303 15.5303C12.671 15.3897 12.75 15.1989 12.75 15V12.75H15C15.1989 12.75 15.3897 12.671 15.5303 12.5303C15.671 12.3897 15.75 12.1989 15.75 12C15.75 11.8011 15.671 11.6103 15.5303 11.4697C15.3897 11.329 15.1989 11.25 15 11.25H12.75V9Z" fill="black" />
                            <path fillRule="evenodd" clipRule="evenodd" d="M12.057 1.25H11.943C9.634 1.25 7.825 1.25 6.413 1.44C4.969 1.634 3.829 2.04 2.934 2.934C2.039 3.829 1.634 4.969 1.44 6.414C1.25 7.825 1.25 9.634 1.25 11.943V12.057C1.25 14.366 1.25 16.175 1.44 17.587C1.634 19.031 2.04 20.171 2.934 21.066C3.829 21.961 4.969 22.366 6.414 22.56C7.825 22.75 9.634 22.75 11.943 22.75H12.057C14.366 22.75 16.175 22.75 17.587 22.56C19.031 22.366 20.171 21.96 21.066 21.066C21.961 20.171 22.366 19.031 22.56 17.586C22.75 16.175 22.75 14.366 22.75 12.057V11.943C22.75 9.634 22.75 7.825 22.56 6.413C22.366 4.969 21.96 3.829 21.066 2.934C20.171 2.039 19.031 1.634 17.586 1.44C16.175 1.25 14.366 1.25 12.057 1.25ZM3.995 3.995C4.565 3.425 5.335 3.098 6.614 2.926C7.914 2.752 9.622 2.75 12 2.75C14.378 2.75 16.086 2.752 17.386 2.926C18.665 3.098 19.436 3.426 20.006 3.995C20.575 4.565 20.902 5.335 21.074 6.614C21.248 7.914 21.25 9.622 21.25 12C21.25 14.378 21.248 16.086 21.074 17.386C20.902 18.665 20.574 19.436 20.005 20.006C19.435 20.575 18.665 20.902 17.386 21.074C16.086 21.248 14.378 21.25 12 21.25C9.622 21.25 7.914 21.248 6.614 21.074C5.335 20.902 4.564 20.574 3.994 20.005C3.425 19.435 3.098 18.665 2.926 17.386C2.752 16.086 2.75 14.378 2.75 12C2.75 9.622 2.752 7.914 2.926 6.614C3.098 5.335 3.426 4.565 3.995 3.995Z" fill="black" />
                        </svg>
                    </Link>}
                </div>

                {/* Old Chats Section with staggered animation */}
                {!error ? <div className={`transition-all w-full lg:pt-3.5 max-h-[calc(100%-53px)] lg:max-h-[calc(100%-123px)] overflow-y-auto scrollable-container lg:mt-5 overflow-x-hidden  lg:border-t border-dashed border-black/30 duration-300 delay-100 ${isOpen ? "opacity-100" : "opacity-70"}`}>
                    <OldChats oldChats={oldChats || []} isOpen={isOpen} />
                </div> : isOpen &&
                <div className="w-full h-[calc(100%-53px)] lg:h-[calc(100%-123px)] flex flex-col items-center justify-center">
                    <img src="/images/icons/bad.png" alt="Bad Request" className="w-[70%]" />
                    <span className="font-medium text-[16px] text-dark-text">{error}</span>
                </div>}
            </div>
        </>
    );
}