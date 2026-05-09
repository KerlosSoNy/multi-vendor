import { useSelector } from "react-redux"
import type { RootState } from "../../utils/redux/store"
import { useTranslation } from "react-i18next";

export default function AiFooter() {
    const WebDetails = useSelector((state: RootState) => state?.webDetails?.details)
    const { t } = useTranslation();
    return (
        <div className="max-w-[1008px] 3xl:max-w-[1600px] w-full mx-auto h-[38px] flex items-center justify-center bg-gradient-to-l from-[#027FBF] to-[#068787] rounded-t-[20px]">
            <div className="flex flex-row items-center">
                <img src={WebDetails?.platform_light_theme?.logo || "/images/logos/logo.png"} alt={WebDetails?.platform_name} className="w-[97px] h-[26px]" />
                <span className="text-[12px] md:text-[14px] text-white ms-2 me-1.5">
                    {t("footer.poweredBy")}
                </span>
                <span className="px-2 font-semibold text-[14px] text-white rounded-full flex items-center h-5 bg-[#FFFFFF]/[32%] backdrop-blur-2xl">V1.3</span>
            </div>
        </div>
    )
}
