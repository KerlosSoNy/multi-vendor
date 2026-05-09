import InputAndLabel from "../../../components/common/inputAndLabel/inputAndLabel";
import MainLayout from "../../../layouts/mainLayout";
import { useNavigate } from "react-router";
import { useResetPassword } from "./hooks/useResetPassword";
import { useEffect, useState } from "react";
import { decryptText } from "../../../utils/functions/encryptData";
import Cookies from "js-cookie";
import { useTranslation } from "react-i18next";
import NewAuthLogin from "../../../layouts/AuthLogin";
export default function ResetPassword() {
    const { t } = useTranslation();
    const { setData, errors, handleResetPassword, loading } = useResetPassword()
    const getOtp = Cookies.get('step');
    const [isValid, setIsValid] = useState(true);
    const [position, setPosition] = useState('/forgot-password');

    const handleDecrypt = async () => {
        try {
            const decrypted = await decryptText(getOtp || '');
            setIsValid(decrypted === `${import.meta.env.VITE_HASH_RESET_PASSWORD}`);
            setPosition(decrypted === `${import.meta.env.VITE_HASH_AUTH_OTP}` ? '/verifications' : '/forgot-password');
        } catch (error) {
            return error;
        }
    };

    useEffect(() => {
        handleDecrypt();
    }, []);

    const navigate = useNavigate();

    useEffect(() => {
        if (getOtp) {
            if (!isValid) {
                navigate(position);
            }
        } else {
            navigate('/login')
        }
    }, [isValid]);
    return (
        <MainLayout>
            <NewAuthLogin
                image="/images/new/resetCart.png"
                title={t("reset.title")}
                subTitle={t("reset.subTitle")}
            >
                <div className="flex flex-col px-5 lg:px-[34px] pt-[20px] lg:pt-[32px] pb-5 lg:pb-[47px]">
                    <span className="text-[18px] lg:text-[22px] font-bold text-black">
                        {t("reset.change_password")}
                    </span>
                    <span className="text-[12px] lg:text-[14px] text-black leading-5 lg:leading-[26px] mt-2.5">
                        {t("reset.change_password_description")}
                    </span>
                    <div className="border-t mt-[14px] border-dashed border-[#222222]/30 w-full flex flex-col pt-4">
                        <InputAndLabel
                            setData={setData} error={errors?.new_password} name="new_password"
                            icon={<img src="/images/icons/key.png" alt="Icon" className="w-[24px] h-[24px]" />}
                            label={t(`reset.passwordLabel`)} type="password" see={true} placeholder={t(`reset.enterNewPasswordPlaceholder`)} />
                        <InputAndLabel
                            setData={setData} error={errors?.new_password_confirmation} name="new_password_confirmation"
                            icon={<img src="/images/icons/key.png" alt="Icon" className="w-[24px] h-[24px]" />}
                            label={t(`reset.enterNewPasswordPlaceholder`)} type="password" see={true} placeholder={t(`reset.confirmPasswordPlaceholder`)} />
                        <button
                            title="Login"
                            type="button"
                            disabled={loading}
                            onClick={handleResetPassword}
                            className="bg-[#FF743C] rounded-[6px] h-9 flex items-center justify-center text-white font-medium text-[14px] mt-[14px]">
                            {loading && <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
                            {!loading && t(`reset.resetPasswordButton`)}
                        </button>
                    </div>
                </div>
            </NewAuthLogin>
        </MainLayout>
    )
}
