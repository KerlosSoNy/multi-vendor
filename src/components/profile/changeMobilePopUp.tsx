import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import NormalInput from "../common/normalInput/normalInput";
import { HttpMethod } from "../../utils/hooks/useMultiApi";
import { updateEmailValidation } from "../../pages/settings/validation/validationOfChangeEmail";
import { useTranslation } from "react-i18next";
import InputPhoneِAddress from "../common/inputPhoneTwo/inputPhoneAddress";
import parsePhoneNumberFromString from "libphonenumber-js";
import { useApi } from "../../utils/hooks/useApi";
import { setOtpPopup } from "../../utils/redux/slices/otpPopupSlice";
import type { AppDispatch } from "../../utils/redux/store";
import { useDispatch } from "react-redux";
import { setTypeOfOtp } from "../../utils/redux/slices/typeOfOtp";

export default function ChangeMobilePopup({ isOpen, handleClose, inComingData }: { isOpen: boolean, handleClose: () => void, inComingData: any }) {
    const { t, i18n } = useTranslation('', { keyPrefix: 'changeMobile' })
    const popupRef = useRef<HTMLDivElement>(null);
    const dispatch = useDispatch<AppDispatch>();
    const [data, setData] = useState<{
        target: string,
        password: string
    }>({
        target: "",
        password: ""
    })
    const [oldData, setOldData] = useState<{
        gender: string,
        full_name: string
        birth_date: string
        mobile: string
        email?: string,
        country_id?: number,
        country: {
            name: string
            id: number
            code: string
            "mobile_code": string
        }
    }>({
        gender: "",
        full_name: "",
        mobile: "",
        email: "",
        birth_date: "",
        country: {
            name: "",
            id: 0,
            code: "",
            "mobile_code": ""
        }
    })

    useEffect(() => {
        setOldData(inComingData)
    }, [isOpen, inComingData])

    const { fetchData, errors, loading, setErrors } = useApi({
        endPoint: "settings/change-mobile",
        method: HttpMethod.PUT,
        payload: data,
        validation: updateEmailValidation,
    })


    const handleChangeNumber = (e: any) => {
        const phoneNumberObj = parsePhoneNumberFromString(e);
        if (data?.target.length > 4) {
            setErrors((prevErrors) => ({
                ...prevErrors,
                target: phoneNumberObj?.isValid() ? '' : 'Please enter a valid phone number',
            }));
        }
        setData((prevData: any) => ({
            ...prevData,
            target: phoneNumberObj?.number.slice(1) ?? '',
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


    const handleSubmite = async () => {
        const res = await fetchData();
        if (res && res.status === 200) {
            // @ts-expect-error type Missing
            localStorage.setItem('identifier', oldData?.mobile?.data || oldData?.mobile)
            // @ts-expect-error type Missing
            dispatch(setTypeOfOtp('mobile'))
            setData({ target: "", password: "" })
            dispatch(setOtpPopup(true))
            handleClose();
        }
    }
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center  max-w-screen h-screen my-container justify-center bg-black/40 backdrop-blur-[24px] z-[100000000000]">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className={`relative z-[4]  w-[95%]  lg:w-screen my-container xl:ps-[20px]  3xl:ps-[62px] pe-0 xl:pe-[20px] 3xl:pe-[69px]
            py-10 flex flex-col justify-center items-center `}
            >
                <div
                    ref={popupRef}
                    className="max-w-full h-auto max-h-[90vh]  overflow-y-auto md:overflow-y-hidden overflow-x-hidden md:max-w-[100%] lg:max-w-[956px] min-w-full md:min-w-[100%] lg:min-w-[950px] flex flex-col md:flex-row bg-[#FFFFFF] rounded-[20px] relative mb-0 z-[3] scrollbar-thin scrollbar-thumb-gray-300"
                >
                    <div className="col-span-4 shrink-0  w-full md:w-[60%] lg:w-[575px] relative flex flex-col ps-4 md:ps-[31px] pt-[39px] pb-[27px] pe-4 md:pe-10 lg:pe-[84px]">
                        <img src="/images/backgrounds/bgPopUp.png" alt="Background " className={`absolute top-0 left-0 w-full h-full ${i18n.language === 'en' && 'rotate-y-180'}`} />

                        <span className="font-bold text-[18px] text-main-color  relative z-[3]">{t(`change_mobile_title`)}</span>
                        <span className="font-[400] text-[18px] text-[#777777] mt-2 max-w-[440px] relative z-[3]">
                            {t(`change_mobile_description`)}
                        </span>

                        <div className="flex flex-row gap-3 py-[15px] px-[18px] mb-[21px] bg-gradient-to-br from-[#17A2B8] to-[#20C997] rounded-[14px] z-[3] mt-[32px]">
                            <div className="rounded-xl shadow-[0px_3.018181800842285px_9.054546356201172px_0px_rgba(0,0,0,0.10)] backdrop-blur-sm flex items-center justify-center w-[48px] h-[48px] bg-white/[15%]">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path opacity="0.4" d="M11.791 14.21L8.52098 17.48C8.16098 17.16 7.81098 16.83 7.47098 16.49C6.44098 15.45 5.51098 14.36 4.68098 13.22C3.86098 12.08 3.20098 10.94 2.72098 9.81C2.24098 8.67 2.00098 7.58 2.00098 6.54C2.00098 5.86 2.12098 5.21 2.36098 4.61C2.60098 4 2.98098 3.44 3.51098 2.94C4.15098 2.31 4.85098 2 5.59098 2C5.87098 2 6.15098 2.06 6.40098 2.18C6.66098 2.3 6.89098 2.48 7.07098 2.74L9.39098 6.01C9.57098 6.26 9.70098 6.49 9.79098 6.71C9.88098 6.92 9.93098 7.13 9.93098 7.32C9.93098 7.56 9.86098 7.8 9.72098 8.03C9.59098 8.26 9.40098 8.5 9.16098 8.74L8.40098 9.53C8.29098 9.64 8.24098 9.77 8.24098 9.93C8.24098 10.01 8.25098 10.08 8.27098 10.16C8.30098 10.24 8.33098 10.3 8.35098 10.36C8.53098 10.69 8.84098 11.12 9.28098 11.64C9.73098 12.16 10.211 12.69 10.731 13.22C11.091 13.57 11.441 13.91 11.791 14.21Z" fill="white" />
                                    <path d="M21.971 18.33C21.971 18.61 21.921 18.9 21.821 19.18C21.791 19.26 21.761 19.34 21.721 19.42C21.551 19.78 21.331 20.12 21.041 20.44C20.551 20.98 20.011 21.37 19.401 21.62C19.391 21.62 19.381 21.63 19.371 21.63C18.781 21.87 18.141 22 17.451 22C16.431 22 15.341 21.76 14.191 21.27C13.041 20.78 11.891 20.12 10.751 19.29C10.361 19 9.97095 18.71 9.60095 18.4L12.871 15.13C13.151 15.34 13.401 15.5 13.611 15.61C13.661 15.63 13.721 15.66 13.791 15.69C13.871 15.72 13.951 15.73 14.041 15.73C14.211 15.73 14.341 15.67 14.451 15.56L15.211 14.81C15.461 14.56 15.701 14.37 15.931 14.25C16.161 14.11 16.391 14.04 16.641 14.04C16.831 14.04 17.031 14.08 17.251 14.17C17.471 14.26 17.701 14.39 17.951 14.56L21.261 16.91C21.521 17.09 21.701 17.3 21.811 17.55C21.911 17.8 21.971 18.05 21.971 18.33Z" fill="white" />
                                </svg>
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <span className="text-[13px] font-bold text-white">{t(`current_phone_label`)} </span>
                                {/* @ts-expect-error type missing */}
                                <span className="text-[17px] font-bold text-white" dir="ltr">{oldData?.mobile?.data || oldData?.mobile || ""}</span>
                            </div>
                        </div>
                        <InputPhoneِAddress onChange={handleChangeNumber} value={data?.target || ""} error={errors?.target} name="phone" isSmall label={t(`new_mobile_number`)} placeholder={t(`enter_phone_number`)} />
                        <span className="font-bold text-[18px] text-main-color  relative z-[3] mt-[26px]">{t(`security_notice_title`)}</span>
                        <span className="font-[400] text-[18px] text-[#777777] mt-2 mb-[34px] max-w-[440px] relative z-[3]">{t(`security_notice_description`)}</span>
                        <div className="flex flex-col bg-white relative z-[3] py-[27px] ps-2 md:ps-[26px] pe-2 md:pe-[46px] rounded-[16px] border-[1px] border-[#F0F2F5]">
                            <NormalInput setData={setData} error={errors?.password} name="password" isSmall label={t(`current_password_label`)} placeholder={t(`enter_password_placeholder`)} type="password" see />
                            <span className="absolute text-[11px] font-bold text-white h-[23px] flex items-center justify-center px-[14px] rounded-full bg-[#17A2B8] -top-2.5 start-6 shadow-[0px_2px_8px_0px_rgba(23,162,184,0.30)]">{t(`secure_label`)}</span>
                        </div>
                        <button type="button" onClick={handleSubmite} className="w-full flex items-center justify-center h-14 relative bg-gradient-to-br mt-4 from-second-color to-third-color rounded-2xl shadow-[0px_6px_20px_0px_rgba(255,107,53,0.35)]  overflow-hidden">
                            {loading && <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
                            {!loading && <div className="text-center justify-center text-white text-lg font-bold ">{t(`save_changes_button`)}</div>}
                        </button>
                    </div>

                    {/* Text Side */}
                    <div className="w-full 2md:w-[381px] px-4 relative hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-second-color to-[#F7931E] ">
                        <div className={`w-[802px] h-[1203px] bg-main-color absolute circleSettingProfile -top-46 -end-112 z-10 ${i18n.language === 'ar' ? 'rotate-[-20deg]' : 'rotate-[20deg]'}`} />
                        <div className={`w-[802px] h-[1203px] bg-[#fff]/10 absolute circleSettingProfile2 -top-42 -end-84 z-5 ${i18n.language === 'ar' ? 'rotate-[-30deg]' : 'rotate-[30deg]'} `} />
                        <div className="flex flex-col max-w-[346px] items-center justify-center py-[50px] px-[34px] bg-white/15 border-[1px] border-white/20 rounded-[20px] backdrop-blur-[4px] z-[10]">
                            <img src="/images/backgrounds/mobileHeadSet.png" alt="Email Icon" className="w-[141px] h-[141px]" />
                            <span className="mt-[14px] text-[20px] font-bold text-white text-center">{t(`update_mobile_title`)}</span>
                            <span className="font-[400] text-[14px] text-white text-center">{t(`update_mobile_description`)}</span>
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
