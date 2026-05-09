import { motion } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ReviewComponent } from "../orders/success/reviewComponent";

export default function RatePopUp({ isOpen, setIsOpen, customTabs, handleTabChange, handleSubmit, handleDownloadBill }: { isOpen: boolean, setIsOpen: (isOpen: boolean) => void, customTabs: any, handleTabChange: any, handleSubmit: any, handleDownloadBill: any }) {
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
                    <div className="flex flex-col bg-white px-4 py-4">
                        <h1 className="text-[16px] font-bold text-black mb-2 leading-[42px]">{t(`review.title`)}</h1>
                        <ReviewComponent
                            tabs={customTabs}
                            onTabChange={handleTabChange}
                            onSubmit={handleSubmit}
                            onDownloadBill={handleDownloadBill}
                        />
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
