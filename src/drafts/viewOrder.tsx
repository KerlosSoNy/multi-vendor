import { Link, useLocation, useParams } from "react-router";
import MainLayout from "../layouts/mainLayout";
import SmallOrderCardInSidebar from "../components/orders/smallOrderCardInSidebar";
import MainOrderCard from "../components/orders/mainOrderCard";
import { useTranslation } from "react-i18next";
import { HttpMethod, useMultiApi } from "../utils/hooks/useMultiApi";
import { useEffect } from "react";

export default function ViewOrder() {
    const location = useLocation();
    const { t, i18n } = useTranslation('', { keyPrefix: 'orders' });
    const { id } = useParams();
    const {
        returnedData,
        fetchData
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
    return (
        <MainLayout>
            <div className="flex flex-col w-full h-full px-[34px] pt-[21px] pb-[89px]">
                <div className="flex flex-row items-center shadow-[0px_2px_4px_0px_rgba(0,0,0,0.05)] rounded-[8px] bg-white px-[20px] py-[16px] text-[14px] text-[#666666] font-[400]">
                    <Link to="/settings" className="mx-0.5">{t('settings')}</Link>
                    /
                    <Link to="/settings/orders" className="mx-0.5">{t('my_orders')}</Link>
                    /
                    <span className="font-bold mx-0.5">{returnedData?.order?.order_number}</span>
                </div>
                <div className="flex flex-row gap-[23px] mt-[11px]">
                    {/* Right Side */}
                    <div className="flex flex-col w-full">
                        <div className="flex flex-col h-[275px] items-center justify-center w-full rounded-[25px] overflow-hidden relative bg-gradient-to-r from-main-color to-third-color">
                            <div className="w-[1602px] h-[853px] bg-main-color  absolute circleSettingProfile -top-52 -end-[800px] z-2 rotate-[30deg]" />
                            <div className="w-[892px] h-[1253px] bg-[#fff]/10 absolute circleSettingProfile2 -top-96 -end-[450px] z-1 -rotate-[75deg]" />

                            <span className="font-bold text-[33px] text-white">{t('order_details')}</span>

                            <div className="grid grid-cols-2 mt-7 bg-white relative z-[3] w-full max-w-[629px] h-[68px] rounded-[18px] p-[9px]">
                                <Link to={`/orders/${id}/details`} className={`text-[17px] flex items-center justify-center font-[400] rounded-[13px] ${location.pathname.includes("/details") ? "text-white bg-gradient-to-br from-main-color to-third-color" : "text-[#64748B]"}`}>
                                    {t('order_log')}
                                </Link>
                                <Link to={`/orders/${id}/tracking`} className={`text-[17px] flex items-center justify-center font-[400] rounded-[13px] ${location.pathname.includes("/tracking") ? "text-white bg-gradient-to-br from-main-color to-third-color" : "text-[#64748B]"}`}>
                                    {t('track_order')}
                                </Link>
                            </div>
                            <div className="grid grid-cols-4 mt-7  relative z-[3] w-full max-w-[651px] h-[53px] gap-[15px] ">
                                <div className="bg-white/15 border-[1px] border-white/20 rounded-[12px] backdrop-blur-sm flex flex-col gap-2 items-center justify-center">
                                    <span className="text-[10px] font-[400] text-white">{t('order_number')}</span>
                                    <span className="text-[14px] font-bold text-white">{returnedData?.order?.order_number}</span>
                                </div>
                                <div className="bg-white/15 border-[1px] border-white/20 rounded-[12px] backdrop-blur-sm flex flex-col gap-2 items-center justify-center">
                                    <span className="text-[10px] font-[400] text-white">{t('order_date')}</span>
                                    <span className="text-[14px] font-bold text-white">{returnedData?.order?.created_at?.split(" ")[0]}</span>
                                </div>
                                <div className="bg-white/15 border-[1px] border-white/20 rounded-[12px] backdrop-blur-sm flex flex-col gap-2 items-center justify-center">
                                    <span className="text-[10px] font-[400] text-white">{t('delivery_date')}</span>
                                    <span className="text-[14px] font-bold text-white">{t(`indefinite`)}</span>
                                </div>
                                <div className="bg-white/15 border-[1px] border-white/20 rounded-[12px] backdrop-blur-sm flex flex-col gap-2 items-center justify-center">
                                    <span className="text-[10px] font-[400] text-white">{t('order_status')}</span>
                                    <span className="text-[14px] font-bold text-white">{returnedData?.order?.shippment_status}</span>
                                </div>
                            </div>
                        </div>
                        <div className="mt-[27px] flex flex-col bg-white rounded-[20px] shadow-lg pt-[30px]">
                            <div className="flex flex-row items-center justify-between h-[70px] w-[calc(100%-30px)] px-[20px] border-b-[2px] border-main-color">
                                <span className="font-bold text-[24px] text-[#1E293B]"> {t('products_ordered')}</span>
                                <span className="rounded-full text-[14px] text-[#7F8C8D] bg-[#F8F9FA] h-[36px] px-[15px] flex items-center justify-center"> {returnedData?.order?.order_products?.length} {t('product')}</span>
                            </div>
                            <div className="grid grid-cols-2 3xl:grid-cols-3 mt-5 gap-[35px] px-[11px] pb-[24px]">
                                {
                                    returnedData?.order?.order_products?.map((product: any, index: number) => (
                                        <MainOrderCard key={index} color={index} product={product} currency={returnedData?.order?.currency_code} />
                                    ))
                                }
                            </div>
                        </div>
                    </div>
                    {/* Left Side */}
                    <div className="flex flex-col w-[400px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.10)] shrink-0 rounded-[20px]">
                        <div className="flex flex-row items-center justify-center relative overflow-hidden z-[1] bg-main-color rounded-t-[20px] h-[63px]">
                            <div className="w-[1602px] h-[853px] bg-[#fff]/14  absolute circleSettingProfile -top-60 -end-[900px] z-2 rotate-[30deg]" />
                            <div className="w-[892px] h-[1253px] bg-[#fff]/10 absolute circleSettingProfile2 -top-102 -end-[550px] z-1 -rotate-[75deg]" />
                            <div className="w-[20px] h-[20px] rounded-full bg-white absolute top-1/2 -translate-y-1/2 mt-1 -start-[10px]" />
                            <div className="w-[20px] h-[20px] rounded-full bg-white absolute top-1/2 -translate-y-1/2 mt-1 -end-[10px]" />
                            <span className="text-white font-bold text-[18px]">{t('order_details')}</span>
                        </div>
                        <div className="flex flex-col px-[18px] py-[16px]">
                            <div className="flex items-center justify-start bg-gradient-to-br from-[#17A2B8] to-[#20C997] rounded-[10px] px-[14px] py-[10px]">
                                <span className="text-[16px] font-bold text-[#FFFFFF]">{t('delivery_address')}</span>
                            </div>
                            <div className="flex flex-col mt-3 border-[1px] border-[#E9ECEF] rounded-[12px] p-4 gap-4 shadow-[0px_3.018181800842285px_9.054546356201172px_0px_rgba(0,0,0,0.10)]">
                                <div className="flex flex-col gap-[11px] rounded-[8px] bg-[#F8F9FA] border-[1px] border-[#E9ECEF] px-[11px] py-[14px]">
                                    <span className="text-[10px] font-bold text-[#6C757D]">{t('detailed_address')}</span>
                                    <span className="text-[13px] font-bold text-[#2C3E50]">{returnedData?.order?.full_address}</span>
                                </div>
                                <div className="flex flex-row gap-3 py-[15px] px-[18px] bg-gradient-to-br from-[#42A5F5] to-second-color rounded-[14px]">
                                    <div className="rounded-xl shadow-[0px_3.018181800842285px_9.054546356201172px_0px_rgba(0,0,0,0.10)] backdrop-blur-sm flex items-center justify-center w-[36px] h-[36px] bg-white/[15%]">
                                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path opacity="0.4" d="M8.8425 10.6575L6.39 13.11C6.12 12.87 5.8575 12.6225 5.6025 12.3675C4.83 11.5875 4.1325 10.77 3.51 9.915C2.895 9.06 2.4 8.205 2.04 7.3575C1.68 6.5025 1.5 5.685 1.5 4.905C1.5 4.395 1.59 3.9075 1.77 3.4575C1.95 3 2.235 2.58 2.6325 2.205C3.1125 1.7325 3.6375 1.5 4.1925 1.5C4.4025 1.5 4.6125 1.545 4.8 1.635C4.995 1.725 5.1675 1.86 5.3025 2.055L7.0425 4.5075C7.1775 4.695 7.275 4.8675 7.3425 5.0325C7.41 5.19 7.4475 5.3475 7.4475 5.49C7.4475 5.67 7.395 5.85 7.29 6.0225C7.1925 6.195 7.05 6.375 6.87 6.555L6.3 7.1475C6.2175 7.23 6.18 7.3275 6.18 7.4475C6.18 7.5075 6.1875 7.56 6.2025 7.62C6.225 7.68 6.2475 7.725 6.2625 7.77C6.3975 8.0175 6.63 8.34 6.96 8.73C7.2975 9.12 7.6575 9.5175 8.0475 9.915C8.3175 10.1775 8.58 10.4325 8.8425 10.6575Z" fill="white" />
                                            <path d="M16.4775 13.7475C16.4775 13.9575 16.44 14.175 16.365 14.385C16.3425 14.445 16.32 14.505 16.29 14.565C16.1625 14.835 15.9975 15.09 15.78 15.33C15.4125 15.735 15.0075 16.0275 14.55 16.215C14.5425 16.215 14.535 16.2225 14.5275 16.2225C14.085 16.4025 13.605 16.5 13.0875 16.5C12.3225 16.5 11.505 16.32 10.6425 15.9525C9.77995 15.585 8.91745 15.09 8.06245 14.4675C7.76995 14.25 7.47745 14.0325 7.19995 13.8L9.65245 11.3475C9.86245 11.505 10.05 11.625 10.2075 11.7075C10.245 11.7225 10.29 11.745 10.3425 11.7675C10.4025 11.79 10.4625 11.7975 10.53 11.7975C10.6575 11.7975 10.755 11.7525 10.8375 11.67L11.4075 11.1075C11.595 10.92 11.775 10.7775 11.9475 10.6875C12.12 10.5825 12.2925 10.53 12.48 10.53C12.6225 10.53 12.7725 10.56 12.9375 10.6275C13.1025 10.695 13.275 10.7925 13.4625 10.92L15.945 12.6825C16.14 12.8175 16.275 12.975 16.3575 13.1625C16.4325 13.35 16.4775 13.5375 16.4775 13.7475Z" fill="white" />
                                        </svg>
                                    </div>
                                    <div className="flex flex-col gap-1.5">
                                        <span className="text-[10px] font-bold text-white">{t('phone_number')} </span>
                                        <span className="text-[13px] font-normal text-white" dir="ltr">+{returnedData?.order?.customer_phone}</span>
                                    </div>
                                </div>
                            </div>


                            {/* Details of products */}
                            <div className="flex flex-row gap-2 mt-4 items-center justify-start bg-gradient-to-br from-[#17A2B8] to-[#20C997] rounded-[10px] px-[14px] py-[10px]">
                                <img src="/images/icons/box2.png" alt="Box Icon" />
                                <span className="text-[16px] font-bold text-[#FFFFFF]">{t('product_details')}</span>
                            </div>
                            {/* <SmallOrderCardInSidebar />
                            <SmallOrderCardInSidebar discount={20} /> */}

                            {
                                returnedData?.order?.order_products?.length > 0 && returnedData?.order?.order_products?.map((product: any, index: number) => <SmallOrderCardInSidebar key={index} product={product} currency={returnedData?.order?.currency_code} />)
                            }

                            {/* <div className="bg-gradient-to-br flex flex-col from-[#FFF5F5] to-[#FFFFFF] rounded-[12px] mt-[15px] p-[15px] border-[1px] border-dashed border-second-color">
                                <div className="flex flex-row items-center gap-2">
                                    <img src="/images/icons/gift.png" alt="Product Icon" className="w-[18px] h-[18px]" />
                                    <span className="text-[14px] font-bold text-second-color">{t('extra_discount')}</span>
                                </div>
                                <div className="flex flex-row items-center justify-between w-full mt-2.5">
                                    <span className="text-[11px] font-[400] text-[#6C757D]">{t('discount_type')}: <span className="font-bold text-second-color">كوبون</span></span>
                                    <span className="text-[11px] font-[400] text-[#6C757D]">{t('coupon_code')}: <span className="font-bold text-second-color">SAVE50</span></span>
                                </div>
                                <div className="flex flex-row items-center justify-between w-full mt-1.5">
                                    <span className="text-[11px] font-[400] text-[#6C757D]">{t('value')}: <span className="font-bold text-second-color">50 ج.م</span></span>
                                    <span className="text-[11px] font-[400] text-[#6C757D]">{t('fixed_amount')}:  <span className="font-bold text-second-color">مبلغ ثابت</span></span>
                                </div>
                            </div> */}
                            {/* Price */}
                            <div className="flex items-center mt-4 justify-start bg-gradient-to-br from-[#17A2B8] to-[#20C997] rounded-[10px] px-[14px] py-[10px]">
                                <span className="text-[16px] font-bold text-[#FFFFFF]">{t('summary')}</span>
                            </div>
                            <div className="flex flex-col rounded-[12px] mt-[15px] p-[15px] shadow-2xl">
                                <div className="flex flex-row items-center justify-between py-[11px] border-b-[1px] border-[#E9ECEF]">
                                    <span className="text-[13px] font-[400] text-[#6C757D]">{t('subtotal')}</span>
                                    <span className="text-[13px] font-bold text-[#2C3E50]">{returnedData?.order?.total}{returnedData?.order?.currency_code}</span>
                                </div>
                                <div className="flex flex-row items-center justify-between py-[11px] border-b-[1px] border-[#E9ECEF]">
                                    <span className="text-[13px] font-[400] text-[#6C757D]">{t('product_discounts')}</span>
                                    <span className="text-[13px] font-bold text-[#28A745]">-{returnedData?.order?.discount_amount}{returnedData?.order?.currency_code}</span>
                                </div>
                                <div className="flex flex-row items-center justify-between py-[11px] border-b-[1px] border-[#E9ECEF]">
                                    <span className="text-[13px] font-[400] text-[#6C757D]">{t('total_after_discounts')}</span>
                                    <span className="text-[13px] font-bold text-[#2C3E50]">{returnedData?.order?.subtotal}{returnedData?.order?.currency_code}</span>
                                </div>
                                {/* <div className="flex flex-row items-center justify-between py-[11px] border-b-[1px] border-[#E9ECEF]">
                                    <span className="text-[13px] font-[400] text-[#6C757D]">{t('coupon_discount')}</span>
                                    <span className="text-[13px] font-bold text-[#28A745]">-50 ج.م</span>
                                </div> */}
                                <div className="flex flex-row items-center justify-between py-[11px]">
                                    <span className="text-[13px] font-[400] text-[#6C757D]">{t('shipping_fee')}</span>
                                    <span className="text-[13px] font-bold text-[#2C3E50]">{returnedData?.order?.shipping_amount}{returnedData?.order?.currency_code}</span>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gradient-to-br flex flex-col items-center justify-center from-[#17A2B8] to-[#20C997] rounded-b-[20px] px-[18px] py-[22px]">
                            <span className="font-bold text-[16px] text-white">{t('total_final')}</span>
                            <span className="font-extrabold text-[32px] text-white mt-2">{+(returnedData?.order?.total) + +(returnedData?.order?.shipping_amount)}{returnedData?.order?.currency_code}</span>
                            {returnedData?.order?.discount_price && <span className="font-[400] text-[12px] text-white rounded-full px-[20px] py-[10px] bg-white/20 mt-2.5">{t('total_savings')}: {returnedData?.order?.discount_amount}{returnedData?.order?.currency_code}🎉</span>}
                            <button className="mt-4 px-[20px] py-[10px] text-[16px] text-[#fff] w-full border-[2px] border-[#fff] font-bold rounded-[15px]  transition-colors duration-300">
                                {t('download_invoice')}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    )
}
