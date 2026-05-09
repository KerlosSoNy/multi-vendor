import { useTranslation } from "react-i18next";
import SettingInput from "../../../components/common/settinInput/SettingInput";
import { useChangePassword } from "../hooks/useChangePassword";

export default function ChangePassword() {
  const { t } = useTranslation('', { keyPrefix: 'changePassword' });
  const { errors, loading, handleChangePassword, data, setData } = useChangePassword()
  return (
    <div className="w-full overflow-hidden rounded-[19px] flex flex-col md:grid grid-cols-5">
      <div className="pb-[30px] md:pb-0 pt-[30px] xl:pt-[42px] ps-[24px] xl:ps-[40px] pe-[10px] col-span-2 flex flex-col bg-main-color relative">
        <div className="clipPathContentSideSettings-LastSection bg-white/15 absolute w-full h-full top-0 left-0" />
        <div className="clipPathContentSideSettings-LastSection bg-white/20 absolute w-full h-full top-8 left-0" />
        <span className="font-bold text-[24px] text-white">{t(`updatePasswordSecurely`)}</span>
        <span className="mt-[14px] text-[13px] text-white">{t(`enterStrongPassword`)}</span>
      </div>
      <div className="col-span-3 bg-second-color flex flex-col items-start justify-center relative pt-[20px] md:pt-[35px] pe-[10px] md:pe-[22px] ps-[10px] md:ps-[38px] pb-[32px]">
        <div className="absolute w-full h-full bottom-0 left-0">
          <div className="relative w-full h-full overflow-hidden">
            <div className="cloudClipPath absolute w-[1670px] h-[329px]  bottom-0  bg-white/15 start-8 opacity-50" />
            <div className="cloudClipPath absolute w-[1670px] h-[329px]  bottom-0 left-0 bg-white/20 start-40 opacity-50" />
            <div className="cloudClipPath absolute w-[1670px] h-[329px]  bottom-0 left-0 bg-second-color start-84 opacity-50" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 relative z-[3] w-full">
          <SettingInput type="password" name="password" error={errors?.password} value={data?.password || ""} setData={setData} label={t(`currentPassword`)} placeholder={t(`enterCurrentPassword`)} see />
          <SettingInput type="password" name="new_password" error={errors?.new_password} value={data?.new_password || ""} setData={setData} label={t(`newPassword`)} see placeholder={t(`enterNewPassword`)} />
          <SettingInput type="password" name="new_password_confirmation" error={errors?.new_password_confirmation} value={data?.new_password_confirmation || ""} setData={setData} label={t(`confirmNewPassword`)} see placeholder={t(`enterConfirmNewPassword`)} />
        </div>

        <button type="button" title="Save Changes" onClick={handleChangePassword} disabled={loading} className="w-[200px] h-[34px] mt-[20px] relative z-[3] bg-white/10 border-[2.16px] hover:bg-main-color border-white/10 flex items-center justify-center rounded-[5px] font-bold text-[12px] text-white">
          {loading && <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin mr-2"></div>}
          {!loading && <span>{t("save_changes")}</span>}
        </button>
      </div>
    </div>
  )
}
