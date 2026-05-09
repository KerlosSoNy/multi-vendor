
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import NormalInput from "../common/normalInput/normalInput";
import { HttpMethod } from "../../utils/hooks/useMultiApi";
import { updateEmailValidation } from "../../pages/settings/validation/validationOfChangeEmail";
import { useTranslation } from "react-i18next";
import { useApi } from "../../utils/hooks/useApi";
import { setTypeOfOtp } from "../../utils/redux/slices/typeOfOtp";
import { setOtpPopup } from "../../utils/redux/slices/otpPopupSlice";
import { useDispatch } from "react-redux";
import { type AppDispatch } from "../../utils/redux/store";

export default function ChangeEmailPopup({ isOpen, handleClose, inComingData }: { isOpen: boolean, handleClose: () => void, inComingData: any }) {
    const { t, i18n } = useTranslation('', { keyPrefix: 'changeEmail' })
    const dispatch = useDispatch<AppDispatch>();
    const popupRef = useRef<HTMLDivElement>(null);
    const [data, setData] = useState<{
        target: string,
        password: string
    }>({
        target: '',
        password: ''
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
    const handleClickOutside = useCallback(
        (event: MouseEvent) => {
            if (popupRef.current && !popupRef.current.contains(event.target as Node)) {
                handleClose()
            }
        },
        [handleClose]
    );


    const { fetchData, errors, loading } = useApi({
        endPoint: "settings/change-email",
        method: HttpMethod.PUT,
        payload: data,
        validation: updateEmailValidation,
        isModule: true,
        isOpen: isOpen
    })

    const handleSubmite = async () => {
        const res = await fetchData();
        if (res && res.status === 200) {
            handleClose();
            // @ts-expect-error type Missing
            localStorage.setItem('identifier', oldData?.email?.data || oldData?.email)
            // @ts-expect-error type Missing
            dispatch(setTypeOfOtp("email"))
            dispatch(setOtpPopup(true))
        }
    }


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
        <div className="fixed inset-0 flex items-center  max-w-screen h-screen my-container justify-center bg-black/40 backdrop-blur-[24px] z-[1000000000000]">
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
                    <div className="col-span-4 shrink-0 w-full md:w-[60%] lg:w-[575px] relative flex flex-col ps-4 md:ps-[31px] pt-[39px] pb-[27px] pe-4 md:pe-10 lg:pe-[84px]">
                        <img src="/images/backgrounds/bgPopUp.png" alt="Background " className={`absolute top-0 left-0 w-full h-full ${i18n.language === 'en' && 'rotate-y-180'}`} />

                        <span className="font-bold text-[18px] text-main-color  relative z-[3]">{t(`update_email_safely`)}</span>
                        <span className="font-[400] text-[18px] text-[#777777] mt-2 max-w-[440px] relative z-[3]">
                            {t(`instruction_1`)}
                        </span>

                        <div className="flex flex-row gap-3 py-[15px] px-[18px] mb-[21px] bg-gradient-to-br from-[#17A2B8] to-[#20C997] rounded-[14px] z-[3] mt-[32px]">
                            <div className="rounded-xl shadow-[0px_3.018181800842285px_9.054546356201172px_0px_rgba(0,0,0,0.10)] backdrop-blur-sm flex items-center justify-center w-[48px] h-[48px] bg-white/[15%]">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path opacity="0.4" d="M17 20.5H7C4 20.5 2 19 2 15.5V8.5C2 5 4 3.5 7 3.5H17C20 3.5 22 5 22 8.5V15.5C22 19 20 20.5 17 20.5Z" fill="white" />
                                    <path d="M12 12.87C11.16 12.87 10.31 12.61 9.66003 12.08L6.53002 9.57997C6.21002 9.31997 6.15003 8.84997 6.41003 8.52997C6.67003 8.20997 7.14003 8.14997 7.46003 8.40997L10.59 10.91C11.35 11.52 12.64 11.52 13.4 10.91L16.53 8.40997C16.85 8.14997 17.33 8.19997 17.58 8.52997C17.84 8.84997 17.79 9.32997 17.46 9.57997L14.33 12.08C13.69 12.61 12.84 12.87 12 12.87Z" fill="white" />
                                </svg>
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <span className="text-[13px] font-bold text-white">{t(`current_email`)} </span>
                                {/* @ts-expect-error type missing */}
                                <span className="text-[17px] font-bold text-white">{oldData?.email?.data || oldData?.email || ""}</span>
                            </div>
                        </div>
                        <NormalInput setData={setData} name="target" error={errors?.target} isSmall label={t(`new_email`)} icon={<img src="/images/icons/sms.png" alt="Email Icon" />} placeholder={t(`new_email`)} type="email" />
                        <span className="font-bold text-[18px] text-main-color  relative z-[3] mt-[26px]">{t(`security_priority`)}</span>
                        <span className="font-[400] text-[18px] text-[#777777] mt-2 mb-[34px] max-w-[440px] relative z-[3]">{t(`instruction_2`)}</span>
                        <div className="flex flex-col bg-white relative z-[3] py-[27px] ps-2 md:ps-[26px] pe-2 md:pe-[46px] rounded-[16px] border-[1px] border-[#F0F2F5]">
                            <NormalInput setData={setData} error={errors?.password} name="password" isSmall label={t(`current_password`)} placeholder={t(`enter_password`)} type="password" see />
                            <span className="absolute text-[11px] font-bold text-white h-[23px] flex items-center justify-center px-[14px] rounded-full bg-[#17A2B8] -top-2.5 start-6 shadow-[0px_2px_8px_0px_rgba(23,162,184,0.30)]">{t(`secure_label`)}</span>
                        </div>
                        <button type="button" onClick={handleSubmite} className="w-full flex items-center justify-center h-14 relative bg-gradient-to-br mt-4 from-second-color to-third-color rounded-2xl shadow-[0px_6px_20px_0px_rgba(255,107,53,0.35)]  overflow-hidden">
                            {loading && <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
                            {!loading && <div className="text-center justify-center text-white text-lg font-bold "> {t(`save_changes`)}</div>}
                        </button>
                    </div>

                    {/* Text Side */}
                    <div className="w-full 2md:w-[381px] px-4 relative hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-second-color to-[#F7931E] ">
                        <div className={`w-[802px] h-[1203px] bg-main-color absolute circleSettingProfile -top-46 -end-112 z-10 ${i18n.language === 'ar' ? 'rotate-[-20deg]' : 'rotate-[20deg]'}`} />
                        <div className={`w-[802px] h-[1203px] bg-[#fff]/10 absolute circleSettingProfile2 -top-42 -end-84 z-5 ${i18n.language === 'ar' ? 'rotate-[-30deg]' : 'rotate-[30deg]'} `} />
                        <div className="flex flex-col max-w-[346px] items-center justify-center py-[50px] px-[34px] bg-white/15 border-[1px] border-white/20 rounded-[20px] backdrop-blur-[4px] z-[10]">
                            <img src="/images/backgrounds/email.png" alt="Email Icon" className="w-[176px] h-[116px]" />
                            <span className="mt-[14px] text-[20px] font-bold text-white">{t(`change_email`)}</span>
                            <span className="font-[400] text-[14px] text-white text-center">{t(`convenience_security`)}</span>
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
