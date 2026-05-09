import { motion } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

export default function PopupTrackOrder({ isOpen, setIsOpen, data }: { isOpen: boolean, setIsOpen: (isOpen: boolean) => void, data: any }) {
    const popupRef = useRef<HTMLDivElement>(null);
    const handleClickOutside = useCallback(
        (event: MouseEvent) => {
            if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        },
        []
    );
    const { t } = useTranslation();
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen])
    useEffect(() => {
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, handleClickOutside]);

    if (!isOpen) {
        return null;
    }
    return (
        <div className="fixed inset-0 flex items-center  max-w-screen  my-container justify-center bg-black/70 backdrop-blur-sm z-[1000000]">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                onClick={(e) => e.stopPropagation()}
                className={`relative z-[4]  lg:backdrop-blur-[50px] overflow-y-auto  h-screen w-[90%] lg:w-screen my-container overflow-hidden 
                    bg-transparent flex flex-col justify-center items-center`}
            >
                <div ref={popupRef} className="w-full lg:w-[359px] max-h-[90vh] overflow-y-auto flex flex-col   rounded-[24px]  relative overflow-hidden z-[3]">
                    <div className="flex flex-col  relative rounded-[16px] bg-white py-[34px] px-[16px] shadow-[0px_0px_44px_0px_rgba(0,0,0,0.10)]">
                        <img src="/images/new/backgrounds/orderDetails.png" alt="Bg" className="w-full h-full absolute bottom-0 left-0 rounded-[16px] object-cover" />
                        <div className="w-full h-[200px] absolute top-0 start-0" >
                            <div className="w-full h-full relative bg-gradient-to-bl from-main-color overflow-hidden to-second-color rounded-t-[16px]">
                                <div className="bg-black/10 w-[800px] h-[600px] rounded-full absolute top-[-380px] start-10 rotate-12 " />
                            </div>
                        </div>
                        <div className="flex flex-row items-center w-full justify-between relative z-2">
                            <span className="text-[#fff] text-[14px] lg:text-[16px] font-medium max-w-[70%]">{t(`tracking.leftSide.completedOperations`)}</span>
                            <div className="flex flex-row items-center gap-2">
                                <span className="text-[18px] lg:text-[20px] font-extrabold text-[#fff]">{data?.order_logs?.length}</span>
                                <span className="text-[14px] lg:text-[16px] text-[#fff]">{t(`tracking.leftSide.operations`)} </span>
                            </div>
                        </div>
                        <div className="flex flex-col w-full border-t-[2px] border-[#fff] relative z-2 mt-[14px] pt-[12px]">
                            <span className="text-[16px] font-medium text-[#fff]">{t(`tracking.leftSide.currentLocation`)}</span>
                            <div className="flex flex-col bg-white px-[14px] pb-[37px] pt-6 rounded-[16px] mt-4">
                                <div className="flex flex-row items-center gap-1.5">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M17.657 5.30475C14.533 2.23175 9.46802 2.23175 6.34402 5.30475C5.6023 6.02938 5.01293 6.89498 4.61053 7.85066C4.20814 8.80634 4.00085 9.83281 4.00085 10.8698C4.00085 11.9067 4.20814 12.9332 4.61053 13.8888C5.01293 14.8445 5.6023 15.7101 6.34402 16.4347L12 21.9998L17.657 16.4347C18.3987 15.7101 18.9881 14.8445 19.3905 13.8888C19.7929 12.9332 20.0002 11.9067 20.0002 10.8698C20.0002 9.83281 19.7929 8.80634 19.3905 7.85066C18.9881 6.89498 18.3987 6.02938 17.657 5.30475ZM12 13.4998C11.332 13.4998 10.705 13.2397 10.232 12.7677C9.76377 12.2985 9.50079 11.6627 9.50079 10.9997C9.50079 10.3368 9.76377 9.701 10.232 9.23175C10.704 8.75975 11.332 8.49975 12 8.49975C12.668 8.49975 13.296 8.75975 13.768 9.23175C14.2363 9.701 14.4992 10.3368 14.4992 10.9997C14.4992 11.6627 14.2363 12.2985 13.768 12.7677C13.296 13.2397 12.668 13.4998 12 13.4998Z" fill="#FF743C" />
                                    </svg>
                                    <span className="text-[14px] text-[#FF743C]">{t(`tracking.leftSide.currentLocationDetails`)}</span>
                                </div>
                                <div className="flex flex-row items-center gap-4 mt-[18px] ps-2.5">
                                    <div className="w-[4px] h-[26px] rounded-e-[10px] bg-[#FF743C]" />
                                    <span className="text-[14px] font-bold text-[#1F1F1F]">{t(`tracking.leftSide.onTheWayToNextDestination`)}</span>
                                </div>
                                <div className="bg-[#F4F4F5] w-full flex flex-col rounded-[16px] mt-[20px] px-[30px] py-[18px]">
                                    <span className="text-[14px] font-light text-[#222222]">{t(`tracking.leftSide.receiver`)}</span>
                                    <div className="flex flex-row items-center gap-[6px] mt-2.5">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path className="fill-main-color" d="M10 8.33268C11.841 8.33268 13.3334 6.8403 13.3334 4.99935C13.3334 3.1584 11.841 1.66602 10 1.66602C8.15907 1.66602 6.66669 3.1584 6.66669 4.99935C6.66669 6.8403 8.15907 8.33268 10 8.33268Z" fill="#027FBF" />
                                            <path className="fill-main-color" d="M10 17.5007C13.2217 17.5007 15.8334 16.0083 15.8334 14.1673C15.8334 12.3264 13.2217 10.834 10 10.834C6.77836 10.834 4.16669 12.3264 4.16669 14.1673C4.16669 16.0083 6.77836 17.5007 10 17.5007Z" fill="#027FBF" />
                                        </svg>
                                        <span className="font-semibold text-[14px] text-[#222222]">شمس حسان</span>
                                    </div>
                                    <div className="flex flex-col  mt-[18px] pt-2.5 border-t border-dashed border-black/30">
                                        <span className="text-[14px] font-light text-[#222222]">{t(`tracking.leftSide.pickupLocation`)}</span>
                                        <div className="flex flex-row items-center gap-[6px] mt-2.5 ">
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M14.7142 4.42062C12.1109 1.85979 7.89002 1.85979 5.28668 4.42062C4.66859 5.02449 4.17744 5.74582 3.84211 6.54222C3.50679 7.33861 3.33405 8.19401 3.33405 9.05813C3.33405 9.92224 3.50679 10.7776 3.84211 11.574C4.17744 12.3704 4.66859 13.0918 5.28668 13.6956L10 18.3331L14.7142 13.6956C15.3323 13.0918 15.8234 12.3704 16.1588 11.574C16.4941 10.7776 16.6668 9.92224 16.6668 9.05813C16.6668 8.19401 16.4941 7.33861 16.1588 6.54222C15.8234 5.74582 15.3323 5.02449 14.7142 4.42062ZM10 11.2498C9.44335 11.2498 8.92085 11.0331 8.52668 10.6398C8.13648 10.2487 7.91733 9.71888 7.91733 9.16646C7.91733 8.61403 8.13648 8.08417 8.52668 7.69312C8.92002 7.29979 9.44335 7.08312 10 7.08312C10.5567 7.08312 11.08 7.29979 11.4733 7.69312C11.8636 8.08417 12.0827 8.61403 12.0827 9.16646C12.0827 9.71888 11.8636 10.2487 11.4733 10.6398C11.08 11.0331 10.5567 11.2498 10 11.2498Z" fill="#068787" />
                                            </svg>
                                            <span className="font-semibold text-[14px] text-[#222222]">شارع عبد الرحيم محمود عند مدرسة الماجدة</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-row items-center gap-4 mt-[18px] ps-2.5">
                                    <div className="w-[4px] h-[26px] rounded-e-[10px] bg-[#FF743C]" />
                                    <span className="text-[14px] font-bold text-[#1F1F1F]">{t('tracking.rightSide.stats.shipped')}</span>
                                </div>
                                <div className="grid grid-cols-1 gap-[10px] mt-[16px]">
                                    <div className="flex flex-row items-center justify-between h-[50px] px-4 rounded-[8px] bg-white border border-[#D9D9D9]">
                                        <div className="flex flex-row items-center gap-[6px] mt-[4px]">
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path fillRule="evenodd" clipRule="evenodd" d="M8 16C10.1217 16 12.1566 15.1571 13.6569 13.6569C15.1571 12.1566 16 10.1217 16 8C16 5.87827 15.1571 3.84344 13.6569 2.34315C12.1566 0.842855 10.1217 0 8 0C5.87827 0 3.84344 0.842855 2.34315 2.34315C0.842855 3.84344 0 5.87827 0 8C0 10.1217 0.842855 12.1566 2.34315 13.6569C3.84344 15.1571 5.87827 16 8 16ZM9.2 4.8C9.2 4.48174 9.07357 4.17652 8.84853 3.95147C8.62349 3.72643 8.31826 3.6 8 3.6C7.68174 3.6 7.37651 3.72643 7.15147 3.95147C6.92643 4.17652 6.8 4.48174 6.8 4.8V7.7536C6.8 8.0416 6.904 8.3216 7.0928 8.5392L8.6928 10.3856C8.79597 10.5047 8.92159 10.6024 9.06249 10.673C9.2034 10.7436 9.35683 10.7857 9.51402 10.797C9.67121 10.8083 9.82908 10.7885 9.97863 10.7388C10.1282 10.6891 10.2665 10.6104 10.3856 10.5072C10.5047 10.404 10.6024 10.2784 10.673 10.1375C10.7436 9.9966 10.7857 9.84318 10.797 9.68598C10.8083 9.52879 10.7885 9.37092 10.7388 9.22137C10.6891 9.07182 10.6104 8.93353 10.5072 8.8144L9.2 7.3056V4.8Z" fill="#725DFF" />
                                            </svg>
                                            <span className="text-[#222222] text-[14px] ">{t(`tracking.leftSide.timing`)}</span>
                                        </div>
                                        <span className="text-[14px] text-[#222222] font-bold">{t(`tracking.leftSide.time`)}</span>
                                    </div>
                                    <div className="flex flex-row items-center justify-between h-[50px] px-4 rounded-[8px] bg-white border border-[#D9D9D9]">
                                        <div className="flex flex-row items-center gap-[6px] mt-[4px]">
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M6.45838 2.08398C6.45838 1.91822 6.39253 1.75925 6.27532 1.64204C6.15811 1.52483 5.99914 1.45898 5.83338 1.45898C5.66762 1.45898 5.50865 1.52483 5.39144 1.64204C5.27423 1.75925 5.20838 1.91822 5.20838 2.08398V3.40065C4.00838 3.49648 3.22171 3.73148 2.64338 4.31065C2.06421 4.88898 1.82921 5.67648 1.73254 6.87565H18.2675C18.1709 5.67565 17.9359 4.88898 17.3567 4.31065C16.7784 3.73148 15.9909 3.49648 14.7917 3.39982V2.08398C14.7917 1.91822 14.7259 1.75925 14.6087 1.64204C14.4914 1.52483 14.3325 1.45898 14.1667 1.45898C14.001 1.45898 13.842 1.52483 13.7248 1.64204C13.6076 1.75925 13.5417 1.91822 13.5417 2.08398V3.34482C12.9875 3.33398 12.3659 3.33398 11.6667 3.33398H8.33338C7.63421 3.33398 7.01254 3.33398 6.45838 3.34482V2.08398Z" fill="#FD856E" />
                                                <path fillRule="evenodd" clipRule="evenodd" d="M1.66667 10C1.66667 9.30083 1.66667 8.67917 1.67751 8.125H18.3225C18.3333 8.67917 18.3333 9.30083 18.3333 10V11.6667C18.3333 14.8092 18.3333 16.3808 17.3567 17.3567C16.38 18.3325 14.8092 18.3333 11.6667 18.3333H8.33334C5.19084 18.3333 3.61917 18.3333 2.64334 17.3567C1.66751 16.38 1.66667 14.8092 1.66667 11.6667V10ZM14.1667 11.6667C14.3877 11.6667 14.5996 11.5789 14.7559 11.4226C14.9122 11.2663 15 11.0543 15 10.8333C15 10.6123 14.9122 10.4004 14.7559 10.2441C14.5996 10.0878 14.3877 10 14.1667 10C13.9457 10 13.7337 10.0878 13.5774 10.2441C13.4211 10.4004 13.3333 10.6123 13.3333 10.8333C13.3333 11.0543 13.4211 11.2663 13.5774 11.4226C13.7337 11.5789 13.9457 11.6667 14.1667 11.6667ZM14.1667 15C14.3877 15 14.5996 14.9122 14.7559 14.7559C14.9122 14.5996 15 14.3877 15 14.1667C15 13.9457 14.9122 13.7337 14.7559 13.5774C14.5996 13.4211 14.3877 13.3333 14.1667 13.3333C13.9457 13.3333 13.7337 13.4211 13.5774 13.5774C13.4211 13.7337 13.3333 13.9457 13.3333 14.1667C13.3333 14.3877 13.4211 14.5996 13.5774 14.7559C13.7337 14.9122 13.9457 15 14.1667 15ZM10.8333 10.8333C10.8333 11.0543 10.7455 11.2663 10.5893 11.4226C10.433 11.5789 10.221 11.6667 10 11.6667C9.77899 11.6667 9.56703 11.5789 9.41075 11.4226C9.25447 11.2663 9.16667 11.0543 9.16667 10.8333C9.16667 10.6123 9.25447 10.4004 9.41075 10.2441C9.56703 10.0878 9.77899 10 10 10C10.221 10 10.433 10.0878 10.5893 10.2441C10.7455 10.4004 10.8333 10.6123 10.8333 10.8333ZM10.8333 14.1667C10.8333 14.3877 10.7455 14.5996 10.5893 14.7559C10.433 14.9122 10.221 15 10 15C9.77899 15 9.56703 14.9122 9.41075 14.7559C9.25447 14.5996 9.16667 14.3877 9.16667 14.1667C9.16667 13.9457 9.25447 13.7337 9.41075 13.5774C9.56703 13.4211 9.77899 13.3333 10 13.3333C10.221 13.3333 10.433 13.4211 10.5893 13.5774C10.7455 13.7337 10.8333 13.9457 10.8333 14.1667ZM5.83334 11.6667C6.05435 11.6667 6.26631 11.5789 6.42259 11.4226C6.57887 11.2663 6.66667 11.0543 6.66667 10.8333C6.66667 10.6123 6.57887 10.4004 6.42259 10.2441C6.26631 10.0878 6.05435 10 5.83334 10C5.61232 10 5.40036 10.0878 5.24408 10.2441C5.0878 10.4004 5 10.6123 5 10.8333C5 11.0543 5.0878 11.2663 5.24408 11.4226C5.40036 11.5789 5.61232 11.6667 5.83334 11.6667ZM5.83334 15C6.05435 15 6.26631 14.9122 6.42259 14.7559C6.57887 14.5996 6.66667 14.3877 6.66667 14.1667C6.66667 13.9457 6.57887 13.7337 6.42259 13.5774C6.26631 13.4211 6.05435 13.3333 5.83334 13.3333C5.61232 13.3333 5.40036 13.4211 5.24408 13.5774C5.0878 13.7337 5 13.9457 5 14.1667C5 14.3877 5.0878 14.5996 5.24408 14.7559C5.40036 14.9122 5.61232 15 5.83334 15Z" fill="#FD856E" />
                                            </svg>
                                            <span className="text-[#222222] text-[14px] font-light">{t(`tracking.leftSide.dateLabel`)}</span>
                                        </div>
                                        <span className="font-bold text-[14px] text-[#222222] ">{t(`tracking.leftSide.date`)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
