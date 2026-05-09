import { motion } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

export default function ModelPopUp({ isOpen, handleClose }: { isOpen: boolean, handleClose: () => void }) {
    const popupRef = useRef<HTMLDivElement>(null);
    const { t } = useTranslation('', { keyPrefix: 'orders' });

    const handleClickOutside = useCallback(
        (event: MouseEvent) => {
            if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
                handleClose();
            }
        },
        [handleClose]
    );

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
    }, [isOpen])

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center  max-w-screen  my-container justify-center bg-black/30 backdrop-blur-sm z-[1000000]">
            <motion.div

                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className={`relative z-[4]  lg:backdrop-blur-[50px] overflow-y-auto  h-screen w-[90%] lg:w-screen my-container overflow-hidden 
                     flex flex-col justify-center items-center`}
            >
                <div ref={popupRef} className="w-[974px] h-[720px] flex flex-col gap-[21px] bg-[#FFFFFF] rounded-[50px] items-center justify-center mb-0 xl:-mb-2 relative z-[3]">
                    <img src="/images/backgrounds/bgDialog.png" alt="" className="w-full h-full absolute top-0 left-0" />
                    <div className="w-[150px] h-[150px] rounded-full flex items-center justify-center relative z-[2] bg-gradient-to-br from-[#10B981] to-[#059669] shadow-[0px_20px_40px_0px_rgba(16,185,129,0.40)]">
                        <img src="/images/icons/checkModel.png" alt="Icon Check" />
                    </div>
                    <span className="relative z-[2] max-w-[632px] font-extrabold text-center text-white text-[40px] mt-[20px]">
                        {t(`thank_you_message2`)}
                    </span>
                    <span className="relative z-[2] max-w-[676px] text-center font-[400] text-[20px] text-white mt-[20px]">{t(`feedback_helps`)}</span>
                    <Link to='/' className="text-[18px] relative z-[2] font-[400] text-white w-full max-w-[519px] rounded-[12px] flex items-center justify-center bg-gradient-to-r from-[#52EB44] to-[#0AC455] h-[54px] mt-[27px]">
                        {t(`return_to_login`)}
                    </Link>
                </div>
            </motion.div>
        </div>
    )
}
