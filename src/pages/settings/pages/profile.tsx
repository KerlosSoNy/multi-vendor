import { useTranslation } from "react-i18next";
import CustomSelectMenu from "../../../components/common/customSelectMenu/customSelectMenu";
import SettingInput from "../../../components/common/settinInput/SettingInput";
import { useChangeProfile } from "../hooks/useChangeProfile";
import ChangeEmailPopup from "../../../components/profile/changeEmailPopup";
import ChangeMobilePopup from "../../../components/profile/changeMobilePopUp";
import OtpPopUp from "../../../components/settings/otpPopUp";

export default function Profile() {
    const { t } = useTranslation('', { keyPrefix: 'profile' });
    const { errors, isLoadingProfile, loading, handleFetchData, data, setData, isEmailPopupOpen, setIsEmailPopupOpen, isMobilePopupOpen, setIsMobilePopupOpen, handleDeleteProfileImage, handleChangePicture } = useChangeProfile()
    return (
        <div className="flex flex-col w-full gap-[23px]">
            <div className="w-full h-fit md:h-[200px] overflow-hidden rounded-[19px] flex flex-col md:grid grid-cols-5">
                <div className="pb-[30px] md:pb-0 pt-[30px] xl:pt-[42px] ps-[24px] xl:ps-[52px] col-span-2 flex flex-col bg-main-color relative">
                    <div className="clipPathContentSideSettings bg-white/15 absolute w-full h-full top-0 left-0" />
                    <div className="clipPathContentSideSettings bg-white/20 absolute w-full h-full top-8 left-0" />
                    <span className="font-bold text-[20px] xl:text-[27px] text-white">{t("your_picture")}</span>
                    <span className="mt-[18px] text-[13px] text-white">{t("reflect_style")}</span>
                </div>
                <div className="col-span-3 bg-second-color flex flex-col items-center py-10 md:py-0 justify-center relative overflow-hidden">
                    <div className="cloudClipPath absolute w-[1670px] h-[329px]  bottom-1/2 translate-y-1/2 bg-white/15 start-8 opacity-50" />
                    <div className="cloudClipPath absolute w-[1670px] h-[329px]  bottom-1/2 translate-y-1/2 left-0 bg-white/20 start-40 opacity-50" />
                    <div className="cloudClipPath absolute w-[1670px] h-[329px]  bottom-1/2 translate-y-1/2 left-0 bg-second-color start-84 opacity-50" />
                    <div className="relative z-[2] flex flex-col items-center">
                        {isLoadingProfile ? <div className="w-[100px] h-[100px] rounded-full mb-[4px] bg-white animate-pulse" />
                            : data?.image ?
                                <div className="w-[100px] h-[100px] rounded-full mb-[4px] bg-white">
                                    <img title="profile image" src={typeof data?.image === "string" ? data?.image : data?.image instanceof File ? URL.createObjectURL(data?.image) : "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=2574&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"} alt="Profile" className="w-[100px] h-[100px] rounded-full object-cover" />
                                </div> :
                                <div className="w-[100px] h-[100px] rounded-full mb-[4px] bg-white flex items-center justify-center" >
                                    <span className="text-[32px] font-bold">{data?.full_name?.charAt(0) || ""}</span>
                                </div>
                        }
                        <span className="font-[400] text-[16px] text-white mb-1">{t("profile_picture")}</span>
                        <span className="font-[400] text-[9px] text-white">{t("upload_hint")}</span>
                        <div className="flex flex-row items-center mt-1">
                            <label htmlFor="profileImage" title="Change Pic" className="text-[12px] text-white cursor-pointer">
                                {t("change_picture")}
                            </label>
                            <input onChange={handleChangePicture} type="file" id="profileImage" className="hidden" />
                            <div className="w-[1px] h-[15px] bg-white mx-2" />
                            <button disabled={!data?.image} onClick={handleDeleteProfileImage} title="Delete Pic" type="button" className="text-[12px] text-white">
                                {t("delete")}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full overflow-hidden rounded-[19px] flex flex-col md:grid grid-cols-5">
                <div className="pb-[30px] md:pb-0 pt-[30px] xl:pt-[42px] ps-[24px] xl:ps-[52px] pe-[44px] col-span-2 flex flex-col bg-main-color relative">
                    <div className="clipPathContentSideSettings-LastSection bg-white/15 absolute w-full h-full top-0 left-0" />
                    <div className="clipPathContentSideSettings-LastSection bg-white/20 absolute w-full h-full top-8 left-0" />
                    <span className="font-bold text-[20px] xl:text-[27px] text-white">{t("customer_name")}</span>
                    <span className="mt-[14px] text-[13px] text-white">{t("username_hint")}</span>
                </div>
                <div className="col-span-3 bg-second-color flex flex-col items-start justify-center relative pt-[30px] xl:pt-[45px] pe-[12px] xl:pe-[22px] ps-[12px] xl:ps-[38px] pb-[46px]">
                    <div className="absolute w-full h-full top-0 left-0">
                        <div className="relative w-full h-full overflow-hidden">
                            <div className="cloudClipPath absolute w-[1670px] h-[329px]  bottom-0 bg-white/15 start-8 opacity-50" />
                            <div className="cloudClipPath absolute w-[1670px] h-[329px]  bottom-0 left-0 bg-white/20 start-40 opacity-50" />
                            <div className="cloudClipPath absolute w-[1670px] h-[329px]  bottom-0 left-0 bg-second-color start-84 opacity-50" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4 relative z-[3] w-full">
                        <SettingInput error={errors?.full_name} value={data?.full_name || ""} type="text" name="full_name" setData={setData} label={t("first_name")} placeholder={"محمد"} />
                    </div>
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 relative z-[3] w-full mt-4">
                        {/* @ts-expect-error Type Missing */}
                        <SettingInput label={t("country")} value={data?.country || ""} name="country" disabled notAllowed />
                        <CustomSelectMenu fullyRounded isFormed
                            defaultData={data?.gender === "M" ? 1 : 2}
                            onChange={(e: any) => setData((prevData: any) => ({ ...prevData, gender: e.id === 1 ? "M" : "F" }))}
                            options={[{ id: 1, name: "Male" }, { id: 2, name: "Female" }]} label={t("gender")} />
                        <SettingInput
                            error={errors?.birth_date} value={data?.birth_date || ""} name="birth_date" setData={setData}
                            type="date" label={t("date_of_birth")} />
                    </div>
                    <button type="button" title="Save Changes" disabled={loading} onClick={handleFetchData} className="w-[200px]  relative z-[3] h-[34px] mt-[20px] bg-white/10 border-[2.16px] hover:bg-main-color border-white/10 flex items-center justify-center rounded-[5px] font-bold text-[12px] text-white">
                        {loading && <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
                        {!loading && t("save_changes")}
                    </button>
                </div>
            </div>
            <div className="w-full overflow-hidden rounded-[19px] flex flex-col md:grid grid-cols-5">
                <div className="pb-[30px] md:pb-0 pt-[30px] xl:pt-[42px] ps-[24px] xl:ps-[42px] pe-[44px]  col-span-2 flex flex-col bg-main-color relative">
                    <div className="clipPathContentSideSettings bg-white/15 absolute w-full h-full top-0 left-0" />
                    <div className="clipPathContentSideSettings bg-white/20 absolute w-full h-full top-8 left-0" />
                    <span className="font-bold text-[20px] xl:text-[27px] text-white">{t("personal_info")}</span>
                    <span className="mt-[14px] text-[13px] text-white line-clamp-3">{t("privacy_hint")}</span>
                </div>
                <div className="col-span-3 bg-second-color flex flex-col items-start justify-center relative pt-[30px] xl:pt-[45px] pe-[12px] xl:pe-[22px] ps-[12px] xl:ps-[38px] pb-[31px]">
                    <div className="cloudClipPath absolute w-[1670px] h-[329px]  bottom-1/2 translate-y-1/2 bg-white/15 start-8 opacity-50" />
                    <div className="cloudClipPath absolute w-[1670px] h-[329px]  bottom-1/2 translate-y-1/2 left-0 bg-white/20 start-40 opacity-50" />
                    <div className="cloudClipPath absolute w-[1670px] h-[329px]  bottom-1/2 translate-y-1/2 left-0 bg-second-color start-84 opacity-50" />
                    <div className="flex flex-row mb-[15px] items-center justify-between relative w-full bg-white/10 rounded-[5px] px-[8px] py-[7px]">
                        <div className="flex flex-col gap-0.5">
                            <span className="text-[8px] font-extrabold text-[#fff]">{t("email_address")}</span>
                            <div className="flex flex-row items-center gap-2">
                                {/* @ts-expect-error type missing */}
                                <span className="text-[15px] font-bold text-[#fff]">{data?.email?.data || data?.email || ""}</span>
                                <img src="/images/icons/check.png" alt="Validate Icon" className='w-[15px] h-[15px]' />
                            </div>
                        </div>
                        <button type="button" onClick={() => setIsEmailPopupOpen(true)} className="text-[11px] shrink-0 font-bold text-white rounded-[5px] h-[31px] w-[134px] flex items-center justify-center border-[1px] border-white">
                            {t("change_email")}
                        </button>
                    </div>
                    <div className="flex flex-row items-center justify-between relative w-full bg-white/10 rounded-[5px] px-[8px] py-[7px]">
                        <div className="flex flex-col gap-0.5">
                            <span className="text-[8px] font-extrabold text-[#fff]">{t("email_address")}</span>
                            <div className="flex flex-row items-center gap-2">
                                {/* @ts-expect-error type missing */}
                                <span className="text-[15px] font-bold text-[#fff]">{data?.mobile?.data || data?.mobile || ""}</span>
                                <img src="/images/icons/check.png" alt="Validate Icon" className='w-[15px] h-[15px]' />
                            </div>
                        </div>
                        <button type="button" onClick={() => setIsMobilePopupOpen(true)} className="text-[11px] shrink-0 font-bold text-white rounded-[5px] px-3 h-[31px] min-w-[134px] flex items-center justify-center border-[1px] border-white">
                            {t("change_phone")}
                        </button>
                    </div>
                </div>
            </div>
            <ChangeEmailPopup inComingData={data} isOpen={isEmailPopupOpen} handleClose={() => setIsEmailPopupOpen(false)} />
            <ChangeMobilePopup inComingData={data} isOpen={isMobilePopupOpen} handleClose={() => setIsMobilePopupOpen(false)} />
            <OtpPopUp />
        </div>
    )
}
