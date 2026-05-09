import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { setOtpPopup } from "../../utils/redux/slices/otpPopupSlice";
import type { AppDispatch, RootState } from "../../utils/redux/store";
import { HttpMethod, useApi } from "../../utils/hooks/useApi";
import axiosInstance from "../../utils/axios/axsionInstance";
import { showToast } from "../../utils/redux/slices/toast";

export default function OtpPopUp() {
    const { t, i18n } = useTranslation();
    const popupRef: any = useRef<HTMLDivElement | null>(null);
    const dispatch = useDispatch<AppDispatch>();
    const [otp, setOtp] = useState<string[]>(['', '', '', '']);
    const [old_mobile, setOldMobile] = useState('')
    const [old_email, setOldEmail] = useState('')
    const [changedIdentifier, setChangedIdentifier] = useState('')
    const typeOfOtp = useSelector((state: RootState) => state.typeOfOtpSlice)
    const isOpen = useSelector((state: RootState) => state.OtpPopupSlice);
    const [timeLeft, setTimeLeft] = useState(60);
    const [showResend, setShowResend] = useState(false);

    useEffect(() => {
        if (typeOfOtp === 'mobile') {
            setChangedIdentifier(old_mobile)
        } else if (typeOfOtp === 'email') {
            setChangedIdentifier(old_email)
        }
    }, [typeOfOtp])

    const { fetchData, loading } = useApi({
        endPoint: "otp/verify-change",
        method: HttpMethod.POST,
        payload: {
            otp: +(otp.join('')),
            type: typeOfOtp
        },
    })

    const handleSubmit = async () => {
        const res = await fetchData();
        if (res?.data?.status) {
            if (typeOfOtp === 'mobile') {
                setOldMobile(res.data.data)
                localStorage.setItem('user', JSON.stringify({ ...JSON.parse(localStorage.getItem('user') || ''), mobile: res.data.data?.data }))
            }
            if (typeOfOtp === 'email') {
                setOldEmail(res.data.data)
                localStorage.setItem('user', JSON.stringify({ ...JSON.parse(localStorage.getItem('user') || ''), email: res.data.data?.data }))
            }
            setOtp(['', '', '', '']);
            dispatch(setOtpPopup(false))
        }
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
                dispatch(setOtpPopup(false))
                setOtp(['', '', '', '']);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [setOtpPopup]);

    useEffect(() => {
        if (timeLeft > 0) {
            const timer = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(timer);
        } else {
            setShowResend(true);
        }
    }, [timeLeft]);

    const handleResend = () => {
        axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/otp/resend`, {
            identifier: localStorage.getItem('identifier')?.charAt(0) === '+' ? localStorage.getItem('identifier')?.slice(1) : `${localStorage.getItem('identifier')}`,
            user_type: "platform_customer",
            purpose: typeOfOtp === "mobile" ? "change_mobile_verification" : "change_email_verification"
        }).then(() => {
            setTimeLeft(60);
            setShowResend(false);
            dispatch(showToast(t('otpPopup.toast.otpSent'), "success"))
        }).catch((error) => {
            setTimeLeft(error?.response?.data?.data?.remaining_seconds || 60);
            setShowResend(false);
            dispatch(showToast(error.response.data.message, "error"))
        })
    }

    const handleChange = (index: number, value: string) => {
        if (!/^[0-9]?$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        if (value && index < 3) {
            const nextInput = document.getElementById(`otp-${index + 1}`);
            if (nextInput) nextInput.focus();
        }
    };


    const handleClickOutside = useCallback(
        (event: MouseEvent) => {
            if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
                dispatch(setOtpPopup(false));
            }
        },
        [dispatch]
    );
    useEffect(() => {
        setTimeLeft(60)
        setShowResend(false);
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
        <div className="fixed inset-0 flex items-center  max-w-screen  my-container justify-center bg-black/30 backdrop-blur-sm z-[100000000000]">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className={`relative z-[4]  lg:backdrop-blur-[50px] overflow-y-auto  h-screen w-[90%] lg:w-screen my-container overflow-hidden xl:ps-[20px] 3xl:ps-[62px] pe-0 xl:pe-[20px] 3xl:pe-[69px]
                           bg-transparent   py-10 flex flex-col justify-center items-center`}
            >
                <div ref={popupRef} className="max-w-full  md:max-w-[600px] 2md:max-w-[700px] lg:max-w-[856px] min-w-full md:min-w-[600px] 2md:min-w-[700px] lg:min-w-[850px] flex flex-col-reverse md:flex-row bg-[#FFFFFF] rounded-[20px] relative overflow-hidden mb-0 z-[3]">
                    <div className="col-span-4 shrink-0 w-full md:w-[60%] lg:w-[475px] relative flex flex-col ps-5 lg:ps-[31px] pt-[39px] pb-[27px] pe-5 lg:pe-11">
                        <img src="/images/backgrounds/bgPopUp.png" alt="Background " className={`absolute top-0 left-0 w-full h-full ${i18n.language === 'en' && 'rotate-y-180'}`} />
                        <span className="relative z-2 font-bold text-[16px] text-black">{t(`otpPopup.verification.title`)}</span>
                        <span className="relative z-2  text-[14px] text-center text-[#777777] mt-3">{t(`otpPopup.verification.description`)}</span>
                        <img src="/images/backgrounds/otpChange.png" alt="Otp Change" className="w-[105px] h-[76px] mt-4 mx-auto relative z-2 " />
                        <span className="text-[14px] relative z-2  text-black mt-6">{t(`otpPopup.verification.codeSentTo`)}<span className="text-[#D89CB6]">{changedIdentifier}</span></span>
                        <div className="mt-4 pt-6 border-t relative z-2  border-dashed border-[#C7C7C7] flex flex-col w-full">
                            <div dir='ltr' className="flex  z-[2] relative justify-center w-full gap-[16.5px]">
                                {otp.map((digit, index) => (
                                    <input
                                        title={digit}
                                        key={index}
                                        id={`otp-${index}`}
                                        type="text"
                                        maxLength={1}
                                        value={digit}
                                        onChange={(e) => handleChange(index, e.target.value)}
                                        className="h-[44px] max-w-[44px] text-center text-lg rounded-[12px] font-bold bg-main-color/20 "
                                    />
                                ))}
                            </div>
                        </div>
                        <div className="mt-[20px] relative z-2 ">
                            {showResend ? (
                                <button
                                    onClick={handleResend}
                                    className="text-center text-[10px] font-bold text-[#D89CB6]"
                                >
                                    {t('verification.resendButton')}
                                </button>
                            ) : (
                                <span className="text-center text-[10px] text-[#000000]/60">
                                    {t('verification.didntReceiveCode')}
                                    <span className="text-[10px] font-bold text-[#BFA36F] ms-1">
                                        {`${String(Math.floor(timeLeft / 60)).padStart(2, '0')}:${String(timeLeft % 60).padStart(2, '0')}`}
                                    </span>
                                </span>
                            )}
                        </div>
                        <div className="flex flex-col items-center justify-end w-full relative z-2 ">
                            <button type="button" onClick={handleSubmit} className="w-full flex items-center justify-center h-14 relative bg-gradient-to-br mt-4 from-second-color to-third-color rounded-2xl shadow-[0px_6px_20px_0px_rgba(255,107,53,0.35)]  overflow-hidden">
                                {loading && <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
                                {!loading && <div className="text-center justify-center text-white text-lg font-bold "> {t(`save_changes`)}</div>}
                            </button>
                        </div>
                    </div>

                    {/* Text Side */}
                    <div className="w-[40%] py-4 lg:w-[381px] shrink-0 relative hidden md:flex flex-col overflow-hidden items-center justify-center bg-gradient-to-br from-second-color to-[#F7931E] ">
                        <div className={`w-[802px] h-[1203px] bg-main-color absolute circleSettingProfile -top-46 -end-112 z-10 ${i18n.language === 'ar' ? 'rotate-[-20deg]' : 'rotate-[20deg]'}`} />
                        <div className={`w-[802px] h-[1203px] bg-[#fff]/10 absolute circleSettingProfile2 -top-42 -end-84 z-5 ${i18n.language === 'ar' ? 'rotate-[-30deg]' : 'rotate-[30deg]'} `} />
                        <div className="flex flex-col max-w-[346px] items-center justify-center py-[50px] px-[34px] bg-white/15 border-[1px] border-white/20 rounded-[20px] backdrop-blur-[4px] z-[10]">
                            <img src="/images/backgrounds/otpChange.png" alt="Email Icon" className="w-[176px] h-[116px]" />
                        </div>
                    </div>
                    {/* Close Button */}
                    <button type="button" title="Close" onClick={() => dispatch(setOtpPopup(false))} className="absolute bg-black/10 rounded-full top-[25px] end-[15px] z-[20]">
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
