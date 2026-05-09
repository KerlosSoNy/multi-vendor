import { useEffect, useState } from 'react'
import MainLayout from '../layouts/mainLayout'
import AuthLayout from './authLayout'
import axiosInstance from '../utils/axios/axsionInstance';
import { useTranslation } from 'react-i18next';
import type { AppDispatch } from '../utils/redux/store';
import { useDispatch } from 'react-redux';
import { useVerification } from '../pages/auth/verifications/hooks/useVerification';
import { useNavigate } from 'react-router';
import Cookies from "js-cookie";
import { showToast } from '../utils/redux/slices/toast';
import { decryptText } from '../utils/functions/encryptData';

export default function OldOtp() {
    const { t, i18n } = useTranslation();
    const dispatch = useDispatch<AppDispatch>()
    const { handleChange, otp, loading, handleFetchData } = useVerification();
    const [timeLeft, setTimeLeft] = useState(30);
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
            setTimeLeft(30);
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
            <AuthLayout>
                <div className="min-h-[460px] lg:min-h-[605px] xl:min-h-[645px] w-[calc(100%-24px)] md:w-[calc(100%-48px)] lg:w-[calc(100%-96px)] !font-almarai max-w-[952px] xl:max-w-[1250px] 2xl:max-w-[1347px] 3xl:max-w-[1547px] 3xl:w-fit rounded-[10px]   md:rounded-[30px] border-[1px] border-main-color p-[6px] pt-[30px] md:pt-[40px] pb-[40px] md:p-[40px] xl:p-[50px] 3xl:p-20 3xl:gap-[180px] bg-white/80 flex flex-col gap-[14px] 2md:flex-row items-center justify-between 3xl:justify-center backdrop-blur-[5px] relative overflow-hidden">
                    <div className="w-full h-full absolute top-0 left-0 rounded-[30px] z-[1] bg-white/50">
                        {/* Second Background */}
                    </div>
                    <div className="flex flex-col 2md:max-w-[400px] xl:max-w-[511px] 2xl:max-w-[661px]  z-[2] xl:ms-[18px]">
                        <div className="text-center 2md:text-start 2md:max-w-[320px] lg:max-w-[400px] xl:max-w-[501px] 2xl:max-w-[543px]  relative">
                            {/* <div className="flex flex-col max-w-[661px] z-[2] ms-[18px]"> */}
                            {/* <div className="max-w-[526px] relative"> */}
                            <svg className={`absolute ${i18n.language === "en" ? "rotate-y-180 -top-4 xs:-top-5 xl:-top-15 start-9 xs:start-0 md:start-1 2md:-start-8 xl:-start-14" : "-top-4 xs:-top-5 md:-top-5 xl:-top-9 -start-1 xs:start-4 md:-start-7 xl:-start-14 "}  w-[25px] md:w-[43px] xl:w-[71px] 2xl:w-[86px] h-[30px] md:h-[50px] xl:h-[84px] 2xl:h-[99px]`} width="86" height="99" viewBox="0 0 86 99" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path className="fill-main-color" d="M53.6105 79.8344C52.4044 79.5474 51.1842 80.2129 50.7553 81.3764C50.2276 82.8078 51.0989 84.3783 52.5876 84.7098C56.0445 85.4795 61.9381 86.8942 66.1065 88.4388C70.3586 90.0145 75.2275 93.8486 77.9073 96.1402C79.0372 97.1064 80.7544 97.0127 81.7229 95.887C82.6707 94.7855 82.5322 93.1264 81.3835 92.234C78.3341 89.8652 72.5126 85.6051 68.1227 83.9753C63.5942 82.2941 56.9628 80.632 53.6105 79.8344Z" />
                                <path className="fill-main-color" d="M54.0859 68.5382C53.0672 69.0237 52.5537 70.1648 52.8333 71.2578C53.2266 72.7955 54.9742 73.5533 56.3995 72.8539C58.3242 71.9094 60.9044 70.7554 63.0002 70.2163C65.0809 69.6811 67.9483 70.1688 70.1574 70.7352C71.7571 71.1454 73.4216 69.9412 73.3716 68.2891C73.3413 67.2886 72.6723 66.4237 71.6993 66.1922C69.2829 65.6171 64.7286 64.7297 61.9916 65.4307C59.4362 66.0853 56.0879 67.5841 54.0859 68.5382Z" />
                                <path className="fill-main-color" d="M57.1457 36.8214C56.3438 37.6156 56.234 38.8628 56.8571 39.8034C57.7337 41.1266 59.6322 41.2669 60.7477 40.1366C62.2541 38.6103 64.3103 36.6702 66.1113 35.4705C67.8994 34.2795 70.7662 33.7958 73.0375 33.6033C74.6822 33.4638 75.8576 31.7779 75.2675 30.2336C74.9102 29.2983 73.9945 28.7016 73.0001 28.8033C70.5302 29.0559 65.9398 29.7177 63.5867 31.2815C61.3898 32.7416 58.7219 35.2605 57.1457 36.8214Z" />
                                <path className="stroke-main-color" d="M2 2C2 2 17.9966 6.87887 20.5 15.4043C21.6477 19.3129 24.3986 24.5678 20.5 25.8298C17.9143 26.6668 14.5 25.3333 14 23.3475C12.5597 17.627 21.5977 15.746 27.5 16.3972C36.5 17.3901 41.6071 19.5469 47.5 25.8298C60.0153 39.1733 40.5 72 40.5 72C40.5 72 53.6888 56.4928 64 48.6667C71.3175 43.1128 84 36.2553 84 36.2553" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <svg className={`absolute ltr:hidden ${i18n.language === "en" ? "rotate-y-180 -bottom-3 md:-bottom-6 end-22 xs:end-12 md:end-55 2md:end-40 lg:end-60 3xl:end-44" : "-bottom-4 md:-bottom-4 xl:-bottom-8 end-27 xs:end-1/3 md:-end-10 2md:end-44 xl:-end-4 2xl:-end-11"}  w-[26px] md:w-[35px] xl:w-[40px] 2xl:w-[50px] h-[36px] md:h-[50px] xl:h-[56px] 2xl:h-[66px]`} width="50" height="66" viewBox="0 0 50 66" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path className="fill-main-color" d="M39.9181 22.2347C40.3993 21.1832 41.5301 20.6089 42.6701 20.8055C44.3194 21.09 45.2927 22.8306 44.7126 24.4001C43.5596 27.5196 41.8797 32.4366 41.2288 36.2098C40.5695 40.0319 40.5138 45.302 40.5619 48.6594C40.5858 50.3326 39.0899 51.6457 37.4411 51.3613C36.3003 51.1646 35.4252 50.2439 35.3225 49.0904C35.0412 45.9313 34.6359 39.5834 35.4038 35.1656C36.1587 30.8229 38.6143 25.0836 39.9181 22.2347Z" />
                                <path className="fill-main-color" d="M42.4135 21.1214C43.2667 19.9893 44.9066 19.8455 45.9429 20.812C46.8182 21.6284 46.9565 22.9629 46.251 23.9305C43.2908 27.9907 35.5435 38.436 29.5542 44.9103C23.5636 51.386 14.0829 59.5658 10.3444 62.733C9.43412 63.5042 8.10149 63.4616 7.22859 62.6475C6.18965 61.6785 6.21518 60.0206 7.28175 59.083C11.2208 55.62 20.086 47.6911 25.7542 41.5845C31.6338 35.2502 39.1795 25.4121 42.4135 21.1214Z" />
                                <path className="fill-main-color" d="M27.5204 22.5757C28.8143 21.7861 30.5316 22.3189 31.0981 23.7243C31.5283 24.7916 31.1383 26.014 30.1516 26.607C28.384 27.6693 25.562 29.2849 23.3399 30.1806C21.1856 31.049 18.1403 31.8273 16.1769 32.2854C15.0541 32.5473 13.924 31.9392 13.4928 30.8695C12.9262 29.4638 13.7863 27.8806 15.262 27.5377C17.3145 27.0609 20.0571 26.3402 22.0534 25.5026C23.7903 24.7738 25.908 23.5596 27.5204 22.5757Z" />
                                <path className="fill-main-color" d="M2.40309 6.18642C1.24725 5.57233 0.759682 4.17928 1.26355 2.97166C1.83082 1.61209 3.4245 1.01359 4.75007 1.65679C7.67839 3.07767 12.657 5.45307 16.3614 7.01062C20.0725 8.57097 25.2614 10.4695 28.3284 11.5688C29.7151 12.0659 30.4082 13.6259 29.8409 14.9856C29.3371 16.1931 28.0057 16.8216 26.7588 16.426C23.7317 15.4655 18.2138 13.6541 14.3586 12.0362C10.4564 10.3986 5.23204 7.68945 2.40309 6.18642Z" />
                            </svg>
                            <span className={`font-extrabold text-black text-center 2md:text-start ${i18n.language === 'ar' ? 'text-[25.5px] md:text-[38px] xl:text-[50px] 3xl:text-[55px] leading-[33px] md:leading-[56px] xl:leading-[76px] ' : "text-[26px] md:text-[30px] 2xl:text-[35px] leading-[30px] md:leading-[45px] "}`}>
                                {t(`otp.verify`)} <span className="text-main-color">{t('otp.identity')}</span> {t(`otp.welcomeMessage_1`)}
                            </span>
                        </div>
                        <span className={`${i18n.language === 'ar' ? 'text-[16px] xl:text-[20px]' : "text-[16px] 2xl:text-[18px]"}  text-[#909090] leading-[24px] md:leading-[30px] xl:leading-[33px] mt-6 md:mt-4 text-center 2md:text-start 2xl:mt-6 2md:max-w-[294px] lg:max-w-[380px] xl:max-w-[532px] 2md:block hidden`}>{t(`otp.subheader1`)}</span>
                        <span className="text-[18px] md:text-[20px] 2md:block hidden xl:text-[18px] 2xl:text-[20px] text-center 2md:text-start  2md:max-w-[294px] lg:max-w-[380px] xl:max-w-[532px] text-second-color leading-[33px] mt-1.5 md:mt-0 xl:mt-1 font-bold">{t(`otp.subheader2`)}</span>
                    </div>

                    <div className="flex flex-col md:min-w-[360px] lg:min-w-[400px] xl:min-w-[512px] w-full 2md:max-w-[360px] lg:max-w-[400px] xl:max-w-[512px] px-[10px] md:px-0 3xl:min-w-[612px] 3xl:max-w-[612px] z-2">
                        <span className="text-[22px] xl:text-[42px] 2xl:text-[48px] text-black font-extrabold leading-[66px] text-center">{t('otp.confirm')} <span className="text-main-color">{t('otp.identity')}</span>!!</span>
                        <span className="leading-[20px] md:leading-[30px] -mt-2 mb-3 md:mb-4 2md:mb-2 xl:mb-[26px] text-black text-[14px] text-center xl:text-[20px] 2md:max-w-[490px] xl:mt-2">{t(`otp.instruction`)} </span>
                        <span className="text-center text-[10px] text-[#000000]/60">{t(`otp.verificationSent`)} {localStorage?.getItem("identifier") || "Kerlos@gmail.com"}</span>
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
                                    className="h-[58px] w-[58px] text-center text-lg rounded-[12px] font-bold bg-black/10  focus:outline-none focus:border-main-color border-black/[15%] border-[2px]"
                                />
                            ))}
                        </div>
                        {showResend ? (
                            <button
                                onClick={handleResend}
                                className="text-center text-[14px] font-bold text-main-color mt-5"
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
                            className="bg-gradient-to-bl from-main-color to-main-color rounded-[8px] h-[44px] lg:h-[63px] flex items-center justify-center text-white font-bold text-[20px] lg:text-[22px] mt-2 xl:mt-[15px]">
                            {loading && <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
                            {!loading && t(`otp.verifyButton`)}
                        </button>
                        <button type="button" onClick={handleback} className="text-[16px] text-black mt-[18px] text-center">{t(`otp.changeEmailLink`)}</button>
                    </div>
                </div>
            </AuthLayout>
        </MainLayout>
    )
}
