import SmallOrderCardInSidebar from '../orders/smallOrderCardInSidebar'
import { useTranslation } from 'react-i18next';
import { motion } from "framer-motion";
export default function TrackOrderTabOne({ data }: any) {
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
                    <span className="bg-gradient-to-br from-second-color to-[#FFB88C] rounded-full w-[95px] h-[95px] flex items-center justify-center">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18.1228 32.302L9.82547 23.906L7 26.745L18.1228 38L42 13.8389L39.1944 11L18.1228 32.302Z" fill="white" />
                        </svg>
                    </span>
                    <span className="text-[33px] font-extrabold text-dark-text mt-[11px]">{i18n.language === 'ar' ? data?.order_logs[data?.order_logs?.length - 1]?.status_values?.name_ar : data?.order_logs[data?.order_logs?.length - 1]?.status_values?.name_en}</span>
                    <span className="text-[21px] text-[#666666] font-[400] text-center">{i18n.language === 'ar' ? data?.order_logs[data?.order_logs?.length - 1]?.status_values?.description_ar : data?.order_logs[data?.order_logs?.length - 1]?.status_values?.description_en}</span>
                </div>
            </div>

            <div className="w-[calc(100%-353px)] mt-[20px] flex flex-col ">
                <div className="flex items-center justify-between bg-gradient-to-br  from-[#17A2B8] to-[#20C997] rounded-[10px] px-[14px] py-[10px]">
                    <span className="text-[16px] font-bold text-[#FFFFFF]">{t(`product_details`)}</span>
                    <span className="text-[12px] font-bold text-[#FFFFFF]">{t(`item_count`, { count: 5 })}</span>
                </div>
                {/* Products */}
                <div className="py-3 bg-white  px-[20px] mt-[12px] h-[210px] flex items-center rounded-[24px] shadow-2xl">
                    <div className="flex flex-row gap-[20px] py-3 mt-[12px] items-center scrollbar max-w-full overflow-x-auto  ">
                        {
                            data?.order_products?.length > 0 && data?.order_products?.map((product: any, index: number) => <SmallOrderCardInSidebar isTrackPage key={index} product={product} currency={data?.currency_code} />)
                        }
                    </div>
                </div>
                <div className="flex items-center mt-6 justify-start bg-gradient-to-br from-[#17A2B8] to-[#20C997] rounded-[10px] px-[14px] py-[10px]">
                    <span className="text-[16px] font-bold text-[#FFFFFF]">{t('delivery_address')}</span>
                </div>
                {/* Phone and Address */}
                <div className="flex flex-row mt-3 border-[1px] border-[#E9ECEF] rounded-[12px]  p-4 gap-3 shadow-[0px_3.018181800842285px_9.054546356201172px_0px_rgba(0,0,0,0.10)]">
                    <div className="flex w-[307px] flex-row gap-3 py-[15px] px-[18px] bg-gradient-to-br from-[#17A2B8] to-[#20C997] rounded-[14px]">
                        <div className="rounded-xl shadow-[0px_3.018181800842285px_9.054546356201172px_0px_rgba(0,0,0,0.10)] backdrop-blur-sm flex items-center justify-center w-[36px] h-[36px] bg-white/[15%]">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path opacity="0.4" d="M8.8425 10.6575L6.39 13.11C6.12 12.87 5.8575 12.6225 5.6025 12.3675C4.83 11.5875 4.1325 10.77 3.51 9.915C2.895 9.06 2.4 8.205 2.04 7.3575C1.68 6.5025 1.5 5.685 1.5 4.905C1.5 4.395 1.59 3.9075 1.77 3.4575C1.95 3 2.235 2.58 2.6325 2.205C3.1125 1.7325 3.6375 1.5 4.1925 1.5C4.4025 1.5 4.6125 1.545 4.8 1.635C4.995 1.725 5.1675 1.86 5.3025 2.055L7.0425 4.5075C7.1775 4.695 7.275 4.8675 7.3425 5.0325C7.41 5.19 7.4475 5.3475 7.4475 5.49C7.4475 5.67 7.395 5.85 7.29 6.0225C7.1925 6.195 7.05 6.375 6.87 6.555L6.3 7.1475C6.2175 7.23 6.18 7.3275 6.18 7.4475C6.18 7.5075 6.1875 7.56 6.2025 7.62C6.225 7.68 6.2475 7.725 6.2625 7.77C6.3975 8.0175 6.63 8.34 6.96 8.73C7.2975 9.12 7.6575 9.5175 8.0475 9.915C8.3175 10.1775 8.58 10.4325 8.8425 10.6575Z" fill="white" />
                                <path d="M16.4775 13.7475C16.4775 13.9575 16.44 14.175 16.365 14.385C16.3425 14.445 16.32 14.505 16.29 14.565C16.1625 14.835 15.9975 15.09 15.78 15.33C15.4125 15.735 15.0075 16.0275 14.55 16.215C14.5425 16.215 14.535 16.2225 14.5275 16.2225C14.085 16.4025 13.605 16.5 13.0875 16.5C12.3225 16.5 11.505 16.32 10.6425 15.9525C9.77995 15.585 8.91745 15.09 8.06245 14.4675C7.76995 14.25 7.47745 14.0325 7.19995 13.8L9.65245 11.3475C9.86245 11.505 10.05 11.625 10.2075 11.7075C10.245 11.7225 10.29 11.745 10.3425 11.7675C10.4025 11.79 10.4625 11.7975 10.53 11.7975C10.6575 11.7975 10.755 11.7525 10.8375 11.67L11.4075 11.1075C11.595 10.92 11.775 10.7775 11.9475 10.6875C12.12 10.5825 12.2925 10.53 12.48 10.53C12.6225 10.53 12.7725 10.56 12.9375 10.6275C13.1025 10.695 13.275 10.7925 13.4625 10.92L15.945 12.6825C16.14 12.8175 16.275 12.975 16.3575 13.1625C16.4325 13.35 16.4775 13.5375 16.4775 13.7475Z" fill="white" />
                            </svg>
                        </div>
                        <div className="flex flex-col gap-0.5">
                            <span className="text-[10px] font-bold text-white">{t('phone_number')} </span>
                            <span className="text-[13px] font-normal text-white" dir="ltr">+{data?.customer_phone}</span>
                        </div>
                    </div>
                    <div className="flex flex-row w-[calc(100%-319px)] gap-3 py-[15px] px-[18px] bg-gradient-to-br from-[#17A2B8] to-[#20C997] rounded-[14px]">
                        <div className="rounded-xl shadow-[0px_3.018181800842285px_9.054546356201172px_0px_rgba(0,0,0,0.10)] backdrop-blur-sm flex items-center justify-center w-[36px] h-[36px] bg-white/[15%]">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22 22.75H2C1.59 22.75 1.25 22.41 1.25 22C1.25 21.59 1.59 21.25 2 21.25H22C22.41 21.25 22.75 21.59 22.75 22C22.75 22.41 22.41 22.75 22 22.75Z" fill="white" />
                                <path opacity="0.4" d="M21 9.98017V22.0002H2.94995L2.99995 9.97016C2.99995 9.36016 3.27995 8.78022 3.76995 8.40022L10.77 2.96021C11.49 2.39021 12.5099 2.39021 13.2299 2.96021L14.57 4.00019L19 7.4402L20.23 8.40022C20.72 8.78022 21 9.36017 21 9.98017Z" fill="white" />
                                <path d="M13 17H11C10.17 17 9.5 17.67 9.5 18.5V22H14.5V18.5C14.5 17.67 13.83 17 13 17Z" fill="white" />
                                <path d="M9.5 13.75H7.5C6.95 13.75 6.5 13.3 6.5 12.75V11.25C6.5 10.7 6.95 10.25 7.5 10.25H9.5C10.05 10.25 10.5 10.7 10.5 11.25V12.75C10.5 13.3 10.05 13.75 9.5 13.75Z" fill="white" />
                                <path d="M16.5 13.75H14.5C13.95 13.75 13.5 13.3 13.5 12.75V11.25C13.5 10.7 13.95 10.25 14.5 10.25H16.5C17.05 10.25 17.5 10.7 17.5 11.25V12.75C17.5 13.3 17.05 13.75 16.5 13.75Z" fill="white" />
                                <path d="M19.0001 7.44L14.5701 4H17.9801C18.5301 4 18.9801 4.43999 18.9801 4.98999L19.0001 7.44Z" fill="white" />
                            </svg>
                        </div>
                        <div className="flex flex-col gap-0.5">
                            <span className="text-[10px] font-bold text-white">{t('detailed_address')} </span>
                            <span className="text-[13px] font-normal text-white">{data?.full_address}</span>
                        </div>
                    </div>
                </div>
                {data?.coupon && <div className="flex flex-col h-[156px] mt-[24px] items-center justify-center w-full rounded-[25px]  overflow-hidden relative bg-gradient-to-r from-main-color to-[#FF9A5C]">
                    <div className="w-[2502px] h-[853px] bg-main-color  absolute circleSettingProfile -top-68 -end-[300px] z-2 rotate-[5deg]" />
                    <div className="w-[1892px] h-[1253px] bg-[#fff]/10 absolute circleSettingProfile2 -top-96 -end-[220px] z-1 rotate-[35deg]" />

                    <div className="font-bold text-[16px] text-white relative z-[3]">
                        <span className="absolute top-[-10px] right-[-30px]">
                            <svg width="30" height="35" viewBox="0 0 30 35" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M17.7452 28.6891C17.6153 29.0448 17.8091 29.4364 18.1604 29.5585L18.2329 29.5793C19.4107 29.8489 21.4584 30.3512 22.9095 30.8935L23.1935 31.007C24.4318 31.538 25.7683 32.5296 26.6619 33.2572L27.0411 33.571C27.3111 33.7992 27.6969 33.8073 27.9627 33.6068L28.0686 33.5077C28.3134 33.2271 28.2922 32.813 28.0325 32.5654L27.9772 32.5176C26.9264 31.7107 24.9418 30.2759 23.4644 29.7227L22.8533 29.5058C21.7902 29.1459 20.5342 28.7997 19.5393 28.5424L18.5004 28.2813C18.1821 28.2036 17.8587 28.3785 17.7452 28.6891Z" fill="white" stroke="white" strokeWidth="0.33768" />
                                <path d="M18.4392 24.5443C18.5353 24.9228 18.948 25.1276 19.3154 24.996L19.3881 24.965C20.0309 24.6481 20.9041 24.2552 21.6202 24.0694L21.7613 24.0379C22.3859 23.9179 23.1568 24.0238 23.8004 24.1689L24.0869 24.2378C24.4955 24.3421 24.9051 24.0557 24.9449 23.6683L24.9481 23.5898C24.9416 23.3608 24.808 23.1639 24.6101 23.0792L24.522 23.0496C24.1233 22.9552 23.5501 22.8358 22.9658 22.7691C22.3768 22.702 21.7947 22.6909 21.3699 22.8006L21.046 22.8937C20.4897 23.0677 19.8631 23.3289 19.3375 23.5658L18.766 23.831C18.502 23.9577 18.366 24.2557 18.4392 24.5443Z" fill="white" stroke="white" strokeWidth="0.33768" />
                                <path d="M19.7558 14.3428C19.9703 14.6692 20.4263 14.7265 20.7295 14.4805L20.7879 14.4272C21.2899 13.9148 21.9843 13.2544 22.5984 12.8418L22.7211 12.7653C23.2705 12.4453 24.0317 12.2906 24.6858 12.2151L24.9784 12.1856C25.3977 12.1492 25.69 11.7428 25.6006 11.3631L25.578 11.2877C25.4969 11.0733 25.3066 10.9311 25.0923 10.9164L24.9995 10.9175C24.5929 10.96 24.0135 11.0366 23.441 11.1667C22.8639 11.2978 22.3116 11.4799 21.9472 11.7241L21.6723 11.9193C21.2051 12.2678 20.6999 12.7222 20.2821 13.12L19.8303 13.5599C19.6229 13.767 19.5923 14.094 19.7558 14.3428Z" fill="white" stroke="white" strokeWidth="0.33768" />
                                <path d="M1 1.5C1 1.5 6.46226 3.17276 7.31707 6.09574C7.70899 7.43586 8.64829 9.23755 7.31707 9.67021C6.43413 9.95718 5.26829 9.5 5.09756 8.81915C4.60574 6.85784 7.69188 6.21291 9.70732 6.43617C12.7805 6.7766 14.5244 7.51607 16.5366 9.67021C20.8101 14.2451 14.1463 25.5 14.1463 25.5C14.1463 25.5 18.6498 20.1832 22.1707 17.5C24.6694 15.5958 29 13.2447 29 13.2447" stroke="white" strokeWidth="1.35072" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>

                        </span>
                        <span>{t(`additional_discount`)}</span>
                        <span className="absolute bottom-[-10px] left-[-30px]">
                            <svg width="30" height="35" viewBox="0 0 30 35" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12.2548 6.31086C12.3847 5.95517 12.1909 5.56365 11.8396 5.44154L11.7671 5.42072C10.5893 5.15112 8.54163 4.64877 7.09047 4.10647L6.8065 3.99303C5.56824 3.46203 4.2317 2.4704 3.33808 1.74279L2.9589 1.42905C2.68891 1.20082 2.30305 1.1927 2.03728 1.39317L1.9314 1.49225C1.68661 1.77292 1.70777 2.18703 1.96746 2.43461L2.02277 2.48239C3.07365 3.2893 5.05823 4.72407 6.53562 5.27729L7.1467 5.49422C8.20978 5.85411 9.46577 6.20033 10.4607 6.45761L11.4996 6.71872C11.8179 6.79641 12.1413 6.6215 12.2548 6.31086Z" fill="white" stroke="white" strokeWidth="0.33768" />
                                <path d="M11.5608 10.4557C11.4647 10.0772 11.052 9.87237 10.6846 10.004L10.6119 10.035C9.96913 10.3519 9.09589 10.7448 8.3798 10.9306L8.2387 10.9621C7.61414 11.0821 6.84325 10.9762 6.1996 10.8311L5.91311 10.7622C5.50448 10.6579 5.09492 10.9443 5.05513 11.3317L5.05188 11.4102C5.05839 11.6392 5.19196 11.8361 5.38993 11.9208L5.47804 11.9504C5.87668 12.0448 6.4499 12.1642 7.03418 12.2309C7.62317 12.298 8.20532 12.3091 8.63008 12.1994L8.95405 12.1063C9.51026 11.9323 10.1369 11.6711 10.6625 11.4342L11.234 11.169C11.498 11.0423 11.634 10.7443 11.5608 10.4557Z" fill="white" stroke="white" strokeWidth="0.33768" />
                                <path d="M10.2442 20.6572C10.0297 20.3308 9.57368 20.2735 9.27053 20.5195L9.2121 20.5728C8.71005 21.0852 8.01565 21.7456 7.40155 22.1582L7.27889 22.2347C6.72952 22.5547 5.96829 22.7094 5.31415 22.7849L5.02156 22.8144C4.60229 22.8508 4.31004 23.2572 4.39936 23.6369L4.422 23.7123C4.50307 23.9267 4.69345 24.0689 4.90775 24.0836L5.00048 24.0825C5.4071 24.04 5.98645 23.9634 6.55896 23.8333C7.13608 23.7022 7.68837 23.5201 8.05279 23.2759L8.32765 23.0807C8.79495 22.7322 9.30008 22.2778 9.71789 21.88L10.1697 21.4401C10.3771 21.233 10.4077 20.906 10.2442 20.6572Z" fill="white" stroke="white" strokeWidth="0.33768" />
                                <path d="M29 33.5C29 33.5 23.5377 31.8272 22.6829 28.9043C22.291 27.5641 21.3517 25.7625 22.6829 25.3298C23.5659 25.0428 24.7317 25.5 24.9024 26.1809C25.3943 28.1422 22.3081 28.7871 20.2927 28.5638C17.2195 28.2234 15.4756 27.4839 13.4634 25.3298C9.18989 20.7549 15.8537 9.5 15.8537 9.5C15.8537 9.5 11.3502 14.8168 7.82927 17.5C5.33062 19.4042 1 21.7553 1 21.7553" stroke="white" strokeWidth="1.35072" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                    </div>
                    <div className="grid grid-cols-4 mt-6  relative z-[3] w-full max-w-[849px] h-[71px] gap-[15px] ">
                        <div className="bg-white/15 border-[1px] border-white/20 rounded-[12px] backdrop-blur-sm flex flex-col gap-2 items-center justify-center">
                            <span className="text-[12px] font-[400] text-white">{t(`value`)}</span>
                            <span className="text-[19px] font-bold text-white">50 ج.م</span>
                        </div>
                        <div className="bg-white/15 border-[1px] border-white/20 rounded-[12px] backdrop-blur-sm flex flex-col gap-2 items-center justify-center">
                            <span className="text-[12px] font-[400] text-white">{t(`discount_type`)}</span>
                            <span className="text-[19px] font-bold text-white">كوبون</span>
                        </div>
                        <div className="bg-white/15 border-[1px] border-white/20 rounded-[12px] backdrop-blur-sm flex flex-col gap-2 items-center justify-center">
                            <span className="text-[12px] font-[400] text-white">{t(`type`)}</span>
                            <span className="text-[19px] font-bold text-white">مبلغ ثابت</span>
                        </div>
                        <div className="bg-white/15 border-[1px] border-white/20 rounded-[12px] backdrop-blur-sm flex flex-col gap-2 items-center justify-center">
                            <span className="text-[12px] font-[400] text-white">{t(`code`)}</span>
                            <span className="text-[19px] font-bold text-white">SAVE50</span>
                        </div>
                    </div>
                </div>}
                {/* Summary of Money */}
                <div className="">
                    <div className="flex items-center mt-4 justify-start bg-gradient-to-br from-[#17A2B8] to-[#20C997] rounded-[10px] px-[14px] py-[10px]">
                        <span className="text-[16px] font-bold text-[#FFFFFF]">{t('summary')}</span>
                    </div>
                    <div className="flex flex-col rounded-t-[12px]  p-[15px] shadow-2xl">
                        <div className="flex flex-row items-center justify-between py-[11px] border-b-[1px] border-[#E9ECEF]">
                            <span className="text-[13px] font-[400] text-[#6C757D]">{t('subtotal')}</span>
                            <span className="text-[13px] font-bold text-[#2C3E50]">{data?.total}{data?.currency_code}</span>
                        </div>
                        <div className="flex flex-row items-center justify-between py-[11px] border-b-[1px] border-[#E9ECEF]">
                            <span className="text-[13px] font-[400] text-[#6C757D]">{t('product_discounts')}</span>
                            <span className="text-[13px] font-bold text-[#28A745]">{data?.discount_amount}{data?.currency_code}</span>
                        </div>
                        <div className="flex flex-row items-center justify-between py-[11px] border-b-[1px] border-[#E9ECEF]">
                            <span className="text-[13px] font-[400] text-[#6C757D]">{t('total_after_discounts')}</span>
                            <span className="text-[13px] font-bold text-[#2C3E50]">{data?.subtotal}{data?.currency_code}</span>
                        </div>
                        <div className="flex flex-row items-center justify-between py-[11px] border-b-[1px] border-[#E9ECEF]">
                            <span className="text-[13px] font-[400] text-[#6C757D]">{t('coupon_discount')}</span>
                            <span className="text-[13px] font-bold text-[#28A745]">{data?.coupon?.price || 0}{data?.currency_code}</span>
                        </div>
                        <div className="flex flex-row items-center justify-between py-[11px]">
                            <span className="text-[13px] font-[400] text-[#6C757D]">{t('shipping_fee')}</span>
                            <span className="text-[13px] font-bold text-[#2C3E50]">{data?.shipping_amount}{data?.currency_code}</span>
                        </div>
                    </div>
                    <div className="bg-gradient-to-br flex flex-col items-center justify-center from-[#17A2B8] to-[#20C997] rounded-b-[20px] px-[18px] py-[22px]">
                        <span className="font-bold text-[16px] text-white">{t('total_final')}</span>
                        <span className="font-extrabold text-[32px] text-white mt-2">{+(data?.total) + +(data?.shipping_amount)}{data?.currency_code}</span>
                        {data?.discount_price && <span className="font-[400] text-[12px] text-white rounded-full px-[20px] py-[10px] bg-white/20 mt-2.5">{t('total_savings')}:  {data?.discount_amount}{data?.currency_code}🎉</span>}
                        <button className="mt-4 h-[48px] flex flex-row justify-center w-fit px-[70px] items-center gap-[8px] text-[16px] text-[#fff]  bg-gradient-to-br from-second-color via-[#F7931E] to-[#F7931E]  font-bold rounded-[15px]  transition-colors duration-300">
                            <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M19.1899 11.5298C18.6199 11.3798 17.9499 11.2998 17.1499 11.2998C16.0399 11.2998 15.6299 11.5698 15.0599 11.9998C15.0299 12.0198 14.9999 12.0498 14.9699 12.0798L14.0199 13.0898C13.2299 13.9398 11.7799 13.9398 10.9799 13.0898L10.0299 12.0898C9.99993 12.0498 9.96993 12.0198 9.93993 11.9998C9.35993 11.5698 8.94993 11.2998 7.84993 11.2998C7.04993 11.2998 6.37993 11.3698 5.80993 11.5298C3.42993 12.1698 3.42993 14.0598 3.42993 15.7198V16.6498C3.42993 19.1598 3.42993 21.9998 8.77993 21.9998H16.2199C19.7699 21.9998 21.5699 20.1998 21.5699 16.6498V15.7198C21.5699 14.0598 21.5699 12.1698 19.1899 11.5298Z" fill="white" />
                                <path opacity="0.4" d="M15.29 2H9.71004C5.29004 2 5.29004 4.35 5.29004 6.42V12.21C5.29004 12.43 5.39004 12.63 5.56004 12.76C5.73004 12.89 5.96004 12.94 6.17004 12.88C6.62004 12.76 7.18004 12.7 7.85004 12.7C8.52004 12.7 8.66004 12.78 9.06004 13.08L9.97004 14.04C10.62 14.74 11.55 15.14 12.51 15.14C13.47 15.14 14.39 14.74 15.05 14.04L15.96 13.08C16.36 12.78 16.5 12.7 17.17 12.7C17.84 12.7 18.4 12.76 18.85 12.88C19.06 12.94 19.28 12.89 19.46 12.76C19.63 12.63 19.73 12.42 19.73 12.21V6.42C19.71 4.35 19.71 2 15.29 2Z" fill="white" />
                                <path d="M14.05 9.90977H10.95C10.56 9.90977 10.25 9.59977 10.25 9.20977C10.25 8.81977 10.56 8.50977 10.95 8.50977H14.05C14.44 8.50977 14.75 8.81977 14.75 9.20977C14.75 9.58977 14.43 9.90977 14.05 9.90977Z" fill="white" />
                                <path d="M14.83 7.12021H10.17C9.77997 7.12021 9.46997 6.81022 9.46997 6.42022C9.46997 6.03022 9.77997 5.72021 10.17 5.72021H14.82C15.21 5.72021 15.52 6.03022 15.52 6.42022C15.52 6.80022 15.21 7.12021 14.83 7.12021Z" fill="white" />
                            </svg>
                            {t('download_invoice')}
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
