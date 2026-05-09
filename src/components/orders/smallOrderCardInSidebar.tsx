import { useTranslation } from "react-i18next";

export default function SmallOrderCardInSidebar({ product, isTrackPage, currency }: { product?: any, isTrackPage?: boolean, currency?: string }) {
    const { t } = useTranslation('', { keyPrefix: 'orders' });
    return (
        <div
            className={`pt-[17px] pb-[24px] px-[16px] shrink-0 relative ${isTrackPage && "h-[150px] w-[309px] !mt-0"} ${product?.discount_price ? "border-second-color bg-gradient-to-l from-[#FFF5F5] to-[50%] to-[#FFFFFF] mt-[18px]" : "bg-white mt-[11px]"}  rounded-[12px] flex flex-col border-[1px] border-[#E9ECEF] shadow-[0px_2px_8px_0px_rgba(0,0,0,0.05)]`}
        >
            <div className="flex flex-row items-center justify-between">
                <span className="text-[14px] font-bold text-[#2C3E50]">{product?.product?.name}</span>
                <span className="text-[12px] font-bold text-[#6C757D] h-[24px] rounded-[6px] bg-[#E9ECEF] px-[7px] flex items-center">{product?.quantity}x</span>
            </div>
            <div className={`grid ${product?.discount_price ? "grid-cols-3 gap-[8px]" : "grid-cols-2 gap-[32px]"} ${isTrackPage && !product?.discount_price ? "h-[68px]" : " h-[52px]"} mt-[11px]`}>
                <div className={`flex flex-col items-center justify-center w-full h-full bg-[#F8F9FA] border-[1px] border-[#E9ECEF] rounded-[8px]`}>
                    <span className="text-[10px] text-[#6C757D]">
                        {t(`price_per_item`)}
                    </span>
                    <span className={`text-[13px] font-bold ${product?.discount_price ? "text-[#DC3545] line-through" : "text-[#2C3E50]"}`}>{product?.selling_price}{currency}</span>
                </div>
                {product?.discount_price && <div className={`flex flex-col items-center justify-center w-full h-full bg-[#F8F9FA] border-[1px] border-[#E9ECEF] rounded-[8px]`}>
                    <span className="text-[10px] text-[#6C757D]">
                        {t(`price_per_item`)}
                    </span>
                    <span className={`text-[13px] font-bold ${product?.discount_price ? "text-[#28A745]" : "text-[#2C3E50]"}`}>{product?.discount_price}{currency}</span>
                </div>}
                <div className={`flex flex-col items-center justify-center w-full h-full bg-[#F8F9FA] border-[1px] border-[#E9ECEF] rounded-[8px]`}>
                    <span className="text-[10px] text-[#6C757D]">
                        {t(`total`)}
                    </span>
                    <span className={`text-[13px] font-bold text-[#2C3E50]`}>{product?.total}{currency}</span>
                </div>
            </div>
            {
                product?.discount_price && (
                    <div className="flex flex-row items-center gap-[4px] mt-2 rounded-[6px] bg-[#D4EDDA] border-[1px] border-[#C3E6CB] px-[9px] py-[6.5px]">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_348_7801)">
                                <rect x="4" y="4.66675" width="8" height="8" fill="white" />
                                <path d="M12.4332 1.89996L12.8399 4.47329L15.1799 5.66663L13.9999 7.99996L15.1866 10.3333L12.8266 11.5266L12.4199 14.1L9.82656 13.6933L7.9799 15.5333L6.12656 13.6666L3.55323 14.0933L3.1399 11.5L0.813232 10.3133L1.9999 7.97996L0.819899 5.66663L3.1599 4.45996L3.56657 1.90663L6.14657 2.33329L7.9999 0.459961L9.84657 2.30663L12.4332 1.89996ZM6.33323 4.66663C6.06802 4.66663 5.81366 4.77198 5.62612 4.95952C5.43859 5.14706 5.33323 5.40141 5.33323 5.66663C5.33323 5.93184 5.43859 6.1862 5.62612 6.37373C5.81366 6.56127 6.06802 6.66663 6.33323 6.66663C6.59845 6.66663 6.8528 6.56127 7.04034 6.37373C7.22788 6.1862 7.33323 5.93184 7.33323 5.66663C7.33323 5.40141 7.22788 5.14706 7.04034 4.95952C6.8528 4.77198 6.59845 4.66663 6.33323 4.66663ZM9.66656 9.33329C9.40135 9.33329 9.14699 9.43865 8.95946 9.62619C8.77192 9.81372 8.66656 10.0681 8.66656 10.3333C8.66656 10.5985 8.77192 10.8529 8.95946 11.0404C9.14699 11.2279 9.40135 11.3333 9.66656 11.3333C9.93178 11.3333 10.1861 11.2279 10.3737 11.0404C10.5612 10.8529 10.6666 10.5985 10.6666 10.3333C10.6666 10.0681 10.5612 9.81372 10.3737 9.62619C10.1861 9.43865 9.93178 9.33329 9.66656 9.33329ZM5.60656 11.3333L11.3332 5.60663L10.3932 4.66663L4.66657 10.3933L5.60656 11.3333Z" fill="#FF6B35" />
                            </g>
                            <defs>
                                <clipPath id="clip0_348_7801">
                                    <rect width="16" height="16" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                        <span className="text-[#155724] text-[11px]">
                            {t('discount_info', { amount: 200 })}
                            <span className="font-bold text-[#000000]">{200} </span>
                            {t('discount_for_item', { new_value: `${10}%` })}
                        </span>
                    </div>
                )
            }
            {
                product?.discount_price && <span className="absolute -top-[12.5px] h-[25px] rounded-full bg-second-color px-[10px] text-[11px] font-bold text-white end-[17px] flex items-center justify-center">{t(`discount`)} {product?.discount_price}</span>
            }
        </div>
    )
}
