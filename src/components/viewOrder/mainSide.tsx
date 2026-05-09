import { Link, useLocation } from 'react-router'
import ViewOrderProductCard from './viewOrderProductCard'
import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react';

export default function MainSide({ returnedData, id, setIsOpen, setRateOpen }: { setRateOpen: any, openRate: any, isOpen: boolean, setIsOpen: (isOpen: boolean) => void, returnedData: any, id: number | string | undefined }) {
    const { t, i18n } = useTranslation()
    const [orderDetailsOpen, setOrderDetailsOpen] = useState(false);
    const [openProductId, setOpenProductId] = useState<number | null>(null);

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

    useEffect(() => {
        setIsOpen(orderDetailsOpen);
    }, [orderDetailsOpen]);

    useEffect(() => {
        const isRatingOpen = openProductId !== null;
        setRateOpen(isRatingOpen);
    }, [openProductId]);

    const location = useLocation();

    return (
        <div className="flex flex-col w-[calc(100%-380px] lg:w-[calc(100%-460px)] ">
            <div className="flex flex-col bg-[#E2F1F7] rounded-[14px] w-full">
                <div className="flex flex-col-reverse lg:flex-row items-start lg:items-center justify-between px-[20px] xl:px-[30px] pt-[20px] xl:pt-[30px] pb-[18px] w-full ">
                    <div className="flex flex-col mt-[10px] lg:mt-0 w-full">
                        <div className='flex flex-row items-center justify-between w-full'>
                            <span className="text-[20px] xl:text-[24px] font-bold text-main-color">{returnedData?.order?.order_status_value?.name}</span>
                            <button title='Open Popup' type='button' onClick={() => setOrderDetailsOpen(!orderDetailsOpen)} className="text-[14px]  font-bold text-[#FF743C] flex md:hidden flex-row items-center gap-2">
                                <span>{t('orders.order_details')}</span>
                                <svg className={`${i18n.language === "en" ? "rotate-y-180" : ""}`} width="20" height="12" viewBox="0 0 20 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M19 6H1M1 6L5.92308 1M1 6L5.92308 11" stroke="#FF743C" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </div>
                        <div className="flex flex-row items-center gap-[6px]">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clipPath="url(#clip0_1922_3966)">
                                    <path className="fill-main-color" d="M15.5 3.5V4.5H0.5V3.5C0.499882 2.92367 0.698892 2.36501 1.06335 1.91855C1.4278 1.47209 1.93532 1.16527 2.5 1.05V1.5C2.5 1.775 2.725 2 3 2C3.275 2 3.5 1.775 3.5 1.5V1H5V1.5C5 1.775 5.225 2 5.5 2C5.775 2 6 1.775 6 1.5V1H7.5V1.5C7.5 1.775 7.725 2 8 2C8.275 2 8.5 1.775 8.5 1.5V1H10V1.5C10 1.775 10.225 2 10.5 2C10.775 2 11 1.775 11 1.5V1H12.5V1.5C12.5 1.775 12.725 2 13 2C13.275 2 13.5 1.775 13.5 1.5V1.05C14.0647 1.16527 14.5722 1.47209 14.9367 1.91855C15.3011 2.36501 15.5001 2.92367 15.5 3.5ZM8 0.5C7.725 0.5 7.5 0.725 7.5 1H8.5C8.5 0.725 8.275 0.5 8 0.5ZM3 0.5C2.725 0.5 2.5 0.725 2.5 1V1.05C2.66 1.015 2.83 1 3 1H3.5C3.5 0.725 3.275 0.5 3 0.5ZM5.5 0.5C5.225 0.5 5 0.725 5 1H6C6 0.725 5.775 0.5 5.5 0.5ZM10.5 0.5C10.225 0.5 10 0.725 10 1H11C11 0.725 10.775 0.5 10.5 0.5ZM13 0.5C12.725 0.5 12.5 0.725 12.5 1H13C13.17 1 13.34 1.015 13.5 1.05V1C13.5 0.725 13.275 0.5 13 0.5ZM15.5 12C15.5 13.935 13.935 15.5 12 15.5C10.065 15.5 8.5 13.935 8.5 12C8.5 10.065 10.065 8.5 12 8.5C13.935 8.5 15.5 10.065 15.5 12ZM13.5 12C13.5 11.725 13.275 11.5 13 11.5H12.5V10.5C12.5 10.225 12.275 10 12 10C11.725 10 11.5 10.225 11.5 10.5V12C11.5 12.275 11.725 12.5 12 12.5H13C13.275 12.5 13.5 12.275 13.5 12ZM15.5 5.5V9.18C15.08 8.65539 14.5473 8.23199 13.9414 7.94118C13.3356 7.65036 12.672 7.49958 12 7.5C9.52 7.5 7.5 9.52 7.5 12C7.49958 12.672 7.65036 13.3356 7.94118 13.9414C8.23199 14.5473 8.65539 15.08 9.18 15.5H3C1.62 15.5 0.5 14.38 0.5 13V5.5H15.5ZM4 13C4 12.725 3.775 12.5 3.5 12.5C3.225 12.5 3 12.725 3 13C3 13.275 3.225 13.5 3.5 13.5C3.775 13.5 4 13.275 4 13ZM4 10.5C4 10.225 3.775 10 3.5 10C3.225 10 3 10.225 3 10.5C3 10.775 3.225 11 3.5 11C3.775 11 4 10.775 4 10.5ZM4 8C4 7.725 3.775 7.5 3.5 7.5C3.225 7.5 3 7.725 3 8C3 8.275 3.225 8.5 3.5 8.5C3.775 8.5 4 8.275 4 8ZM7 13C7 12.725 6.775 12.5 6.5 12.5C6.225 12.5 6 12.725 6 13C6 13.275 6.225 13.5 6.5 13.5C6.775 13.5 7 13.275 7 13ZM7 10.5C7 10.225 6.775 10 6.5 10C6.225 10 6 10.225 6 10.5C6 10.775 6.225 11 6.5 11C6.775 11 7 10.775 7 10.5ZM7 8C7 7.725 6.775 7.5 6.5 7.5C6.225 7.5 6 7.725 6 8C6 8.275 6.225 8.5 6.5 8.5C6.775 8.5 7 8.275 7 8Z" fill="#027FBF" />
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
                    <div className="flex flex-row items-center rounded-[8px] border-[2px] h-[38px] xl:h-[44px] border-main-color">
                        <Link to={`/orders/${id}/details`} className={`text-[14px] text-nowrap xl:text-[16px] flex items-center justify-center font-[400] rounded-s-[6px] rounded-e-[8px] h-full px-[16px] xl:px-[26px] ${location.pathname.includes("/details") ? "text-white bg-main-color" : "text-[#222222]"}`}>
                            {t('orders.order_log')}
                        </Link>
                        <Link to={`/orders/${id}/tracking`} className={`text-[14px] text-nowrap xl:text-[16px] flex items-center justify-center font-[400] rounded-e-[6px] rounded-s-[8px] h-full px-[16px] xl:px-[26px] ${location.pathname.includes("/tracking") ? "text-white bg-main-color" : "text-[#222222]"}`}>
                            {t('orders.track_order')}
                        </Link>
                    </div>
                </div>
                <div className="flex flex-row items-start px-[16px] lg:px-[22px] py-[16px] lg:py-[28px] bg-main-color rounded-[14px]">
                    <svg className="mt-2 shrink-0" width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="11" cy="11" r="11" fill="white" />
                        <path d="M10.7505 13.5C11.0125 13.5012 11.2654 13.4044 11.4597 13.2286C11.654 13.0529 11.7755 12.8108 11.8005 12.55L12.3905 6.65C12.4115 6.44121 12.3884 6.23033 12.3228 6.03101C12.2572 5.83168 12.1505 5.64834 12.0096 5.49284C11.8687 5.33733 11.6967 5.21312 11.5048 5.12822C11.3129 5.04333 11.1053 4.99965 10.8955 5H10.6055C10.3959 5 10.1885 5.04394 9.99694 5.12898C9.80533 5.21403 9.63367 5.3383 9.49305 5.49376C9.35242 5.64923 9.24594 5.83245 9.18048 6.0316C9.11501 6.23076 9.09202 6.44142 9.11299 6.65L9.70299 12.55C9.7279 12.8104 9.84909 13.0521 10.0428 13.2278C10.2366 13.4035 10.4889 13.5006 10.7505 13.5Z" fill="url(#paint0_linear_1922_3971)" />
                        <path d="M10.75 17.5C11.7165 17.5 12.5 16.7165 12.5 15.75C12.5 14.7835 11.7165 14 10.75 14C9.7835 14 9 14.7835 9 15.75C9 16.7165 9.7835 17.5 10.75 17.5Z" fill="url(#paint1_linear_1922_3971)" />
                        <defs>
                            <linearGradient id="paint0_linear_1922_3971" x1="8.90949" y1="6.294" x2="12.5255" y2="11.5575" gradientUnits="userSpaceOnUse">
                                <stop stopColor="white" />
                                <stop offset="1" stopColor="#027FBF" />
                            </linearGradient>
                            <linearGradient id="paint1_linear_1922_3971" x1="9.6395" y1="14.6395" x2="11.788" y2="16.788" gradientUnits="userSpaceOnUse">
                                <stop stopColor="white" />
                                <stop offset="1" stopColor="#027FBF" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <span className="text-[14px] lg:text-[16px] text-white ms-1.5 lg:ms-2 max-w-[680px]">{t(`order_processing_message`)}</span>
                </div>
            </div>
            <div className="mt-[14px] flex flex-col ">
                <div className="flex flex-row items-center justify-between  pb-[11px]  border-b-[2px] border-second-color">
                    <span className="font-bold text-[14px] text-[#000000]">{t('orders.product_details')}</span>
                    <span className="rounded-full text-[14px] text-second-color bg-second-color/10 h-[36px] px-[14px] flex items-center justify-center"> {returnedData?.order?.order_products?.length} {t('product')}</span>
                </div>
                <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 4xl:grid-cols-4 mt-6 gap-[35px] xl:px-[11px] pb-[24px]">
                    {returnedData?.order?.order_products?.map((product: any, index: number) => (
                        <ViewOrderProductCard
                            key={product.id || index}
                            setIsOpen={(open: boolean) => {
                                if (open) {
                                    setOpenProductId(product.id);
                                } else {
                                    setOpenProductId(null);
                                }
                            }}
                            isOpen={openProductId === product.id}
                            card={product}
                            currency={returnedData?.order?.currency_code}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
