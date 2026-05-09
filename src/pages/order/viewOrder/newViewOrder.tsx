import { useParams } from "react-router";
import MainLayout from "../../../layouts/mainLayout";
import { useTranslation } from "react-i18next";
import { HttpMethod, useMultiApi } from "../../../utils/hooks/useMultiApi";
import { useEffect, useState } from "react";
import MainSide from "../../../components/viewOrder/mainSide";
import { useSelector } from "react-redux";
import type { RootState } from "../../../utils/redux/store";
import { AnimatePresence, motion } from "framer-motion";
import { Commet } from "react-loading-indicators";
import PopupRightSide from "../../../components/viewOrder/popup";

export default function NewViewOrder() {
    const WebDetails = useSelector((state: RootState) => state?.webDetails?.details)
    const { i18n, t } = useTranslation('', { keyPrefix: 'orders' });
    const { id } = useParams();
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const {
        returnedData,
        fetchData,
        loading
    } = useMultiApi();

    useEffect(() => {
        if (id && !isPopupOpen) {
            fetchData('order', {
                endPoint: `orders/${id}`,
                method: HttpMethod.GET,
                withOutToast: true
            })
        }
    }, [id, i18n?.language, isPopupOpen])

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
                        <div className="flex flex-row gap-[14px] lg:gap-[24px] w-full h-full px-[20px] lg:px-[24px] pt-[24px] xl:pt-[40px] pb-[34px] xl:pb-[100px] ">
                            <MainSide openRate={isPopupOpen} setRateOpen={setIsPopupOpen} isOpen={isOpen} setIsOpen={setIsOpen} returnedData={returnedData} id={id} />
                            <div className="hidden md:flex flex-col md:w-[366px] shrink-0 lg:w-[426px] relative rounded-[16px] bg-white py-[24px] lg:py-[34px] px-[20px] lg:px-[24px] shadow-[0px_0px_44px_0px_rgba(0,0,0,0.10)]">
                                <img src="/images/new/backgrounds/orderDetails.png" alt="Bg" className="w-full h-full absolute bottom-0 left-0 rounded-[16px]" />
                                <div className="w-full h-[200px] absolute top-0 start-0" >
                                    <div className="w-full h-full relative bg-gradient-to-bl from-main-color overflow-hidden to-second-color rounded-t-[16px]">
                                        <div className="bg-black/10 w-[800px] h-[600px] rounded-full absolute top-[-380px] start-10 rotate-12 " />
                                    </div>
                                </div>
                                <div className="lg:flex hidden flex-row items-center  absolute bottom-[-12px] left-1/2 -translate-x-1/2 gap-[5px]">
                                    {
                                        Array.from({ length: 16 }).map((_, index) => (
                                            <div key={index} className="w-[20px] h-[24px] bg-[#eff0f1] rounded-full" />
                                        ))
                                    }
                                </div>
                                <div className="flex lg:hidden flex-row items-center  absolute bottom-[-12px] left-1/2 -translate-x-1/2 gap-[5px]">
                                    {
                                        Array.from({ length: 14 }).map((_, index) => (
                                            <div key={index} className="w-[20px] h-[24px] bg-[#eff0f1] rounded-full" />
                                        ))
                                    }
                                </div>
                                <span className="text-[16px]  relative z-2 font-medium text-white">{t(`order_details`)}</span>
                                {/* Delivery Address */}
                                <div className="w-full relative z-2 mt-[14px] border-t-[2px] flex flex-col border-white pt-[14px]">
                                    <span className="text-[16px] font-medium text-white">{t(`delivery_address`)}</span>
                                    <div className="w-full mt-[10px] bg-white rounded-[12px] overflow-hidden shadow-[0px_0px_44px_0px_rgba(0,0,0,0.10)] flex flex-col ">
                                        <div className="p-[14px] bg-white">
                                            <div className="flex flex-col w-full rounded-[6px] p-[10px] bg-[#F4F4F5] ">
                                                <span className="text-[12px] text-[#FF743C]">{t(`detailed_address`)}</span>
                                                <span className="text-[13px] font-medium text-[#1F1F1F] mt-[8px]">{returnedData?.order?.full_address}</span>
                                            </div>
                                        </div>
                                        <div className="bg-[#FF743C] w-full h-[44px] flex flex-row items-center justify-center">
                                            <svg className="me-1.5" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M10.0377 5.31578L10.6867 6.47878C11.2717 7.52878 11.0367 8.90478 10.1147 9.82778C10.1147 9.82778 8.99466 10.9468 11.0247 12.9758C13.0517 15.0028 14.1707 13.8858 14.1717 13.8858C15.0947 12.9628 16.4717 12.7278 17.5207 13.3128L18.6837 13.9628C20.2687 14.8468 20.4557 17.0688 19.0627 18.4628C18.2257 19.2988 17.1997 19.9508 16.0667 19.9928C14.1587 20.0658 10.9177 19.5828 7.66666 16.3328C4.41666 13.0818 3.93366 9.84078 4.00666 7.93278C4.04966 6.79978 4.70066 5.77378 5.53666 4.93678C6.93066 3.54378 9.15266 3.73078 10.0367 5.31678M13.2597 1.87978C13.2755 1.78252 13.3103 1.68933 13.3621 1.60552C13.4139 1.52172 13.4817 1.44895 13.5617 1.39138C13.6417 1.3338 13.7322 1.29254 13.8281 1.26996C13.924 1.24738 14.0234 1.24392 14.1207 1.25978C14.1457 1.26478 14.2277 1.27978 14.2707 1.28978C14.3567 1.30778 14.474 1.33778 14.6227 1.37978C14.9197 1.46678 15.3347 1.60978 15.8327 1.83778C16.8287 2.29478 18.1537 3.09378 19.5297 4.46878C20.9057 5.84478 21.7047 7.17078 22.1617 8.16678C22.3897 8.66478 22.5317 9.07878 22.6187 9.37678C22.6622 9.52658 22.6999 9.67803 22.7317 9.83078L22.7367 9.86178C22.7696 10.0598 22.7234 10.2629 22.6079 10.4271C22.4925 10.5914 22.3171 10.7037 22.1197 10.7398C21.9239 10.7716 21.7234 10.7245 21.5623 10.6089C21.4011 10.4932 21.2923 10.3184 21.2597 10.1228C21.2388 10.0123 21.2118 9.90317 21.1787 9.79578C21.0765 9.45235 20.9495 9.1168 20.7987 8.79178C20.4087 7.94178 19.7067 6.76778 18.4687 5.52978C17.2307 4.29178 16.0577 3.59078 15.2067 3.20078C14.882 3.05001 14.5467 2.92301 14.2037 2.82078C14.0984 2.79122 13.9924 2.76454 13.8857 2.74078C13.6893 2.70783 13.5138 2.59918 13.3967 2.43818C13.2797 2.27718 13.2305 2.07668 13.2597 1.87978Z" fill="white" />
                                                <path fillRule="evenodd" clipRule="evenodd" d="M13.4861 5.3299C13.5131 5.23513 13.5584 5.14661 13.6196 5.06939C13.6808 4.99217 13.7566 4.92776 13.8427 4.87984C13.9288 4.83192 14.0235 4.80143 14.1213 4.79012C14.2192 4.7788 14.3183 4.78688 14.4131 4.8139L14.4161 4.8149L14.4191 4.8159L14.4271 4.8179L14.4471 4.8239L14.5031 4.8439C14.5478 4.85923 14.6068 4.88256 14.6801 4.9139C14.8261 4.9759 15.0251 5.0719 15.2701 5.2169C15.7591 5.5069 16.4271 5.9869 17.2121 6.7729C17.9971 7.5579 18.4781 8.2259 18.7681 8.7149C18.9131 8.9599 19.0091 9.1589 19.0711 9.3049C19.1043 9.38128 19.1343 9.45901 19.1611 9.5379L19.1661 9.5579L19.1691 9.5659V9.5689L19.1701 9.5699C19.1701 9.5699 19.1701 9.5719 18.4501 9.7779L19.1701 9.5719C19.2209 9.76112 19.1956 9.9627 19.0997 10.1335C19.0038 10.3044 18.8448 10.4309 18.6568 10.486C18.4688 10.5411 18.2667 10.5205 18.0937 10.4285C17.9207 10.3366 17.7905 10.1806 17.7311 9.9939L17.7281 9.9839L17.6931 9.8959C17.6293 9.75279 17.5572 9.61355 17.4771 9.4789C17.2541 9.1029 16.8511 8.5329 16.1511 7.8329C15.4511 7.1329 14.8821 6.7309 14.5051 6.5079C14.3432 6.41284 14.1748 6.3293 14.0011 6.2579L13.9911 6.2539C13.8022 6.1971 13.6433 6.06818 13.5487 5.89504C13.4542 5.72191 13.4317 5.51951 13.4861 5.3299Z" fill="white" />
                                            </svg>
                                            <span className="text-white text-[14px] font-semibold" dir="ltr">+{returnedData?.order?.customer_phone}</span>
                                        </div>
                                    </div>
                                </div>
                                {/* Products */}
                                <div className="mt-[24px] flex flex-col pt-[8px] relative z-2 border-t border-[#DDDDDD]  border-dashed w-full">
                                    <div className=" bg-gradient-to-r from-second-color flex items-center justify-start h-[40px] rounded-[6px] ps-[12px] to-main-color w-full">
                                        <span className="text-[16px] font-medium text-white">{t(`product_details`)}</span>
                                    </div>
                                    <div className="grid grid-cols-1 mt-2.5">
                                        {
                                            returnedData?.order?.order_products?.length > 0 &&
                                            returnedData?.order?.order_products?.map((product: any, index: number) => {
                                                return (
                                                    <div key={index} className={`px-[16px] pt-[16px] pb-[45px] relative rounded-[16px] bg-white border border-[#DDDDDD] flex flex-col`}>
                                                        {product?.discount_price &&
                                                            <div className="absolute w-[99px] h-[99px] top-1 -end-2">
                                                                <div className="relative z-2 w-full h-full">
                                                                    <img src="/images/icons/discoundViewOrder.png" alt="Discount Icon" className={`absolute top-0 end-0 ${i18n.language === "en" && "rotate-y-180"}`} />
                                                                    <div className={`flex flex-row items-center justify-center absolute top-[13px] start-[33px]`}>
                                                                        <span className="font-bold text-[11px] text-white truncate me-1">{t(`discount`)}</span>
                                                                        <span className="font-bold italic text-[11px] text-white">{product?.discount_price}</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        }

                                                        <div className="flex flex-row items-center">
                                                            <div className="flex flex-col w-full">
                                                                <span className="text-[16px] font-medium text-[#222222] mt-2">{product?.product?.name}</span>
                                                                <div className="flex flex-row items-start justify-between w-full">
                                                                    <span className="text-[12px] font-medium text-second-color px-[10px] h-[24px] flex items-center rounded-full bg-second-color/10 mt-2">{product?.category?.name}</span>
                                                                </div>
                                                                <div className="flex flex-row items-center justify-between w-full mt-1">
                                                                    <div className="flex flex-row items-center justify-start w-full mb-1.5 mt-1.5">
                                                                        <span className="text-[10px] text-[#6C757D] me-1 ">{t(`price_per_item`)}:</span>
                                                                        <div className="flex flex-row items-center gap-2.5">
                                                                            <div className="flex flex-row items-center gap-0.5">
                                                                                <span className="text-[#222222] text-[16px] font-bold">{product?.unit_price}<span className="text-[12px] text-[#222222]/70">{returnedData?.order?.currency_code}</span></span>
                                                                            </div>
                                                                            {product?.discount_price && <div className=" line-through decoration-[#DC3545] flex flex-row items-center">
                                                                                <span className="text-[12px] text-[#DC3545]">{product?.discount_price}{returnedData?.order?.currency_code}</span>
                                                                            </div>}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="absolute bottom-0 ps-[14px] rounded-b-[16px] pe-[11px] flex flex-row items-center w-full justify-between start-0 bg-[#F8F9FA] h-[45px] border-t-[1px] border-[#DDDDDD] border-dashed">
                                                            <div className="flex flex-row items-center">
                                                                <span className="text-[#6C757D] text-[10px] me-1 ">{t(`total`)}:</span>
                                                                <span className="text-[#222222] text-[16px] font-bold me-1.5">{product?.total}{returnedData?.order?.currency_code}</span>
                                                                {product?.discount_price && <div className="flex flex-row items-center gap-1 px-2 h-[28px] bg-[#FF743C]/10 rounded-full">
                                                                    <svg width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                        <path d="M16.4993 0.166504H1.49935C1.27834 0.166504 1.06637 0.254301 0.910093 0.410582C0.753813 0.566862 0.666016 0.778824 0.666016 0.999837V4.33317H1.41018C2.24018 4.33317 3.01018 4.90067 3.14352 5.71984C3.18428 5.95906 3.17232 6.20429 3.10847 6.43841C3.04461 6.67252 2.9304 6.88987 2.77382 7.07526C2.61724 7.26065 2.42206 7.40961 2.20193 7.51173C1.98179 7.61386 1.74202 7.66668 1.49935 7.6665H0.666016V10.9998C0.666016 11.2209 0.753813 11.4328 0.910093 11.5891C1.06637 11.7454 1.27834 11.8332 1.49935 11.8332H16.4993C16.7204 11.8332 16.9323 11.7454 17.0886 11.5891C17.2449 11.4328 17.3327 11.2209 17.3327 10.9998V7.6665H16.4993C16.2567 7.66668 16.0169 7.61386 15.7968 7.51173C15.5766 7.40961 15.3815 7.26065 15.2249 7.07526C15.0683 6.88987 14.9541 6.67252 14.8902 6.43841C14.8264 6.20429 14.8144 5.95906 14.8552 5.71984C14.9885 4.90067 15.7585 4.33317 16.5885 4.33317H17.3327V0.999837C17.3327 0.778824 17.2449 0.566862 17.0886 0.410582C16.9323 0.254301 16.7204 0.166504 16.4993 0.166504ZM6.49935 3.49984C6.72036 3.49984 6.93232 3.58764 7.0886 3.74392C7.24488 3.9002 7.33268 4.11216 7.33268 4.33317C7.33268 4.55418 7.24488 4.76615 7.0886 4.92243C6.93232 5.07871 6.72036 5.1665 6.49935 5.1665C6.27833 5.1665 6.06637 5.07871 5.91009 4.92243C5.75381 4.76615 5.66601 4.55418 5.66601 4.33317C5.66601 4.11216 5.75381 3.9002 5.91009 3.74392C6.06637 3.58764 6.27833 3.49984 6.49935 3.49984ZM5.83268 8.83317L10.8327 2.1665L12.166 3.1665L7.16601 9.83317L5.83268 8.83317ZM11.4993 8.49984C11.2783 8.49984 11.0664 8.41204 10.9101 8.25576C10.7538 8.09948 10.666 7.88752 10.666 7.6665C10.666 7.44549 10.7538 7.23353 10.9101 7.07725C11.0664 6.92097 11.2783 6.83317 11.4993 6.83317C11.7204 6.83317 11.9323 6.92097 12.0886 7.07725C12.2449 7.23353 12.3327 7.44549 12.3327 7.6665C12.3327 7.88752 12.2449 8.09948 12.0886 8.25576C11.9323 8.41204 11.7204 8.49984 11.4993 8.49984Z" fill="#FF743C" />
                                                                    </svg>
                                                                    <span className="text-[12px] text-[#FF743C] font-bold">{product?.discount_amount}{returnedData?.order?.currency_code}</span>
                                                                </div>}
                                                            </div>
                                                            <div className="px-[10px] py-[3px] rounded-full text-white bg-second-color font-semibold text-[12px]">
                                                                X{product?.quantity}
                                                            </div>
                                                        </div>
                                                    </div>
                                                )
                                            })}

                                        {/* {returnedData?.order?.coupon &&  */}
                                        {returnedData?.order?.coupon_code && <div className="w-[340px] h-[120px] flex flex-row relative mt-[14px] overflow-hidden mx-auto card-shadow bg-[#FF743C]" >
                                            <div className="w-[140px] h-full bg-[#fbeee8] absolute top-0 start-0">

                                            </div>
                                            <div className="flex flex-col items-center  absolute bottom-[2px] -left-[6px] gap-[5px]">
                                                {
                                                    Array.from({ length: 9 }).map((_, index) => (
                                                        <div key={index} className="w-[12px] h-[12px] bg-[#fff] rounded-full" />
                                                    ))
                                                }
                                            </div>
                                            <div className="flex flex-col items-center  absolute bottom-[2px] -right-[6px] gap-[5px]">
                                                {
                                                    Array.from({ length: 9 }).map((_, index) => (
                                                        <div key={index} className="w-[12px] h-[12px] bg-[#fff] rounded-full" />
                                                    ))
                                                }
                                            </div>
                                            <div className="w-[140px] h-full pe-[38px] ps-[25px] flex flex-col gap-[7.5px] items-center justify-center relative z-2">
                                                <img src={WebDetails?.platform_logo || "/images/logos/vendorX.png"} alt="Logo" className="w-[76px] h-[42px] " />
                                                <div className="flex flex-col items-center justify-center -mt-1">
                                                    <span className="font-bold text-[20px] ms-2 text-[#BFA36F]"><span className="text-[12px] font-semibold">{returnedData?.order?.currency_symbol}</span>{returnedData?.order?.discount_amount}</span>
                                                    <span className="text-[10px] text-[#BFA36F] -mt-1">{t(`discount_value`)}</span>
                                                </div>
                                            </div>
                                            <div className="w-[calc(100%-140px)] h-full ps-[25px] pe-[20px] flex flex-col justify-center relative z-2 items-center">
                                                <span className="text-[12px] text-white">{t(`extra_discount`)}</span>
                                                <span className="text-[14px] font-bold text-white mt-1.5">{returnedData?.order?.coupon_code}</span>
                                                <span className="text-[10px] text-white mt-1">{t(`discount_code`)}</span>
                                                <div className="border-t border-dashed border-white/50 flex flex-row items-center justify-between pt-1 mt-2.5 w-full">
                                                    <span className={`text-[10px] font-light text-white ${i18n?.language === 'en' ? '!text-[8px]' : ''}`}>{t(`discount`)} <span className={`${i18n?.language === 'en' ? '!text-[9px]' : ''} text-[12px] font-medium`}>{t(`coupon`)}</span></span>
                                                    <span className={`text-[10px] font-light text-nowrap text-white ${i18n?.language === 'en' ? '!text-[8px]' : ''}`}>{t(`type`)} <span className={`text-[12px] font-medium ${i18n?.language === 'en' ? '!text-[9px]' : ''}`}>{t(`fixed_amount`)}</span></span>
                                                </div>
                                            </div>
                                        </div>
                                        }
                                    </div>
                                </div>
                                <div className="mt-[24px] pt-[8px] border-t border-[#DDDDDD] border-dashed relative z-2">
                                    <div className=" bg-gradient-to-r from-second-color flex items-center justify-start h-[40px] rounded-[6px] ps-[12px] to-main-color w-full">
                                        <span className="text-[16px] font-medium text-white">{t(`account_summary`)}</span>
                                    </div>
                                    <div className="mt-[14px] bg-white border border-second-color w-full rounded-[10px] flex flex-col p-[14px] gap-[14px]">
                                        <div className="rounded-[10px]  p-[10px] flex flex-col items-center justify-center bg-gradient-to-r from-second-color to-main-color">
                                            <span className="font-bold ms-4 text-[34px] text-white">{returnedData?.order?.total}{returnedData?.order?.currency_symbol}</span>
                                            <span className="text-[14px] text-white -mt-1">{t(`cart.total_amount`)}</span>
                                            <span className="px-[20px] text-[14px] text-white mt-2 flex items-center h-[32px] bg-[#F9F1F4]/30 backdrop-blur-[30px] rounded-full">{t(`cart.total_saving`, { amount: (returnedData?.order?.subtotal - returnedData?.order?.total).toFixed(2) })}</span>
                                            <div className="w-full gap-[22px] h-fit bg-white flex flex-col px-[14px] pt-[32px] pb-[16px]  rounded-[10px] mt-[14px]">
                                                <div className="flex flex-row items-center justify-between w-full">
                                                    <span className="text-[13px]  text-[#222222]">{t(`cart.subtotal_before_discount`)}</span>
                                                    <span className="text-[14px] font-bold text-main-color" dir="ltr">{returnedData?.order?.subtotal}{returnedData?.order?.currency_symbol}</span>
                                                </div>
                                                <div className="flex flex-row items-center justify-between w-full">
                                                    <span className="text-[13px]  text-[#222222]">{t(`cart.product_discounts`)}</span>
                                                    <span className="text-[14px] font-bold text-[#28A745]" dir="ltr">-{returnedData?.order?.discount_amount}{returnedData?.order?.currency_symbol}</span>
                                                </div>
                                                <div className="flex flex-row items-center justify-between w-full">
                                                    <span className="text-[13px]  text-[#222222]">{t(`cart.subtotal_after_discount`)}</span>
                                                    <span className="text-[14px] font-bold text-main-color" dir="ltr">{returnedData?.order?.subtotal}{returnedData?.order?.currency_symbol}</span>
                                                </div>
                                                <div className="flex flex-row items-center justify-between w-full">
                                                    <span className="text-[13px]  text-[#222222]">{t(`cart.coupon_discount`)}</span>
                                                    <span className="text-[14px] font-bold text-[#28A745]" dir="ltr">-{returnedData?.order?.discount_amount}{returnedData?.order?.currency_symbol}</span>
                                                </div>
                                                <div className="flex flex-row items-center justify-between w-full">
                                                    <span className="text-[13px]  text-[#222222]">{t(`cart.shipping_fees`)}</span>
                                                    <span className="text-[14px] font-medium text-[#FF743C] px-[14px] rounded-full h-[30px] bg-[#FF743C]/20 flex items-center" >{returnedData?.order?.shipping_amount}{returnedData?.order?.currency_symbol}</span>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                            <PopupRightSide isOpen={isOpen} setIsOpen={setIsOpen} returnedData={returnedData} />
                        </div>
                    </MainLayout>
                </motion.div>
            )}
        </AnimatePresence>

    )
}
