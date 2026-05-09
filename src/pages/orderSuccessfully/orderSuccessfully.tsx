import { useTranslation } from "react-i18next";
import MainLayout from "../../layouts/mainLayout";
import { Link } from "react-router";

export default function OrderdSuccessfully() {
    const { t } = useTranslation()

    return (
        <MainLayout>
            <div className="w-full min-h-[40vh] flex flex-col items-center relative ">
                <div className="w-full h-[267px] absolute top-0 left-0">
                    <img src="/images/new/successfullyBanner.png" alt="orderSuccessfulbg" className="w-full h-full object-cover" />
                </div>
                <div className="w-[95%] md:w-[426px] min-h-[494px] mt-[72px] mb-[120px] bg-white relative z-2 rounded-[16px] overflow-hidden shadow-[0px_0px_44px_0px_rgba(0,0,0,0.10)]">
                    <div className="w-full bg-main-color/10 h-[237px] flex items-center justify-center relative">
                        <img src="/images/new/newSuccessfully.png" alt="orderSuccessfulbg" className="w-full h-full object-cover absolute top-0 left-0" />
                        <svg className="relative z-2" width="76" height="76" viewBox="0 0 76 76" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="38" cy="38" r="38" fill="#059669" />
                            <path d="M23.9253 39.4685C23.9253 39.4685 28.8264 41.3118 31.1969 48.558C31.1969 48.558 42.7478 30.379 53.0117 26.7432" fill="#059669" />
                            <path d="M23.9253 39.4685C23.9253 39.4685 28.8264 41.3118 31.1969 48.558C31.1969 48.558 42.7478 30.379 53.0117 26.7432" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <div className="w-full flex flex-col items-center justify-center pt-4 px-[34px] pb-10 text-center">
                        <span className="text-main-color font-bold text-[28px]">
                            {t('orderSuccess.title')}
                        </span>
                        <span className="text-[16px] text-[#A1A1A1] mt-1.5">
                            {t('orderSuccess.message')}
                        </span>
                        <div className="w-full grid grid-cols-2 gap-[14px] mt-6">
                            <Link
                                to="/settings/orders"
                                className="w-full h-[36px] bg-main-color rounded-full flex items-center justify-center text-white font-bold text-[14px]"
                            >
                                {t('orderSuccess.viewOrders')}
                            </Link>
                            <Link
                                to="/"
                                className="w-full h-[36px] bg-white border border-main-color rounded-full flex items-center justify-center text-main-color font-bold text-[14px]"
                            >
                                {t('orderSuccess.backToHome')}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    )
}