import { Link } from "react-router";
import ErrorLayout from "../../layouts/errorLayout";
import { useTranslation } from "react-i18next";

export default function Forbidden() {
    const { t } = useTranslation();

    return (
        <ErrorLayout>
            <div className="w-full h-full min-h-[473px] sm:min-h-[600px] md:min-h-[700px] bg-white/80 backdrop-blur-[4px] rounded-[20px] sm:rounded-[25px] md:rounded-[30px] border-[2px] border-main-color py-[25px] px-4 sm:px-6 md:px-8 flex flex-col items-center justify-center">
                <img
                    src="/images/backgrounds/notAllowed.png"
                    alt="Forbidden"
                    className="h-auto w-full max-w-[280px] sm:max-w-[400px] md:max-w-[520px] lg:max-w-[642px] lg:h-[492px] object-contain"
                />
                <span className="leading-tight sm:leading-[60px] md:leading-[80px] lg:leading-[100px] text-[24px] sm:text-[28px] md:text-[32px] lg:text-[37px] font-bold text-main-color text-center mt-4 sm:mt-6">
                    {t(`title_forbidden`)}
                </span>
                <span className="max-w-[90%] sm:max-w-[380px] md:max-w-[422px] text-[16px] sm:text-[18px] md:text-[21px] text-black text-center leading-[150%] mt-2 sm:mt-3 md:-mt-4 px-4">
                    {t(`description_forbidden`)}
                </span>
                <Link
                    to={"/"}
                    className="mt-6 sm:mt-5 md:mt-4 shrink-0 bg-main-color text-white px-[24px] sm:px-[28px] md:px-[33.5px] h-[48px] sm:h-[50px] md:h-[54px] flex items-center justify-center rounded-full text-[14px] sm:text-[15px] md:text-[16px] hover:bg-[#D14A1F] transition-colors w-auto whitespace-nowrap"
                >
                    {t(`back_to_home_button`)}
                </Link>
            </div>
        </ErrorLayout>
    );
}