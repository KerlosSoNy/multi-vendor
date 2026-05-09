import { Link, useParams } from "react-router";
import MainLayout from "../../../layouts/mainLayout";
import { useTranslation } from "react-i18next";
import TrackingRightSide from "../../../components/orders/rightSide";
import DataTable from "../../../components/orders/tablecomponent";
import TrackingLeftSide from "../../../components/orders/leftSide";
import { useMultiApi } from "../../../utils/hooks/useMultiApi";
import { HttpMethod } from "../../../utils/hooks/useApi";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Commet } from "react-loading-indicators";
import PopupTrackOrder from "../../../components/viewOrder/popupTrackOrder";
export default function NewTrackOrder() {
    const { t, i18n } = useTranslation()
    const { id } = useParams();
    const [isOpen, setIsOpen] = useState(false);

    const {
        returnedData,
        fetchData,
        loading
    } = useMultiApi();

    useEffect(() => {
        if (id) {
            fetchData('order', {
                endPoint: `orders/${id}`,
                method: HttpMethod.GET,
                withOutToast: true
            })
        }
    }, [id, i18n?.language])
    function formatDateArabic(dateStr: string) {
        if (!dateStr) return ""
        const date = new Date(dateStr);
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: '2-digit',
        };
        // @ts-expect-error Type Missing
        if (i18n.language === "en") return new Intl.DateTimeFormat('en', options).format(date);
        // @ts-expect-error Type Missing
        return new Intl.DateTimeFormat('ar', options).format(date);
    }
    return (
        <AnimatePresence mode="wait">
            {loading?.order ? (
                <motion.div
                    key="loading"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="relative w-full z-[50]"
                >
                    <div className="flex flex-col items-center justify-center relative z-[10] min-h-[100vh] w-full text-center p-6">
                        <Commet color="#027FBF" size="medium" text="" textColor="" />
                    </div>
                </motion.div>
            ) : (
                <motion.div
                    key="content"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <MainLayout>
                        <div className="flex flex-col w-full relative px-[16px] md:px-[24px] pt-[20px] md:pt-[40px] pb-[20px] md:pb-[100px]">
                            <div className="flex flex-row  gap-[24px] w-full h-full ">
                                {/* Main Side */}
                                <div className="flex flex-col w-full lg:w-[calc(100%-460px)] ">
                                    <div className="flex flex-col bg-[#E2F1F7] rounded-[14px] w-full">
                                        <div className="flex flex-col lg:flex-row lg:items-center gap-4  justify-between px-[14px] md:px-[30px] pt-[30px] pb-[18px] w-full ">
                                            <div className="flex flex-col">
                                                {/* <span className="text-[24px] font-bold text-main-color">{t(`tracking.status.inDelivery`)}</span> */}
                                                <span className="text-[20px] xl:text-[24px] font-bold text-main-color">{returnedData?.order?.order_status_value?.name}</span>
                                                <div className="flex flex-row items-center gap-[6px]">
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <g clipPath="url(#clip0_1922_3966)">
                                                            <path d="M15.5 3.5V4.5H0.5V3.5C0.499882 2.92367 0.698892 2.36501 1.06335 1.91855C1.4278 1.47209 1.93532 1.16527 2.5 1.05V1.5C2.5 1.775 2.725 2 3 2C3.275 2 3.5 1.775 3.5 1.5V1H5V1.5C5 1.775 5.225 2 5.5 2C5.775 2 6 1.775 6 1.5V1H7.5V1.5C7.5 1.775 7.725 2 8 2C8.275 2 8.5 1.775 8.5 1.5V1H10V1.5C10 1.775 10.225 2 10.5 2C10.775 2 11 1.775 11 1.5V1H12.5V1.5C12.5 1.775 12.725 2 13 2C13.275 2 13.5 1.775 13.5 1.5V1.05C14.0647 1.16527 14.5722 1.47209 14.9367 1.91855C15.3011 2.36501 15.5001 2.92367 15.5 3.5ZM8 0.5C7.725 0.5 7.5 0.725 7.5 1H8.5C8.5 0.725 8.275 0.5 8 0.5ZM3 0.5C2.725 0.5 2.5 0.725 2.5 1V1.05C2.66 1.015 2.83 1 3 1H3.5C3.5 0.725 3.275 0.5 3 0.5ZM5.5 0.5C5.225 0.5 5 0.725 5 1H6C6 0.725 5.775 0.5 5.5 0.5ZM10.5 0.5C10.225 0.5 10 0.725 10 1H11C11 0.725 10.775 0.5 10.5 0.5ZM13 0.5C12.725 0.5 12.5 0.725 12.5 1H13C13.17 1 13.34 1.015 13.5 1.05V1C13.5 0.725 13.275 0.5 13 0.5ZM15.5 12C15.5 13.935 13.935 15.5 12 15.5C10.065 15.5 8.5 13.935 8.5 12C8.5 10.065 10.065 8.5 12 8.5C13.935 8.5 15.5 10.065 15.5 12ZM13.5 12C13.5 11.725 13.275 11.5 13 11.5H12.5V10.5C12.5 10.225 12.275 10 12 10C11.725 10 11.5 10.225 11.5 10.5V12C11.5 12.275 11.725 12.5 12 12.5H13C13.275 12.5 13.5 12.275 13.5 12ZM15.5 5.5V9.18C15.08 8.65539 14.5473 8.23199 13.9414 7.94118C13.3356 7.65036 12.672 7.49958 12 7.5C9.52 7.5 7.5 9.52 7.5 12C7.49958 12.672 7.65036 13.3356 7.94118 13.9414C8.23199 14.5473 8.65539 15.08 9.18 15.5H3C1.62 15.5 0.5 14.38 0.5 13V5.5H15.5ZM4 13C4 12.725 3.775 12.5 3.5 12.5C3.225 12.5 3 12.725 3 13C3 13.275 3.225 13.5 3.5 13.5C3.775 13.5 4 13.275 4 13ZM4 10.5C4 10.225 3.775 10 3.5 10C3.225 10 3 10.225 3 10.5C3 10.775 3.225 11 3.5 11C3.775 11 4 10.775 4 10.5ZM4 8C4 7.725 3.775 7.5 3.5 7.5C3.225 7.5 3 7.725 3 8C3 8.275 3.225 8.5 3.5 8.5C3.775 8.5 4 8.275 4 8ZM7 13C7 12.725 6.775 12.5 6.5 12.5C6.225 12.5 6 12.725 6 13C6 13.275 6.225 13.5 6.5 13.5C6.775 13.5 7 13.275 7 13ZM7 10.5C7 10.225 6.775 10 6.5 10C6.225 10 6 10.225 6 10.5C6 10.775 6.225 11 6.5 11C6.775 11 7 10.775 7 10.5ZM7 8C7 7.725 6.775 7.5 6.5 7.5C6.225 7.5 6 7.725 6 8C6 8.275 6.225 8.5 6.5 8.5C6.775 8.5 7 8.275 7 8Z" fill="#027FBF" />
                                                        </g>
                                                        <defs>
                                                            <clipPath id="clip0_1922_3966">
                                                                <rect width="16" height="16" fill="white" />
                                                            </clipPath>
                                                        </defs>
                                                    </svg>
                                                    <span className="text-[10px] font-light text-[#222222]">{t('orders.order_date')}</span>
                                                    <span className="text-[12px] text-[#222222] font-bold">{formatDateArabic(returnedData?.order?.created_at)}</span>
                                                </div>
                                            </div>
                                            <button title='Open Popup' type='button' onClick={() => setIsOpen(!isOpen)} className="text-[14px]  font-bold text-[#FF743C] flex lg:hidden flex-row items-center gap-2">
                                                <span>{t('orders.order_details')}</span>
                                                <svg className={`${i18n.language === "en" ? "rotate-y-180" : ""}`} width="20" height="12" viewBox="0 0 20 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M19 6H1M1 6L5.92308 1M1 6L5.92308 11" stroke="#FF743C" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </button>
                                            <div className="flex flex-row items-center w-fit rounded-[8px] border-[2px] h-[35px] md:h-[44px] border-main-color">
                                                <Link to={`/orders/${id}/details`} className={`text-[12px] md:text-[16px] flex items-center justify-center font-[400] rounded-s-[6px] rounded-e-[8px] h-full px-[14px] md:px-[26px] ${location.pathname.includes("/details") ? "text-white bg-main-color" : "text-[#222222]"}`}>
                                                    {t('orders.order_log')}
                                                </Link>
                                                <Link to={`/orders/${id}/tracking`} className={`text-[12px] md:text-[16px] flex items-center justify-center font-[400] rounded-e-[6px] rounded-s-[8px] h-full px-[14px] md:px-[26px] ${location.pathname.includes("/tracking") ? "text-white bg-main-color" : "text-[#222222]"}`}>
                                                    {t('orders.track_order')}
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="flex flex-row items-start px-[10px] md:px-[22px] py-[16px] md:py-[28px] bg-main-color rounded-[14px]">
                                            <div className="mt-2 w-1 md:w-[8px] h-1 md:h-[8px] rounded-full bg-white shrink-0" />
                                            <span className="text-[12px] md:text-[16px] text-white ms-2 max-w-[680px]">{t(`order_processing_message`)}</span>
                                        </div>
                                    </div>
                                    <TrackingRightSide data={returnedData?.order} />
                                </div>
                                <TrackingLeftSide data={returnedData?.order} />
                                <PopupTrackOrder isOpen={isOpen} setIsOpen={setIsOpen} data={returnedData?.order} />
                            </div>
                            <div className="flex flex-col w-full mt-5  pb-[44px]">
                                <span className="text-second-color text-[18px] md:text-[24px] font-bold">{t(`tracking.shipmentSection.title`)}</span>
                                <span className="text-[#7F8C8D] text-[12px] md:text-[19px] mt-2">{t(`tracking.shipmentSection.subtitle`)}</span>
                                <DataTable data={returnedData?.order?.order_logs} />
                            </div>
                        </div>
                    </MainLayout>
                </motion.div>
            )}
        </AnimatePresence>


    )
}
