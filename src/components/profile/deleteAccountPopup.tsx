import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import type { AppDispatch, RootState } from "../../utils/redux/store";
import { useDispatch, useSelector } from "react-redux";
import { setDeleteAccount } from "../../utils/redux/slices/addressDialog";
import { useTranslation } from "react-i18next";
import { HttpMethod } from "../../utils/hooks/useApi";
import { useMultiApi } from "../../utils/hooks/useMultiApi";
import { showToast } from "../../utils/redux/slices/toast";


export default function DeleteAccountPopup() {
    const popupRef = useRef<HTMLDivElement>(null);
    const { i18n, t } = useTranslation('', { keyPrefix: 'delete_account' })
    const dispatch = useDispatch<AppDispatch>()
    const isOpen = useSelector((state: RootState) => state.addressDialogSlice.deleteAccount);
    const handleClickOutside = useCallback(
        (event: MouseEvent) => {
            if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
                dispatch(setDeleteAccount(false));
            }
        },
        [dispatch]
    );
    const { returnedData, fetchData } = useMultiApi();

    useEffect(() => {
        fetchData('reasons', {
            endPoint: "settings/deactivate/reasons",
            method: HttpMethod.GET
        });
    }, [i18n?.language])

    const [selected, setSelected] = useState<string | null>(null);
    const [otherText, setOtherText] = useState("");

    const handleSelect = (value: string) => {
        setSelected(value);
        if (value !== "أخرى") {
            setOtherText("");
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
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
    }, [isOpen])

    useEffect(() => {
        if (isOpen && popupRef.current) {
            popupRef.current.scrollTo({ top: 0, behavior: "instant" });
        }
    }, [isOpen]);

    const handleSubmit = async () => {
        if (!selected) {
            dispatch(showToast(t('select_reason'), "error"));
            return;
        } else {
            const res = await fetchData('reason', {
                endPoint: "settings/deactivate",
                method: HttpMethod.POST,
            }, {
                reason_id: selected,
            });
            if (res?.status === 200) {
                window.location.href = '/';
                localStorage.clear();
                dispatch(setDeleteAccount(false));
            } else {
                dispatch(showToast(res?.response?.data?.message, "error"));
            }
        }
    }
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 flex items-center  max-w-screen  my-container justify-center bg-black/30 backdrop-blur-sm z-[10000000000]">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className={`relative z-[4]  lg:backdrop-blur-[50px] max-h-full h-screen w-[95%] lg:w-screen my-container overflow-hidden xl:ps-[20px] 3xl:ps-[62px] pe-0 xl:pe-[20px] 3xl:pe-[69px]
                 py-[60px] xl:py-[32px] flex flex-col justify-center items-center`}
            >
                <div ref={popupRef} className="max-w-[956px] lg:min-w-[950px] min-h-[622px] h-fit max-h-full overflow-y-auto flex flex-col md:flex-row bg-[#FFFFFF] rounded-[20px] relative mb-0 z-[3]">
                    <div className="md:w-full lg:w-[575px] relative flex flex-col justify-between ps-[14px] lg:ps-[50px] pt-[29px] pb-[37px] pe-[14px]  xl:pe-[84px]">
                        <div className="flex flex-col">
                            <img src="/images/backgrounds/bgPopUp.png" alt="Background " className={`absolute top-0 left-0 w-full h-full object-cover ${i18n.language === 'en' && 'rotate-y-180'}`} />
                            <div className="flex mb-2 md:hidden flex-col h-fit w-full bg-gradient-to-br from-main-color to-third-color  max-w-[calc(100%-20px)] mx-[10px] lg:max-w-[346px] items-center justify-center py-[50px] px-2.5 lg:px-[34px] bg-white/15 border-[1px] border-white/20 rounded-[20px] backdrop-blur-[4px] z-[10]">
                                <img src="/images/logos/denied.png" alt="Email Icon" className="w-[141px] h-[141px]" />
                                <span className="mt-[14px] text-[20px] font-bold text-white">{t(`delete_account`)}</span>
                                <span className="font-[400] text-[14px] text-white text-center">{t(`temporary_deactivation_notice`)}</span>
                            </div>
                            <span className="font-bold text-[18px] text-main-color">{t('delete_account_reason')}</span>
                            <span className="font-[400] text-[15px] lg:text-[18px] text-[#777777] max-w-[422px] mt-2.5">{t(`improve_experience`)}</span>
                            <div className="grid grid-cols-2 gap-[15px] relative z-[3] mt-2.5">
                                {returnedData?.reasons?.length > 0 && returnedData?.reasons?.map((reason: any, index: number) => (
                                    <label
                                        onClick={() => handleSelect(reason.id)}
                                        key={index}
                                        className={`flex items-center justify-start gap-2 border h-[44px] lg:h-[54px] rounded-[12px] px-[14px] py-[18.5px] cursor-pointe backdrop-blur-3xl  ${selected === reason.id ? "border-main-color bg-[#FF7043]/30" : "border-gray-300 bg-white"
                                            }`}
                                    >
                                        <div className={`w-[15px] lg:w-[20px] h-[15px] lg:h-[20px] rounded-full ${selected === reason.id ? "bg-main-color" : "bg-white"} border-[2px] border-main-color flex items-center justify-center`}>
                                            {selected === reason.id &&
                                                <svg width="13" height="10" viewBox="0 0 13 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M11.333 1.66675L4.66634 8.33341L1.33301 5.00008" stroke="white" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            }
                                        </div>
                                        <span className="font-[400] text-[#555555] text-[12px] lg:text-[14px]">{i18n.language === 'ar' ? reason?.reason_ar : reason?.reason_en}</span>
                                    </label>
                                ))}

                            </div>
                        </div>
                        <div>
                            {selected === "أخرى" && (
                                <div className="flex flex-col relative z-[3] bg-white mt-[30px] rounded-[15px] ps-[20px] pb-[23px] pe-[51px] pt-[20px]">
                                    <span className="text-[14px] font-bold text-[#555555]">{t(`help_us_improve`)}</span>
                                    <textarea
                                        className="col-span-2 bg-[#FAFAFA] border border-[#E0E0E0] rounded-[12px] p-2 mt-2.5 relative z-[3] text-[14px] text-[#757575]"
                                        placeholder={t(`share_thoughts`)}
                                        value={otherText}
                                        onChange={(e) => setOtherText(e.target.value)}
                                    />
                                </div>
                            )}
                            <div className="w-full grid grid-cols-2 gap-[15px] mt-[52px] relative z-[2]">
                                <button onClick={() => dispatch(setDeleteAccount(false))} className="w-full h-[38px] md:h-[58px] flex items-center justify-center border border-[#E0E0E0] bg-white font-bold text-[16px] text-[#666666] rounded-full">
                                    {t(`cancel`)}
                                </button>
                                <button onClick={handleSubmit} className="w-full h-[38px] md:h-[58px] flex items-center justify-center shadow-[0px_5px_15px_0px_rgba(255,107,107,0.30)] bg-[#BBBBBB] font-bold text-[16px] text-[white] rounded-full">
                                    {t(`confirm_deletion`)}
                                </button>
                            </div>
                        </div>
                    </div>
                    {/* Text Side */}
                    <div className="w-full shrink-0 h-fit  md:h-full py-5 md:w-[340px]  lg:w-[381px] relative hidden md:flex flex-col items-center overflow-hidden justify-center bg-gradient-to-br from-main-color to-third-color ">
                        <div className={`w-[802px] h-[1203px] bg-main-color absolute circleSettingProfile -top-46 -end-112 z-10 ${i18n.language === 'ar' ? 'rotate-[-20deg]' : 'rotate-[20deg]'}`} />
                        <div className={`w-[802px] h-[1203px] bg-[#fff]/20 absolute circleSettingProfile2 -top-42 -end-84 z-5 ${i18n.language === 'ar' ? 'rotate-[-30deg]' : 'rotate-[30deg]'} `} />
                        <div className="flex flex-col h-fit w-full max-w-[calc(100%-20px)] mx-[10px] lg:max-w-[346px] items-center justify-center py-[50px] px-2.5 lg:px-[34px] bg-white/15 border-[1px] border-white/20 rounded-[20px] backdrop-blur-[4px] z-[10]">
                            <img src="/images/logos/denied.png" alt="Email Icon" className="w-[141px] h-[141px]" />
                            <span className="mt-[14px] text-[20px] font-bold text-white">{t(`delete_account`)}</span>
                            <span className="font-[400] text-[14px] text-white text-center">{t(`temporary_deactivation_notice`)}</span>
                        </div>
                    </div>
                    {/* Close Button */}
                    <button type="button" title="Close" onClick={() => dispatch(setDeleteAccount(false))} className="absolute top-[25px] bg-black/30 md:bg-transparent rounded-full end-[15px] z-[20]">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="24" height="24" rx="12" fill="white" fillOpacity="0.2" />
                            <rect x="8" y="7" width="12" height="2" transform="rotate(45 8 7)" fill="white" />
                            <rect x="7" y="16" width="12" height="2" transform="rotate(-45 7 16)" fill="white" />
                        </svg>
                    </button>
                </div>
            </motion.div>
        </div>
    )
}
