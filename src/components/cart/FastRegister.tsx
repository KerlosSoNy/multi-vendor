import parsePhoneNumberFromString from 'libphonenumber-js';
import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from "framer-motion";
import { useTranslation } from 'react-i18next';
import { HttpMethod, useApi } from '../../utils/hooks/useApi';
import * as yup from "yup";
import InputPhoneِAddress from '../common/inputPhoneTwo/inputPhoneAddress';
import { showToast } from '../../utils/redux/slices/toast';
import axiosInstance from '../../utils/axios/axsionInstance';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../utils/redux/store';
import { storeEncryptedToken } from '../../utils/functions/bufferedEncryptedToken';
import { setToken } from '../../utils/redux/slices/tokenSlice';
import { setUser } from '../../utils/redux/slices/userSlice';

export default function FastRegister({ isOpen, handleClose }: { isOpen: boolean, handleClose: () => void }) {
    const { t, i18n } = useTranslation()
    const [data, setData] = useState<any>({})
    const [otp, setOtp] = useState<string[]>(['', '', '', '']);
    const popupRef = useRef<HTMLDivElement>(null);
    const [timeLeft, setTimeLeft] = useState(60);
    const [showResend, setShowResend] = useState(false);
    const [showOtp, setShowOtp] = useState(false);
    const [isDiabled, setIsDiabled] = useState(false);
    const [bottonDisabled, setBottonDisabled] = useState(false);
    const dispatch = useDispatch<AppDispatch>();

    const mobileValidation = yup.object().shape({
        mobile: yup.string().test("email", `validation.invild_email_or_phone`, (value) => {
            if (!value) return false;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phoneNumberObj = parsePhoneNumberFromString(`+${value}`);
            return emailRegex.test(value) || (phoneNumberObj?.isValid());
        })
            .required(`validation.required`),
    })

    const { fetchData, errors, loading, setErrors } = useApi({
        endPoint: "auth/fast-register",
        method: HttpMethod.POST,
        skipAuth: true,
        payload: data,
        validation: mobileValidation,
    })

    const handleChangeNumber = (e: any) => {
        const phoneNumberObj = parsePhoneNumberFromString(e);
        if (data?.mobile?.length > 4) {
            setErrors((prevErrors: any) => ({
                ...prevErrors,
                mobile: phoneNumberObj?.isValid() ? '' : 'Please enter a valid phone number',
            }));
        }
        setData((prevData: any) => ({
            ...prevData,
            mobile: phoneNumberObj?.number.slice(1) ?? '',
        }));
    };

    const handleClickOutside = useCallback(
        (event: MouseEvent) => {
            if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
                handleClose()
            }
        },
        [handleClose]
    );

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

    useEffect(() => {
        setTimeLeft(60)
        setShowResend(false);
        setShowOtp(false);
        setBottonDisabled(false)
        setIsDiabled(false)
        setData({})
        setOtp(['', '', '', '']);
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

    const handleResend = () => {
        axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/otp/resend`, {
            identifier: data?.mobile,
            user_type: "platform_customer",
            purpose: "phone_verification"
        }).then(() => {
            setTimeLeft(60);
            setShowResend(false);
            dispatch(showToast(t(`otp_hase_been_sent`), "success"))
        }).catch((error) => {
            setTimeLeft(error?.response?.data?.data?.remaining_seconds || 60);
            setShowResend(false);
            dispatch(showToast(error.response.data.message, "error"))
        })
    }

    const handleSubmite = async () => {
        const res = await fetchData();
        if (res && (res.status === 201 || res.status === 401)) {
            setShowOtp(true)
            setIsDiabled(true)
            setTimeLeft(60);
            setShowResend(false);
        }
    }

    const handleFetchData = async () => {
        setBottonDisabled(true)
        if (otp.join('').length < 4) {
            dispatch(showToast(t('please_enter_valid_otp'), "error"))
            return
        } else {
            axiosInstance.post(`/${import.meta.env.VITE_API_APP_TYPE}/${import.meta.env.VITE_API_VERSION}/otp/verify-phone`, {
                identifier: data?.mobile,
                otp: +(otp.join(''))
            }).then(async (response) => {
                dispatch(showToast(response.data.message, "success"))
                dispatch(setUser(response?.data?.data))
                localStorage.setItem('user', JSON.stringify({
                    full_name: response?.data?.data.full_name,
                }))
                if (response?.data.data.token) {
                    await storeEncryptedToken(response?.data.data.token);
                    dispatch(setToken(response?.data.data.token))
                }
                handleClose()
            }).catch((err) => {
                const errorMessage = err?.response?.data?.message || "An error occurred";
                const backEndValidationError = err?.response?.data?.errors || err?.response?.data?.message || {};
                dispatch(showToast(errorMessage || backEndValidationError, "error"))
            })
        }
        setBottonDisabled(false)
    }

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center max-w-screen h-screen my-container justify-center bg-black/40 backdrop-blur-[24px] z-[10000000000000]">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className={`relative z-[4] w-[95%] lg:w-screen my-container xl:ps-[20px] 3xl:ps-[62px] pe-0 xl:pe-[20px] 3xl:pe-[69px]
                py-10 flex flex-col justify-center items-center`}
            >
                <div
                    ref={popupRef}
                    className="max-w-full h-auto max-h-[90vh] overflow-y-auto md:overflow-y-hidden overflow-x-hidden md:max-w-[100%] lg:max-w-[956px] min-w-full md:min-w-[100%] lg:min-w-[950px] flex flex-col md:flex-row bg-[#FFFFFF] rounded-[20px] relative mb-0 z-[3] scrollbar-thin scrollbar-thumb-gray-300"
                >
                    <div className="col-span-4 shrink-0 w-full md:w-[60%] lg:w-[575px] relative flex flex-col ps-4 md:ps-[31px] pt-[39px] pb-[27px] pe-4 md:pe-10 lg:pe-[84px]">
                        <img src="/images/backgrounds/bgPopUp.png" alt="Background" className={`absolute top-0 left-0 w-full h-full ${i18n.language === 'en' && 'rotate-y-180'}`} />

                        {/* ✅ Title */}
                        <span className="font-bold text-[18px] text-main-color relative z-[3]">
                            {t('fast_register.title')}
                        </span>

                        {/* ✅ Subtitle */}
                        <span className="font-[400] text-[18px] text-[#777777] mt-2 max-w-[440px] relative z-[3] mb-5">
                            {t('fast_register.subtitle')}
                        </span>

                        <InputPhoneِAddress
                            disabled={isDiabled}
                            onChange={handleChangeNumber}
                            value={data?.mobile || ""}
                            error={errors?.mobile}
                            name="phone"
                            isSmall
                            label={t('fast_register.phone_label')}
                            placeholder={t(`enter_phone_number`)}
                        />

                        {showOtp &&
                            <div className='flex flex-col relative z-2 border-t border-dashed border-[#C7C7C7] pt-4 mt-4'>

                                {/* ✅ OTP Section Title */}
                                <span className="relative z-2 font-bold text-[16px] text-black">
                                    {t('fast_register.otp_section_title')}
                                </span>

                                {/* ✅ OTP Section Subtitle */}
                                <span className="relative z-2 text-[14px] text-center text-[#777777] mt-3">
                                    {t('fast_register.otp_section_subtitle')}
                                </span>

                                <div className="mt-8 relative z-2 flex flex-col w-full">
                                    <div dir='ltr' className="flex z-[2] relative justify-center w-full gap-[16.5px]">
                                        {otp.map((digit, index) => (
                                            <input
                                                title={digit}
                                                key={index}
                                                id={`otp-${index}`}
                                                type="text"
                                                maxLength={1}
                                                value={digit}
                                                onChange={(e) => handleChange(index, e.target.value)}
                                                className="h-[44px] max-w-[44px] text-center text-lg rounded-[12px] font-bold bg-main-color/20"
                                            />
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-[20px] relative z-2 mx-auto">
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
                            </div>
                        }

                        <button
                            type="button"
                            onClick={() => {
                                if (showOtp) {
                                    handleFetchData()
                                } else {
                                    handleSubmite()
                                }
                            }}
                            disabled={bottonDisabled}
                            className="w-full flex items-center justify-center h-14 mt-14 relative bg-gradient-to-br from-second-color to-third-color rounded-2xl shadow-[0px_6px_20px_0px_rgba(255,107,53,0.35)] overflow-hidden"
                        >
                            {loading && <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
                            {/* ✅ Register Button */}
                            {!loading && <div className="text-center justify-center text-white text-lg font-bold">{t('fast_register.register_button')}</div>}
                        </button>
                    </div>

                    <div className="w-full 2md:w-[381px] px-4 relative hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-second-color to-[#F7931E]">
                        <div className={`w-[802px] h-[1203px] bg-main-color absolute circleSettingProfile -top-46 -end-112 z-10 ${i18n.language === 'ar' ? 'rotate-[-20deg]' : 'rotate-[20deg]'}`} />
                        <div className={`w-[802px] h-[1203px] bg-[#fff]/10 absolute circleSettingProfile2 -top-42 -end-84 z-5 ${i18n.language === 'ar' ? 'rotate-[-30deg]' : 'rotate-[30deg]'}`} />
                        <div className="flex flex-col max-w-[346px] items-center justify-center py-[50px] px-[34px] bg-white/15 border-[1px] border-white/20 rounded-[20px] backdrop-blur-[4px] z-[10]">
                            <img src="/images/backgrounds/mobileHeadSet.png" alt="Email Icon" className="w-[100px] h-[100px]" />

                            {/* ✅ Sidebar Title */}
                            <span className="mt-[14px] text-[20px] font-bold text-white text-center">
                                {t('fast_register.sidebar_title')}
                            </span>

                            {/* ✅ Sidebar Subtitle */}
                            <span className="font-[400] text-[14px] text-white text-center">
                                {t('fast_register.sidebar_subtitle')}
                            </span>
                        </div>
                    </div>

                    {/* Close Button */}
                    <button type="button" title="Close" onClick={handleClose} className="absolute top-[25px] end-[15px] z-[20]">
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