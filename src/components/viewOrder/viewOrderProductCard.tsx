import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { AttributeOption } from "../../types";
import { Link, useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { Star } from "lucide-react";
import ProductRateComponents from "../productRateComponent";

export default function ViewOrderProductCard({ card, currency, setIsOpen, isOpen }: any) {
    const { i18n, t } = useTranslation()
    // Define The Options
    const [sizes, setSizes] = useState<AttributeOption[]>([]);
    const [colors, setColors] = useState<AttributeOption[]>([]);
    const navigate = useNavigate();
    useEffect(() => {
        setSizes(card?.variant?.variant_attributes?.filter((attr: any) => attr?.attribute?.slug === 'size') || []);
        setColors(card?.variant?.variant_attributes?.filter((attr: any) => attr?.attribute?.slug === 'color') || []);
    }, [card]);
    const handleClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (card?.is_reviewed) {
            navigate(`/reviews/${card?.warehouse_stock_id}`)
        } else {
            setIsOpen(true);
        }
    }
    return (
        <motion.div
            layout
            className={`border border-[#DDDDDD]/70 bg-white h-[182px] md:h-fit 2md:h-[202px] lg:h-[188px] xl:h-fit flex-col w-full items-center justify-center relative cursor-pointer group flex `}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{
                duration: 0.3,
                layout: { type: "spring", stiffness: 300, damping: 30 }
            }}
        >
            <Link to={`/products/${card?.warehouse_stock_id}`} className="w-full flex flex-row md:flex-col 2md:flex-row xl:flex-col gap-[14px] lg:gap-5 bg-white">
                <div className="w-[139px] md:w-full 2md:w-[162px] 2md:-mt-3 lg:mt-0 lg:w-[212px] xl:w-full h-[136px] md:h-[258px] 2md:h-[156px] lg:h-[188px] shrink-0 xl:h-[308px] relative">
                    <img src={card?.variant?.featured_thumb_image_url} alt="Product Image" className="w-full h-full" />
                    {card?.discount_price &&
                        <div className="absolute w-[99px] h-[99px] top-1 -end-2">
                            <div className="relative z-2 w-full h-full">
                                <img src="/images/icons/discoundViewOrder.png" alt="Discount Icon" className={`absolute top-0 end-0 ${i18n.language === "en" && "rotate-y-180"}`} />
                                <div className={`flex flex-row items-center justify-center absolute top-[13px] start-[33px]`}>
                                    <span className="font-bold text-[11px] text-white truncate me-1">{t(`backToSchool.discount`)}</span>
                                    <span className="font-bold italic text-[11px] text-white">{card?.discount_price}</span>
                                </div>
                            </div>
                        </div>
                    }
                </div>
                {(card?.accept_reviews) &&
                    <button title="Rate" onClick={handleClick} type="button" className="absolute top-2 lg:top-5 left-2 lg:left-5 z-100000 ">
                        <Star
                            size={24}
                            className={card?.is_reviewed ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-300 text-gray-300'}
                        />
                    </button>
                }
                <div className="h-[calc(100%-308px)] flex w-full flex-col -mt-2 lg:mt-0 md:ps-[10px] 2md:ps-0 xl:ps-[10px] pt-[8px] pe-[10px] pb-[60px] bg-white">
                    <div className="flex flex-row items-center w-full justify-between">
                        <span className="text-[14px] font-bold text-[#222222] leading-[32px]">{card?.variant?.name}</span>
                    </div>
                    <span className="text-[12px] text-second-color font-bold px-[10px] py-[3px] rounded-full bg-second-color/10 w-fit">{card?.category?.name}</span>
                    <div className="flex flex-row items-center justify-start w-full mb-1.5 mt-1.5">
                        <span className="text-[10px] text-[#6C757D] me-1 ">{t(`orders.price_per_item`)}:</span>
                        <div className="flex flex-row items-center gap-2.5">
                            <div className="flex flex-row items-center gap-0.5">
                                <span className="text-[#222222] text-[16px] font-bold">{card?.unit_price}<span className="text-[12px] text-[#222222]/70">{currency}</span></span>
                            </div>
                            {card?.discount_price && <div className=" line-through decoration-[#DC3545] flex flex-row items-center">
                                <span className="text-[12px] text-[#DC3545]">{card?.discount_price}{currency}</span>
                            </div>}
                        </div>
                    </div>
                    <div className="flex flex-row items-center w-full justify-between mt-1">
                        <div className="flex flex-row items-center ">
                            <div className="w-[38px] h-[22px] p-0.5 bg-[#F2F2F2]  relative rounded-[6px]">
                                {
                                    card?.market?.logo_thumb && <img src={card?.market?.logo_thumb} alt="Logo" className="w-full h-full object-contain" />
                                }
                            </div>
                            <span className="text-[14px] text-[#222222] font-bold ms-1">{card?.market?.name}</span>
                        </div>
                        {sizes?.length > 0 &&
                            <div className="flex flex-row gap-1 items-center">
                                {sizes?.length > 0 && (
                                    sizes?.map((size: any, index: number) => (
                                        <div key={index} className="flex flex-row justify-center items-center min-w-[20px] h-[20px] gap-1 p-1 bg-[#EFF0F4] rounded-[4px]">
                                            <span className="text-[14px] text-[#222222] font-medium !font-sans">{size?.attribute_option?.label}</span>
                                        </div>
                                    ))
                                )}
                            </div>
                        }
                        {colors?.length > 0 &&
                            <div className="flex flex-row gap-1 items-center">
                                {colors?.length > 0 && (
                                    colors?.map((color: any, index: number) => (
                                        <div key={index} className="flex flex-row justify-center items-center w-[14px] h-[14px] rounded-full bg-[#EFF0F4]">
                                            <div style={{ backgroundColor: color?.aattribute_option?.label }} className="w-2 h-2 rounded-full" />
                                        </div>
                                    ))
                                )}
                            </div>
                        }
                    </div>
                    <div className="absolute bottom-0 ps-[14px] pe-[11px] flex flex-row items-center w-full lg:w-[calc(100%-212px)] xl:w-full justify-between end-0 bg-[#F8F9FA] h-[45px] border-t-[1px] border-[#DDDDDD] border-dashed">
                        <div className="flex flex-row items-center">
                            <span className="text-[#6C757D] text-[10px] me-1 ">{t(`orders.total`)}:</span>
                            <span className="text-[#222222] text-[16px] font-bold me-1.5">{card?.total}{currency}</span>
                            {card?.discount_price && <div className="flex flex-row items-center gap-1 px-2 h-[28px] bg-[#FF743C]/10 rounded-full">
                                <svg width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M16.4993 0.166504H1.49935C1.27834 0.166504 1.06637 0.254301 0.910093 0.410582C0.753813 0.566862 0.666016 0.778824 0.666016 0.999837V4.33317H1.41018C2.24018 4.33317 3.01018 4.90067 3.14352 5.71984C3.18428 5.95906 3.17232 6.20429 3.10847 6.43841C3.04461 6.67252 2.9304 6.88987 2.77382 7.07526C2.61724 7.26065 2.42206 7.40961 2.20193 7.51173C1.98179 7.61386 1.74202 7.66668 1.49935 7.6665H0.666016V10.9998C0.666016 11.2209 0.753813 11.4328 0.910093 11.5891C1.06637 11.7454 1.27834 11.8332 1.49935 11.8332H16.4993C16.7204 11.8332 16.9323 11.7454 17.0886 11.5891C17.2449 11.4328 17.3327 11.2209 17.3327 10.9998V7.6665H16.4993C16.2567 7.66668 16.0169 7.61386 15.7968 7.51173C15.5766 7.40961 15.3815 7.26065 15.2249 7.07526C15.0683 6.88987 14.9541 6.67252 14.8902 6.43841C14.8264 6.20429 14.8144 5.95906 14.8552 5.71984C14.9885 4.90067 15.7585 4.33317 16.5885 4.33317H17.3327V0.999837C17.3327 0.778824 17.2449 0.566862 17.0886 0.410582C16.9323 0.254301 16.7204 0.166504 16.4993 0.166504ZM6.49935 3.49984C6.72036 3.49984 6.93232 3.58764 7.0886 3.74392C7.24488 3.9002 7.33268 4.11216 7.33268 4.33317C7.33268 4.55418 7.24488 4.76615 7.0886 4.92243C6.93232 5.07871 6.72036 5.1665 6.49935 5.1665C6.27833 5.1665 6.06637 5.07871 5.91009 4.92243C5.75381 4.76615 5.66601 4.55418 5.66601 4.33317C5.66601 4.11216 5.75381 3.9002 5.91009 3.74392C6.06637 3.58764 6.27833 3.49984 6.49935 3.49984ZM5.83268 8.83317L10.8327 2.1665L12.166 3.1665L7.16601 9.83317L5.83268 8.83317ZM11.4993 8.49984C11.2783 8.49984 11.0664 8.41204 10.9101 8.25576C10.7538 8.09948 10.666 7.88752 10.666 7.6665C10.666 7.44549 10.7538 7.23353 10.9101 7.07725C11.0664 6.92097 11.2783 6.83317 11.4993 6.83317C11.7204 6.83317 11.9323 6.92097 12.0886 7.07725C12.2449 7.23353 12.3327 7.44549 12.3327 7.6665C12.3327 7.88752 12.2449 8.09948 12.0886 8.25576C11.9323 8.41204 11.7204 8.49984 11.4993 8.49984Z" fill="#FF743C" />
                                </svg>
                                <span className="text-[12px] text-[#FF743C] font-bold">{card?.discount_amount}{currency}</span>
                            </div>}
                        </div>
                        <div className="px-[10px] py-[3px] rounded-full text-white bg-second-color font-semibold text-[12px]">
                            X{card?.quantity}
                        </div>
                    </div>
                </div>
            </Link>
            <ProductRateComponents product={card} isOpen={isOpen} handleClose={() => setIsOpen(false)} />
        </motion.div>
    )
}
