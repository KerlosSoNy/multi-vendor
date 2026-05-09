import { motion } from "framer-motion";
import TrackMapCard from "./TrackMapCard";
import TrackBannarCard from "./TrackBannarCard";
import { useTranslation } from "react-i18next";

export default function TrackOrderTabTwo() {
    const { t, i18n } = useTranslation('', { keyPrefix: 'orders' });

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-row gap-[20px] h-full mt-[34px] bg-white/[68%] rounded-[24px]">
            <div className="w-[333px] shrink-0  flex flex-col items-center justify-center relative rounded-[24px] overflow-hidden">
                <img src="/images/settings/rightFrame.png" alt="Frame" className="absolute top-0 left-0 w-full h-full" />
                <div className="flex flex-col items-center justify-center max-w-[301px] relative z-[3]">
                    <span className="bg-gradient-to-br from-main-color to-[#FFB88C] rounded-full w-[95px] h-[95px] flex items-center justify-center">
                        <img src="/images/icons/whiteTruck.svg" alt="Truck Icon" />
                    </span>
                    <span className={` font-extrabold text-third-color mt-[11px] text-center`}>{t(`on_the_way`)}</span>
                    <span className="text-[21px] text-[#666666] font-[400] text-center">{t(`order_shipped`)}</span>
                </div>
            </div>
            <div className="w-[calc(100%-353px)] mt-[20px] flex flex-col ">
                <div className="flex items-center justify-between bg-gradient-to-br  from-[#17A2B8] to-[#20C997] rounded-[10px] px-[14px] py-[10px]">
                    <span className="text-[16px] font-bold text-[#FFFFFF]">{t(`product_details`)}</span>
                    <span className="text-[12px] font-bold text-[#FFFFFF]">{t(`item_count`, { count: 5 })}</span>
                </div>
                <div className="border-[1px] border-[#E9ECEF] rounded-[12px] mt-[14px] pt-[13px] px-[15px] pb-[29px] gap-3 shadow-[0px_3.018181800842285px_9.054546356201172px_0px_rgba(0,0,0,0.10)]">
                    <div className="flex flex-row h-[156px]  items-center justify-center w-full rounded-[15px]  overflow-hidden relative bg-gradient-to-r from-second-color to-[#F7931E]">
                        <div className="w-[2252px] h-[853px] bg-main-color  absolute circleSettingProfile -top-68 -end-[250px] z-2 rotate-[5deg]" />
                        <div className="w-[1892px] h-[1253px] bg-[#fff]/10 absolute circleSettingProfile2 -top-96 -end-[220px] z-1 rotate-[35deg]" />

                        <div className="relative z-[2] w-[70px] h-[70px] rounded-[20px] border-[1px] border-white/30 bg-white/20 flex items-center justify-center backdrop-blur-[10px]">
                            <img src="/images/icons/box.png" alt="Box Icon" />
                        </div>
                        <div className="flex flex-col relative z-[2] ms-5">
                            <span className={`font-bold text-white  ${i18n.language === "en" ? "text-[22px]" : "text-[24px]"}`}>{t(`track_your_shipment`)}</span>
                            <span className="font-[400] text-[16px] mt-[5px] text-white w-fit px-4 rounded-[12px] py-[9px] border-[1px] border-white/30 bg-white/20">ARX-2025-0642-EG</span>
                        </div>
                        <div className={`grid grid-cols-3   relative z-[3] w-full  h-[110px] gap-[15px] ms-[25px] ${i18n.language === "en" ? "max-w-[583px]" : "max-w-[633px]"}  `}>
                            <div className="bg-white/15 border-[1px] border-white/20 rounded-[12px] backdrop-blur-sm flex flex-col gap-2 items-center justify-center">
                                <span className={`${i18n.language === "en" ? "text-[16px]" : "text-[20px]"} font-[400] text-white`}>{t(`total_products`)}</span>
                                <span className="text-[19px] font-bold text-white">4 {t(`product`)}</span>
                            </div>
                            <div className="bg-white/15 border-[1px] border-white/20 rounded-[12px] backdrop-blur-sm flex flex-col gap-2 items-center justify-center">
                                <span className={`${i18n.language === "en" ? "text-[16px]" : "text-[20px]"}  font-[400] text-white`}>{t(`shipped`)}</span>
                                <span className="text-[19px] font-bold text-white">2 {t(`product`)}</span>
                            </div>
                            <div className="bg-white/15 border-[1px] border-white/20 rounded-[12px] backdrop-blur-sm flex flex-col gap-2 items-center justify-center">
                                <span className={`${i18n.language === "en" ? "text-[16px]" : "text-[20px]"}  font-[400] text-white`}>{t(`preparing`)}</span>
                                <span className="text-[19px] font-bold text-white">2 {t(`product`)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-row h-[198px] gap-[14px] relative z-[3] mt-[18px]">
                    <TrackBannarCard isDelivered />
                    <div className="h-[198px] w-[311px] flex flex-col items-center justify-center bg-gradient-to-r from-[#02C2C3] to-[#0574CE]/[63%] rounded-[24px]">
                        <div className="relative z-[2] w-[70px] h-[70px] rounded-[20px] border-[1px] border-white/30 bg-white/20 flex items-center justify-center backdrop-blur-[10px]">
                            <img src="/images/icons/box3.png" alt="Box Icon" />
                        </div>
                        <span className={`font-bold  text-white mt-[12px] ${i18n.language === "en" ? "text-[20px]" : "text-[24px]"}`}>{t(`total_operations`)}</span>
                        <span className="px-[15px] py-[9px] rounded-[12px] bg-white/25 border-[1px] border-white/20 mt-1.5 font-bold text-[16px] text-white">{t(`operations_count`, { count: 4 })}</span>
                    </div>
                </div>
                <div className="flex flex-col items-center mt-[33px]">
                    <span className="font-extrabold text-[48px] text-[#42A5F5]">{t(`shipping_journey`)}</span>
                    <span className="text-[#7F8C8D] text-[19px] font-[400] mt-0.5">{t(`track_order_path`)}</span>
                    <div className="flex flex-row mt-[32px]">
                        <div className="flex flex-col gap-[98px] pt-[177px]">
                            <TrackMapCard isDelivered number={2} />
                            <TrackMapCard number={4} isDelivered />
                        </div>
                        <div className="h-full flex flex-col items-center mx-[62px] py-2">
                            <div className="w-[2px] h-full bg-[#02C2C3]" />
                            <div className="w-[90px] h-[90px] bg-[#10B981]/10 p-2.5 rounded-full shrink-0">
                                <div className="w-full flex items-center justify-center h-full rounded-full bg-gradient-to-br from-[#10B981] to-[#059669]">
                                    <svg width="49" height="49" viewBox="0 0 49 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M10.7544 24.5L20.7544 34.5L40.7544 14.5" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </div>
                            <div className="w-[2px] h-full bg-[#02C2C3]" />
                            <div className="w-[90px] h-[90px] bg-[#10B981]/10 p-2.5 rounded-full shrink-0">
                                <div className="w-full h-full flex items-center justify-center rounded-full bg-gradient-to-br from-[#10B981] to-[#059669]">
                                    <img src="/images/icons/truck-fast.png" alt="Truck Icon" />
                                </div>
                            </div>
                            <div className="w-[2px] h-full bg-[#02C2C3]" />
                            <div className="w-[90px] h-[90px] bg-[#10B981]/10 p-2.5 rounded-full shrink-0">
                                <div className="w-full h-full flex items-center justify-center rounded-full bg-gradient-to-br from-[#10B981] to-[#059669]">
                                    <img src="/images/icons/truck-fast2.png" alt="Truck Icon" />
                                </div>
                            </div>
                            <div className="w-[2px] h-full bg-[#02C2C3]" />
                            <div className="w-[90px] h-[90px] bg-[#FF8A65]/10 p-2.5 rounded-full shrink-0">
                                <div className="w-full h-full flex items-center justify-center rounded-full bg-gradient-to-br from-[#FF8A65] to-main-color">
                                    <img src="/images/icons/gift-box3.png" alt="Truck Icon" />
                                </div>
                            </div>
                            <div className="w-[2px] h-full bg-[#F0F0F0]" />
                        </div>
                        <div className="flex flex-col gap-[98px]">
                            <TrackMapCard isDelivered number={1} />
                            <TrackMapCard number={3} />
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
