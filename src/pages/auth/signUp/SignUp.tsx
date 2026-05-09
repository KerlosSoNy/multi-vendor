import { Link } from "react-router";
import MainLayout from "../../../layouts/mainLayout";
import InputAndLabel from "../../../components/common/inputAndLabel/inputAndLabel";
import InputPhone from "../../../components/common/inputPhone/inputPhone";
import { useTranslation } from "react-i18next";
import { useSignUp } from "./hooks/useSignUp";
import CustomSelectMenuSignUp from "../../../components/common/customeSelectMenuSignUp/customeSelectMenuSignUp";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../utils/redux/store";
import { showToast } from "../../../utils/redux/slices/toast";
import NewAuthLogin from "../../../layouts/AuthLogin";

export default function SignUp() {
    const { t } = useTranslation();
    const { handleFetchData, errors, handleChangeNumber, setData, loading, data } = useSignUp();
    const dispatch = useDispatch<AppDispatch>();
    return (
        <MainLayout>
            <NewAuthLogin
                image="/images/new/signUpCart.png"
                title={t("signup.register_now")}
                subTitle={t("signup.join_us")}
            >
                <div className="flex flex-col px-5 lg:px-[34px] pt-[20px] lg:pt-[32px] pb-5 lg:pb-[47px]">
                    <span className="text-[18px] lg:text-[22px] font-bold text-black">
                        {t("signup.register_with_us")}
                    </span>
                    <span className="text-[12px] lg:text-[14px] text-black leading-5 lg:leading-[26px] mt-2.5">
                        {t("signup.enjoy_benefits")}
                    </span>
                    <div className="border-t mt-[14px] border-dashed border-[#222222]/30 w-full flex flex-col pt-4">
                        <InputAndLabel
                            name="full_name" setData={setData} error={errors.full_name}
                            icon={<img src="/images/icons/profile.png" alt="Icon" className="w-[24px] h-[24px]" />}
                            label={t(`signup.full_name`)} placeholder={t(`signup.enter_full_name`)} type="text" />
                        <InputPhone
                            label={t(`signup.phoneNumber`)} onChange={(e: string) => {
                                if (e.length > 4) {
                                    handleChangeNumber(e);
                                }
                            }} error={errors.mobile} />
                        <div className="mt-[5px]"></div>
                        <InputAndLabel
                            name="email" setData={setData} error={errors.email}
                            icon={<img src="/images/icons/sms.png" alt="Icon" className="w-[24px] h-[24px]" />}
                            label={t(`signup.emailOrPhone`)} placeholder={t(`signup.emailOrPhone`)} type="email" />
                        <div className="mt-[5px]"></div>
                        <InputAndLabel
                            name="password" setData={setData} error={errors.password}
                            icon={<img src="/images/icons/key.png" alt="Icon" className="w-[24px] h-[24px]" />}
                            label={t(`signup.passwordLabel`)} type="password" see={true} placeholder={t(`signup.enterPassword`)} />
                        <div className="mt-[5px]"></div>
                        <CustomSelectMenuSignUp
                            fullyRounded
                            defaultData={data?.gender !== null ? data?.gender === "M" ? 1 : 2 : null}
                            onChange={(e: any) => setData((prevData: any) => ({ ...prevData, gender: e?.id === 1 ? "M" : "F" }))}
                            error={errors.gender}
                            isFormed options={[{ id: 1, name: t("signup.male") }, { id: 2, name: t("signup.female") }]} label={t("signup.gender")} />

                        <button
                            title="Login"
                            type="button"
                            onClick={() => {
                                if (!errors?.mobile) {
                                    handleFetchData();
                                } else {
                                    dispatch(showToast(t("please_enter_valid_phone_number"), "error"));
                                }
                            }}
                            disabled={loading}
                            className="bg-[#FF743C] rounded-[6px] h-9 flex items-center justify-center text-white font-medium text-[14px] mt-[24px]">
                            {loading && <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
                            {!loading && t(`signup.createAccountButton`)}
                        </button>
                        <Link to="/login" className="text-[14px] text-[#027FBF] text-center mt-4">{t(`signup.alreadyHaveAccount`)}</Link>
                    </div>
                </div>
            </NewAuthLogin>
        </MainLayout>
    )
}
