import InputAndLabel from "../../../components/common/inputAndLabel/inputAndLabel";
import MainLayout from "../../../layouts/mainLayout";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { useLogin } from "./hooks/useLogin";
import InputPhone from "../../../components/common/inputPhone/inputPhone";
import { useEffect } from "react";
import Cookies from "js-cookie";
import NewAuthLogin from "../../../layouts/AuthLogin";
export default function Login() {
    const { t } = useTranslation();
    const { handleFetchData, data, setData, loading, errors } = useLogin();

    const isPhoneNumber = (value: any) => {
        return /^\+?\d+$/.test(value);
    };
    useEffect(() => {
        Cookies.remove('step');
    }, [])
    return (
        <MainLayout>
            <NewAuthLogin title={t('login.welcomeTitle')} subTitle={t('login.welcomeSubtitle')}>
                <div className="flex flex-col px-5 lg:px-[34px] pt-[20px] lg:pt-[32px] pb-5 lg:pb-[47px] ">
                    <span className="text-[18px] lg:text-[22px] font-bold text-black">{t('login.loginButton')}</span>
                    <span className="text-[12px] lg:text-[14px] text-black leading-5 lg:leading-[26px] mt-2.5">{t('login.description')}</span>
                    <div className="border-t mt-[14px] border-dashed border-[#222222]/30 w-full flex flex-col pt-4">
                        {
                            isPhoneNumber(data.identifier) ? (
                                <InputPhone
                                    isAutoFocus
                                    // @ts-expect-error ts-ignore
                                    error={isPhoneNumber(data.identifier) && errors.identifier?.mobile || errors.identifier}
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
                                    // @ts-expect-error ts-ignore
                                    error={errors.identifier?.email || errors.identifier}
                                    name="identifier"
                                    setData={setData}
                                    value={data.identifier}
                                />
                            )
                        }
                        <div className={`${errors.identifier && 'mt-2.5'}`} />
                        <InputAndLabel
                            error={errors.password}
                            value={data.password}
                            name="password"
                            setData={setData}
                            icon={<img src="/images/icons/key.png" alt="Icon" className="w-[24px] h-[24px]" />}
                            label={t(`login.passwordLabel`)} type="password" see={true} placeholder={t(`login.passwordPlaceholder`)} />
                        <div className={`flex flex-row items-center z-10 relative justify-end w-full ${!errors.identifier ? '-mt-3.5' : "mt-1"} `}>
                            <Link to="/forgot-password" className="text-[14px] text-[#027FBF] text-center">{t(`login.forgotPasswordLink`)}</Link>
                        </div>
                        <button
                            title="Login"
                            type="button"
                            disabled={loading}
                            onClick={handleFetchData}
                            className="bg-[#FF743C] rounded-[6px] h-9 flex items-center justify-center text-white font-medium text-[14px] mt-[14px]">
                            {loading && <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
                            {!loading && t(`login.loginButton`)}
                        </button>
                        <Link to="/sign-up" className="text-[14px] text-black mt-[12px] text-center">{t(`dontHaveAccount`)} <span className="text-main-color">{t(`create_now`)}</span></Link>
                    </div>
                </div>
            </NewAuthLogin>
        </MainLayout>
    )
}
