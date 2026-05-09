import InputAndLabel from "../../../components/common/inputAndLabel/inputAndLabel";
import MainLayout from "../../../layouts/mainLayout";
import { Link, useNavigate } from "react-router";
import { useForgetPassword } from "./hooks/useForgetPassword";
import { useEffect, useState } from "react";
import { decryptText, encryptText } from "../../../utils/functions/encryptData";
import Cookies from "js-cookie";
import InputPhone from "../../../components/common/inputPhone/inputPhone";
import { useTranslation } from "react-i18next";
import NewAuthLogin from "../../../layouts/AuthLogin";
export default function ForgetPassword() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { setData, errors, handleReset, loading, data } = useForgetPassword();
    const getOtp = Cookies.get("step");
    const [isValid, setIsValid] = useState(true);
    const [position, setPosition] = useState("/forgot-password");

    const handleDecrypt = async () => {
        try {
            const decrypted = await decryptText(getOtp || "");
            setPosition(decrypted === `${import.meta.env.VITE_HASH_AUTH_OTP}` ? "/verifications" : "/reset-password");
            setIsValid(decrypted === `${import.meta.env.VITE_HASH_FORGET}`);
        } catch (error) {
            return error;
        }
    };

    useEffect(() => {
        handleDecrypt();
    }, []);

    const savePosition = async () => {
        const encrypted = await encryptText(`${import.meta.env.VITE_HASH_FORGET}`);
        Cookies.set('step', encrypted);
    }
    useEffect(() => {
        savePosition()
    }, [])
    useEffect(() => {
        if (!isValid) {
            navigate(position);
        }
    }, [isValid]);

    const isPhoneNumber = (value: any) => {
        return /^\+?\d+$/.test(value);
    };
    return (
        <MainLayout>
            <NewAuthLogin
                image="/images/new/questionCart.png"
                title={t("forget.title")}
                subTitle={t("forget.subTitle")}
            >
                <div className="flex flex-col px-5 lg:px-[34px] pt-[20px] lg:pt-[52px] pb-5 lg:pb-[77px]">
                    <span className="text-[18px] lg:text-[22px] font-bold text-black">
                        {t("forget.pageTitle")}
                    </span>
                    <span className="text-[12px] lg:text-[14px] text-black leading-5 lg:leading-[26px] mt-2.5">
                        {t("forget.pageDescription")}
                    </span>
                    <div className="border-t mt-[14px] border-dashed border-[#222222]/30 w-full flex flex-col pt-4">
                        {
                            isPhoneNumber(data.identifier) ? (
                                <InputPhone
                                    isAutoFocus
                                    error={errors.identifier}
                                    value={data.identifier}
                                    onChange={(value: any) => setData({ ...data, identifier: value })}
                                    label={t('login.email_or_phone')}
                                    placeholder={t('login.email_or_phone')}
                                />
                            ) : (
                                <InputAndLabel
                                    icon={<img src="/images/icons/sms.png" alt="Icon" className="w-[24px] h-[24px]" />}
                                    label={t('login.email_or_phone')}
                                    placeholder={t('login.email_or_phone')}
                                    type="text"
                                    autoFocus
                                    error={errors.identifier}
                                    name="identifier"
                                    setData={setData}
                                    value={data.identifier}
                                />
                            )
                        }
                        <button
                            title="Login"
                            type="button"
                            disabled={loading}
                            onClick={handleReset}
                            className="bg-[#FF743C] rounded-[6px] h-9 flex items-center justify-center text-white font-medium text-[14px] mt-[10px]">
                            {loading && <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
                            {!loading && t(`forget.send_reset_link_button`)}
                        </button>
                        <Link to="/login" className="text-[14px] text-[#027FBF] mt-[18px] text-center">{t(`forget.back_to_login`)}</Link>
                    </div>
                </div>
            </NewAuthLogin>
        </MainLayout>
    )
}
