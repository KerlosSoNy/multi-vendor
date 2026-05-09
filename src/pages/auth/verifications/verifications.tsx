import { useNavigate } from "react-router"
import MainLayout from "../../../layouts/mainLayout"
import { useVerification } from "./hooks/useVerification";
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import axiosInstance from "../../../utils/axios/axsionInstance";
import { showToast } from "../../../utils/redux/slices/toast";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../utils/redux/store";
import { decryptText } from "../../../utils/functions/encryptData";
import Cookies from "js-cookie";
import NewAuthLogin from "../../../layouts/AuthLogin";
export default function Verifications() {
    const { t } = useTranslation();
    const dispatch = useDispatch<AppDispatch>()
    const { handleChange, otp, loading, handleFetchData } = useVerification();
    const [timeLeft, setTimeLeft] = useState(60);
    const [showResend, setShowResend] = useState(false);
    const navigate = useNavigate()
    const getOtp = Cookies.get('step');
    const [isValid, setIsValid] = useState(true);
    const [position, setPosition] = useState('/verifications');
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
            purpose: location.hash.slice(1) !== `${import.meta.env.VITE_HASH_MOBILE_VERIFY}` ? "password_reset" : "phone_verification"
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

    const handleback = () => {
        Cookies.remove('step');
        navigate(-1)
    }

    const handleDecrypt = async () => {
        try {
            const decrypted = await decryptText(getOtp || '');
            if (decrypted === `${import.meta.env.VITE_HASH_MOBILE_VERIFY}`) {
                setIsValid(true)
                return decrypted === `${import.meta.env.VITE_HASH_MOBILE_VERIFY}`;
            } else {
                setPosition(decrypted === `${import.meta.env.VITE_HASH_RESET_PASSWORD}` ? '/reset-password' : '/forgot-password');
                setIsValid(decrypted === `${import.meta.env.VITE_HASH_AUTH_OTP}`);
                return decrypted === `${import.meta.env.VITE_HASH_AUTH_OTP}`;
            }

        } catch (error) {
            return error;
        }
    };

    useEffect(() => {
        const decryptAndNavigate = async () => {
            if (getOtp) {
                const result = await handleDecrypt();
                if (!result) {
                    navigate(position);
                }
            } else {
                navigate("/login");
            }
        };

        decryptAndNavigate();
    }, [isValid]);

    return (
        <MainLayout>
            <NewAuthLogin
                image="/images/new/lockInCart.png"
                title={t("otp.title")}
                subTitle={t("otp.subTitle")}
            >
                <div className="flex flex-col px-5 lg:px-[34px] pt-[20px] lg:pt-[32px] pb-5 lg:pb-[47px]">
                    <span className="text-[18px] lg:text-[22px] font-bold text-black">
                        {t("otp.verify_identity")}
                    </span>
                    <span className="text-[12px] lg:text-[14px] text-black leading-5 lg:leading-[26px] mt-2.5">
                        {t("otp.code_sent_message")}
                    </span>
                    <div className="border-t mt-[14px] border-dashed border-[#222222]/30 w-full flex flex-col pt-5">
                        <span className="text-center text-[14px] text-[#000000]">{t(`otp.verificationSent`)} <span className="text-[#FF743C]">{localStorage?.getItem("identifier") || "Kerlos@gmail.com"}</span></span>
                        <svg className="mt-[14px] mx-auto" width="97" height="76" viewBox="0 0 97 76" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M96.2837 22.4589L96.7046 68.4933C96.7128 70.237 96.0313 71.9131 94.8086 73.1563C93.586 74.3995 91.9215 75.1089 90.1779 75.1298L7.0696 75.874C5.32442 75.887 3.64513 75.2083 2.39912 73.9863C1.15312 72.7643 0.441847 71.0985 0.420927 69.3534L4.64759e-05 23.3251C-0.0064874 21.5837 0.676144 19.9104 1.89893 18.6704C3.12172 17.4305 4.78536 16.7246 6.52672 16.7069L89.6351 15.9445C91.3787 15.933 93.0562 16.6115 94.3017 17.8318C95.5471 19.0521 96.2596 20.7154 96.2837 22.4589Z" fill="#FFF5BD" />
                            <path opacity="0.28" d="M96.4179 37.11L96.7045 68.4929C96.7127 70.2365 96.0312 71.9127 94.8086 73.1559C93.5859 74.3991 91.9214 75.1084 90.1779 75.1294L7.06953 75.8735C5.32436 75.8866 3.64506 75.2078 2.39905 73.9858C1.15305 72.7638 0.441779 71.098 0.420859 69.3529L0.164673 34.9385L50.5603 60.7768L96.4179 37.11Z" fill="#F2AF5C" />
                            <path opacity="0.22" d="M0.134277 34.9385L31.9381 51.2918L0.420964 70.5912L0.134277 34.9385Z" fill="#ED7E3D" />
                            <path opacity="0.22" d="M96.1496 37.3784L66.1757 53.1217L96.4667 69.3713L96.1496 37.3784Z" fill="#ED7E3D" />
                            <path d="M50.5067 37.0129C60.7276 37.0129 69.0132 28.7273 69.0132 18.5065C69.0132 8.28563 60.7276 0 50.5067 0C40.2859 0 32.0002 8.28563 32.0002 18.5065C32.0002 28.7273 40.2859 37.0129 50.5067 37.0129Z" fill="#F97658" />
                            <path d="M49.3551 13.5288L47.2414 14.636V11.7775L50.9454 9.7142H52.3645V23H49.3551V13.5288Z" fill="white" />
                        </svg>
                        <div dir='ltr' className="flex relative justify-center w-full gap-[16.5px] mt-5">
                            {otp.map((digit, index) => (
                                <input
                                    title={digit}
                                    key={index}
                                    id={`otp-${index}`}
                                    type="text"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleChange(index, e.target.value)}
                                    className="h-11 w-11 text-center text-lg rounded-[6px] font-bold bg-black/10  focus:outline-none focus:border-main-color"
                                />
                            ))}
                        </div>
                        {showResend ? (
                            <button
                                onClick={handleResend}
                                className="text-center text-[10px] font-bold text-main-color mt-5"
                            >
                                {t(`otp.resendCode`)}
                            </button>
                        ) : (
                            <span className="text-center text-[10px] text-[#000000]/60 mt-5">
                                {t(`otp.notReceivedCode`)}
                                <span className="text-[14px] font-bold text-main-color ms-1">
                                    {`${String(Math.floor(timeLeft / 60)).padStart(2, '0')}:${String(timeLeft % 60).padStart(2, '0')}`}
                                </span>
                            </span>
                        )}
                        <button
                            title="Login"
                            type="button"
                            disabled={loading}
                            onClick={handleFetchData}
                            className="bg-[#FF743C] rounded-[6px] h-9 flex items-center justify-center text-white font-medium text-[14px] mt-[14px]">
                            {loading && <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
                            {!loading && t(`otp.verifyButton`)}
                        </button>
                        <button type="button" onClick={handleback} className="text-[14px] text-[#027FBF] mt-[14px] text-center">{t(`otp.changeEmailLink`)}</button>
                    </div>
                </div>
            </NewAuthLogin>
        </MainLayout>
    )
}
