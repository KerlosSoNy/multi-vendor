import { useTranslation } from "react-i18next";

export default function ErrorLayout({ children }: { children: React.ReactNode }) {
    const years = new Date().getFullYear();
    const { i18n, t } = useTranslation();
    return (
        <div className={`w-full min-h-full h-fit  relative flex flex-col ${i18n.language === "ar" ? "font-almarai" : "font-poppins"}`} dir={i18n.language === "ar" ? "rtl" : "ltr"}>
            <img src="/images/backgrounds/ErrorsBg.png" alt="" className="w-full h-full absolute object-cover top-0 left-0" />
            <div className="w-full h-[97px] flex flex-row items-center justify-between ps-[10px] pe-[10px] md:ps-[54px] md:pe-[50px] z-2">
                <img src="/images/logos/vendorX.png" alt="VendorX" className="w-[153px] h-[47px]" />
                <img src="/images/logos/purpose.png" alt="VendorX" className="w-[60px] h-[51px]" />
            </div>
            <div className="w-full min-h-[calc(100vh-125px)] flex items-center justify-center z-2 px-[10px] md:px-[50px] pt-[30px] pb-[95px]">
                {children}
            </div>
            <div className="w-full z-2 h-[28px] flex items-center justify-center text-[8px] text-white bg-gradient-to-br from-[#0D8D98] to-[#0C4B50]">
                © {years} Purpose Company. {t("footer_title")}
            </div>
        </div>
    )
}
